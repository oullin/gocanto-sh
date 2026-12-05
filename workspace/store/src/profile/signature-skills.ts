import type { ProfileSkillRecord } from "#store/types";

export const signatureSkills = [
    {
        uuid: "a1b2c3d4-e5f6-7890-1234-567890abcdef",
        percentage: 92,
        item: "Leadership",
        description:
            "Engineering leadership across banking, fintech and SaaS: squads, SLOs, hiring bar, on-call, growth plans. I stay hands-on enough to make technical decisions and structured enough to scale teams.",
        signature: true,
        long_description:
            "I lead engineering teams the way I write services: with clear contracts, predictable cadence, and observability built in. I scaled groups from 10 to 20+ at Aspire and ran a 12-person APAC team at BeMyGuest, with open communication across DevOps, Infra, Data, Frontend, Backend and Support. I set SLOs, runbooks and post-mortems with clear owners. I partner with CEOs and the C-level on expansion plans, and I stay hands-on enough that architecture decisions hold up under code review.",
        related_tech: [
            "OKRs",
            "RFCs",
            "Runbooks",
            "Post-mortems",
            "SLOs",
            "Hiring bar",
            "1:1 mentorship",
            "Quarterly planning",
        ],
        years: 12,
        example_projects: [
            {
                title: "Scaled Aspire engineering from 10+ to 20+ with onboarding playbooks and growth paths",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Led a 12-person APAC team at BeMyGuest through the full development lifecycle with a platform-agnostic design system",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Partnered with the CEO and C-level at Aspire on expansion plans and engineering scaling",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "e5f6a1b2-c3d4-1234-5678-90abcdef1234",
        percentage: 95,
        item: "Go (Programming Language)",
        description:
            "Hands-on Go for production backends: reverse proxies, high-throughput pipelines, agent platforms, idempotent payment cores. It is my default for new work.",
        signature: true,
        long_description:
            "Go is my default for new backend work. I use it for reverse proxies that wrap legacy banking cores, high-throughput streaming pipelines, agent orchestration platforms, and idempotent payment modules. The toolchain gives me testing, profiling, a race detector and deterministic builds for regulated systems, and the runtime keeps tail latencies predictable under load.",
        related_tech: [
            "net/http",
            "context",
            "errgroup",
            "Kafka",
            "Redis Streams",
            "PostgreSQL",
            "gRPC",
            "OpenTelemetry",
        ],
        years: 8,
        example_projects: [
            {
                title: "Banking core reverse proxy with auth, caching, circuit breakers, audit log on every call",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Idempotent payment intake service",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Agentic orchestrator with tool registry and signed event chains",
                url: "https://github.com/oullin/workflow",
            },
        ],
    },
    {
        uuid: "e5f6a1b2-c3d4-7890-1234-901234567890",
        percentage: 95,
        item: "System Design",
        description:
            "Designing regulated backends end-to-end: contracts, boundaries, data flow, failure modes. Each one is designed for audit and operated under load.",
        signature: true,
        long_description:
            "I treat software architecture as a working contract, not a diagram. I design regulated backends end-to-end: bounded contexts, typed contracts at every boundary, explicit data flow, named failure modes, and SLOs that ship with the service. These designs hold up under audit and under load, for example the monolith-to-microservices migration at Aspire, the multi-protocol ingress layers at Silverlake and the platform-agnostic UI and SDK at Perx. Every decision is written up in an RFC first, then in code.",
        related_tech: [
            "RFCs",
            "DDD",
            "Contracts",
            "Event sourcing",
            "OpenAPI",
            "gRPC",
            "Kafka",
            "PostgreSQL",
            "Helm",
        ],
        years: 12,
        example_projects: [
            {
                title: "Monolith-to-microservices migration at Aspire for independent scaling and clear ownership",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Multi-protocol ingress layer (HTTP, Kafka, Redis Streams, RabbitMQ) for banking core protection",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Platform-agnostic UI shell and SDK with feature flags and design tokens for brandable deployments",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "c3d4e5f6-a1b2-5678-9012-cdef12345678",
        percentage: 92,
        item: "E-commerce Architecture",
        description:
            "Multi-tenant checkout, modular payment adapters, idempotent flows, OpenAPI-driven partner integrations. The SaaS commerce I build scales without breaking reconciliation.",
        signature: true,
        long_description:
            "I build end-to-end commerce platforms for SaaS multi-tenancy. I've owned subscription billing with proration and upgrade/downgrade rules, modular payment adapters across 10+ gateways, eTicket lifecycle with audit trails, OpenAPI partner integrations with contract tests, and a multi-currency eWallet with clean ledgering and finance reports. Checkout is idempotent and capacity-aware, and it keeps working through short provider outages without trading off UX.",
        related_tech: [
            "Vue.js",
            "TypeScript",
            "Laravel",
            "Stripe",
            "Adyen",
            "PayPal",
            "WeChat",
            "PayDollar",
            "OpenAPI",
        ],
        years: 10,
        example_projects: [
            {
                title: "Multi-tenant checkout with 10+ payment gateways and standardised failover paths at BeMyGuest",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Capacity Calendar & Reservation Portal with real-time slot discovery and capacity controls",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Multi-currency eWallet for partner payments with ledgering and reconciliation reports",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "f6a1b2c3-d4e5-6789-0123-890123456789",
        percentage: 92,
        item: "AI (Artificial Intelligence)",
        description:
            "Hands-on agentic engineering: orchestrators, tool registries, prompt caching, structured output, knowledge bases. I ship AI products in regulated contexts, not slideware.",
        signature: true,
        long_description:
            "I ship AI as a product, not as a demo. I design agentic systems with typed tool registries (MCP), prompt caching, streaming structured output, JSON-mode validation and knowledge bases that respect data boundaries. A provider abstraction lets models swap without product changes. I also guide SMBs through pragmatic AI adoption and turn model capabilities into operational tools, with the same hardening I apply to regulated banking systems.",
        related_tech: [
            "MCP",
            "Anthropic SDK",
            "OpenAI SDK",
            "Go",
            "TypeScript",
            "Vector stores",
            "Prompt caching",
            "JSON schema",
        ],
        years: 3,
        example_projects: [
            {
                title: "Custom AI products with Go data-aggregation pipelines for high-throughput, low-latency delivery",
                url: "https://github.com/oullin/api",
            },
            {
                title: "MCP server exposing internal tools to agents with provider-agnostic abstraction",
                url: "https://github.com/gocanto",
            },
            {
                title: "Pragmatic AI adoption playbook for SMBs translating capabilities into operational tools",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "e5f6a1b2-c3d4-1234-5678-345678901234",
        percentage: 90,
        item: "AS/400 Modernisation",
        description:
            "Wrapping legacy banking cores (AS/400, VCOS, COBOL/RPG) with Go reverse proxies: auth, caching, rate limiting, circuit breakers, audit log on every call. The proxy gets a modern interface and the core stays untouched.",
        signature: true,
        long_description:
            "I modernise legacy banking cores without touching them. I wrap AS/400, VCOS, and COBOL/RPG systems with Go reverse proxies that own authentication, caching, rate limiting, circuit breakers, and an audit log on every call. The core stays where it is. The proxy in front of it gets a modern contract, observability, and graceful degradation. Migration risk drops because we never rip out and replace the core.",
        related_tech: [
            "Go",
            "COBOL/RPG",
            "VCOS",
            "DB2/400",
            "IBM i",
            "Redis",
            "Kafka",
            "OpenTelemetry",
        ],
        years: 6,
        example_projects: [
            {
                title: "Reverse proxy layer fronting an AS/400 core processor in production banking",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Audit-log streaming pipeline from VCOS into a queryable event store",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Circuit breakers and retry budgets shielding downstream COBOL services",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "8f3a1c20-9e7b-4d52-b8a4-c1d2e3f405a1",
        percentage: 92,
        item: "Agentic Orchestration",
        description:
            "I build internal agent platforms with orchestrators, tool registries, audit logs, and reproducible runs. Validators fail closed, event chains are signed, and no failure is silent.",
        signature: true,
        long_description:
            "I design internal agent platforms for regulated environments. Orchestrators schedule tool calls against a typed registry, every step writes to a tamper-evident audit log, and runs are reproducible from the original event stream. Validators fail closed by default, event chains are cryptographically signed, and I treat silent failures as bugs, not as resilience.",
        related_tech: [
            "MCP",
            "Go",
            "JSON Schema",
            "OpenTelemetry",
            "Postgres",
            "Kafka",
            "Anthropic SDK",
        ],
        years: 3,
        example_projects: [
            {
                title: "MCP-based tool registry exposing internal services to agents",
                url: "https://github.com/gocanto",
            },
            {
                title: "Reproducible-run orchestrator with signed event chains",
                url: "https://github.com/oullin/workflow",
            },
            {
                title: "Fail-closed validator layer for regulated agent workflows",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "6b4d5e2c-71a8-4c39-9f02-d7e1a8b3c4d5",
        percentage: 95,
        item: "Payment Integration",
        description:
            "Production Go modules with idempotency keys, webhook signature verification against provider test vectors, retry-with-backoff that respects Retry-After, and structured error taxonomies.",
        signature: true,
        long_description:
            "I build payment integrations that hold up in production. Every mutating call carries an idempotency key. Webhooks are verified against the provider's own test vectors, not hand-rolled approximations. Retries respect Retry-After and back off with jitter. Errors are typed taxonomies that downstream code can pattern-match on, not opaque strings. As a result, checkout keeps working when a provider has a short outage.",
        related_tech: [
            "Stripe",
            "Adyen",
            "NETS",
            "PayPal",
            "WeChat",
            "PayDollar",
            "Go",
            "PostgreSQL",
        ],
        years: 10,
        example_projects: [
            {
                title: "Idempotent multi-provider payment intake with structured error taxonomy",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Webhook receiver verified against vendor test vectors with replay tooling",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Retry-with-backoff scheduler that respects Retry-After across providers",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
    {
        uuid: "2c9f1e3a-4b8d-4612-9a57-e3f4051627d8",
        percentage: 92,
        item: "Kafka Event Pipelines",
        description:
            "Kafka producer/consumer pairs with exactly-once consumer semantics, dead-letter queues with replay tooling, transactional outbox patterns, and Helm charts and Grafana dashboards shipped together.",
        signature: true,
        long_description:
            "I build Kafka pipelines for at-least-once delivery. Producer/consumer pairs are designed for exactly-once consumer semantics on top of the transactional outbox pattern. Dead-letter queues come with replay tooling, so incidents can be recovered from as well as observed. Deploys ship as Helm charts with Grafana dashboards and SLO alerts, so the pipeline can be operated from the first deploy.",
        related_tech: [
            "Apache Kafka",
            "Go",
            "Helm",
            "Grafana",
            "Prometheus",
            "PostgreSQL",
            "Avro",
            "Schema Registry",
        ],
        years: 6,
        example_projects: [
            {
                title: "Transactional outbox and Kafka consumer with exactly-once semantics",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Dead-letter queue with replay UI for incident recovery",
                url: "https://www.linkedin.com/in/gocanto",
            },
            {
                title: "Helm chart and Grafana dashboards shipped with the producer/consumer pair",
                url: "https://www.linkedin.com/in/gocanto",
            },
        ],
    },
] as const satisfies readonly ProfileSkillRecord[];
