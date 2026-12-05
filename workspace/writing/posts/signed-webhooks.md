---
title: Signed webhooks done right
date: 2026-07-18
updated: 2026-07-22
description: 'Most webhook "security" is a shared secret and a prayer. Real signed webhooks have three parts: signature, timestamp window, idempotency. Everyone ships the first and forgets the other two. The code comes from sasu.sh on Cloudflare Workers.'
tags: [webhooks, security, cloudflare, hmac]
---

Most webhook "security" is a shared secret in a header and a prayer.

That stops nobody. If your receiver only checks `Authorization: Bearer xxx`, a leaked
log line or a replayed request gets through. The secret is static, so anything that
sees it once can impersonate the sender forever. A captured request can be sent again a
thousand times.

Real signed webhooks have three parts. Almost everyone ships part one and forgets parts
two and three:

1. **Signature**: proves _who_ sent it and that the body wasn't modified.
2. **Timestamp window**: proves the request is _fresh_, which blocks replays.
3. **Idempotency**: proves each event is _processed once_, which blocks duplicate side
   effects.

Drop any one and you have a hole: forgery, replay, or double-charges. You need all three,
or it's theatre.

The code below comes from [sasu.sh](https://sasu.sh), a production system I run on
Cloudflare Workers. It is a small `signed-http` module shared by an annotator client, a
CLI bridge and the server's webhook fanout. It uses the Web Crypto API (`crypto.subtle`), so
it runs unchanged on Workers, Deno, Bun, and modern Node.

## Part 1: Sign the body, not a token

Compute an HMAC-SHA256 over the payload, keyed by a per-subscriber secret. The detail
people miss is to **bind the signature to a timestamp** by prefixing it to the body before
you sign. That timestamp is what makes part two possible.

```ts
async sign(secret: string, body: string, nowSeconds?: number): Promise<string> {
  const t = nowSeconds ?? Math.floor(Date.now() / 1000);

  const sig = await this.signHmacSha256(secret, `${t}.${body}`);

  return this.format(t, sig);
}

format(timestamp: number, signature: string): string {
  return `t=${timestamp},v1=${signature}`;
}
```

The wire format is `t=<unix-seconds>,v1=<hex-hmac>`. That `t=...,v1=...` shape is the
Stripe convention, so use it. Tooling already understands it, and `v1` gives you room to
rotate the scheme later. Putting the timestamp in the header, not only the body, means
the receiver can check freshness without parsing your payload.

The HMAC itself is boring, which is the point:

```ts
async signHmacSha256(secret: string, body: string): Promise<string> {
  const key = await this.importHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(body));

  return this.bytesToHex(sig);
}
```

To send it, set the signature header alongside the body:

```ts
const signature = await Signature.create().sign(input.secret, input.body, input.nowSeconds);

const headers: Record<string, string> = {
    "Content-Type": "application/json",
    [SIGNATURE_HEADER]: signature,
};
```

## Part 2: Verify with a timestamp window _and_ a constant-time compare

Recomputing the HMAC is necessary but not sufficient. Two checks usually get skipped,
and both are in this one function:

```ts
async verify(
  header: string | null | undefined,
  secret: string,
  body: string,
  opts: VerifyOptions = {},
): Promise<Result<void, SignatureError>> {
  const parsed = this.parse(header);

  if (!parsed.ok) {
    return parsed;
  }

  const tolerance = opts.toleranceSeconds ?? DEFAULT_TOLERANCE_SECONDS;
  const now = opts.nowSeconds ?? Math.floor(Date.now() / 1000);

  // (1) Reject stale timestamps: this is the anti-replay check.
  if (Math.abs(now - parsed.value.timestamp) > tolerance) {
    return err(new SignatureError("stale-timestamp"));
  }

  const expected = await this.signHmacSha256(secret, `${parsed.value.timestamp}.${body}`);

  // (2) Constant-time compare: never use === on a signature.
  if (!this.timingSafeEqual(expected, parsed.value.signature)) {
    return err(new SignatureError("mismatch"));
  }

  return ok();
}
```

**The timestamp window** (`Math.abs(now - t) > tolerance`) is what turns a static
signature into a _fresh_ one. Without it, a captured request is valid forever. The
attacker doesn't need your secret. They resend a request you already signed. Pick a
tolerance that covers normal clock skew and network latency and nothing more.
`DEFAULT_TOLERANCE_SECONDS` here is `5 * 60`, which is also what Stripe uses.

**The constant-time compare** matters because `expected === got` leaks information
through _how long the comparison takes_. A naive equality check returns at the first
differing byte, so an attacker can measure response times to recover the signature one
byte at a time. Compare every byte regardless:

```ts
timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }

  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return diff === 0;
}
```

Both functions return a `Result` with a _named_ error, such as `stale-timestamp`,
`mismatch` or `missing-header`, rather than throwing a boolean. When a
webhook silently stops arriving at 3am, "why did verification fail" is the first
question, and a typed reason answers it without a debugger.

## Part 3: Idempotency, because retries are guaranteed

At-least-once delivery means the _same_ event **will** arrive twice. A network error
between your `200` and their socket close, a receiver that returns a 500 after
committing, or a manual redelivery all produce duplicates. If processing an event has
side effects, such as charging a card, inserting a row or sending an email, duplicates
are a correctness bug, not an edge case.

The fix is a stable idempotency key **per logical operation**, reused on every retry of
that operation, so the receiver can drop duplicates:

```ts
export class IdempotencyCache {
    private readonly cache = new Map<string, string>();

    /** The stable idempotency key for a logical operation, minting one on first use. */
    keyFor(logicalKey: string): string {
        const existing = this.cache.get(logicalKey);

        if (existing) {
            return existing;
        }

        const key = uid("idem");

        this.cache.set(logicalKey, key);

        return key;
    }
}
```

The hard part is _"per logical operation."_ If you create a fresh key on every HTTP
attempt, deduplication does nothing, because each retry looks new. The key has to come
from the operation, not the transmission, so all attempts of "sync session 42" carry one
key. The sender attaches it as a header. The receiver records seen keys and drops
repeats.

## The envelope carries delivery metadata

Wrap events in a consistent envelope so delivery, verification, and replay all have
something stable to read:

```ts
export interface DeliveryEnvelope<TEvent> {
    deliveryId: string;
    subscriptionId: string;
    event: TEvent;
}
```

- `deliveryId` identifies one attempt. It's what you log, and what a dead-letter queue
  replays.
- `subscriptionId` scopes _which_ secret verifies the signature.
- `event` stays caller-specific. The wrapper is generic over `TEvent`, so a server that
  ships hash-chained events and a CLI that re-emits raw ones can both use it.

## The mental model

There are three properties, and each one prevents a failure:

| Mechanism        | Proves                   | Without it                 |
| ---------------- | ------------------------ | -------------------------- |
| HMAC signature   | authenticity + integrity | **forgery**                |
| Timestamp window | freshness                | **replay**                 |
| Idempotency key  | processed-once           | **duplicate side effects** |

Signature without a timestamp window is replayable. A timestamp window without
idempotency still double-processes on legitimate retries. Idempotency without a signature
trusts anyone who can guess a key. You need all three, or it's theatre.

---

_This comes from the `signed-http` and crypto modules in
[sasu.sh](https://sasu.sh), a Cloudflare Workers app I maintain. The wider architecture
around it, with hash-chained event logs, dead-letter fanout and SSRF-checked delivery, is
a future post. Find me on [X (@gocanto)](https://x.com/gocanto)._
