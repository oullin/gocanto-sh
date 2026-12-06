# Rendering and SEO for gocanto.sh

Audit date: 5 December 2026, against `main` at `388df79` and the live sites
`https://gocanto.sh` and `https://writing.gocanto.sh`. It uses the same checks
as the ollin.sh audit in oullin/ollin-sh, `docs/seo/rendering-and-seo.md`.

## Decision

Keep the rendering as it is. Both sites already ship their full HTML at build
time, so crawlers that do not run JavaScript see every page. This change fixes
what the audit found on the writing site: sitemap dates that disagree with the
pages, incomplete social-card tags, a missing breadcrumb trail, and fonts that
block the first paint.

## How the sites render

- **Profile, gocanto.sh.** Vue 3 single-page app. `workspace/app/scripts/prerender.ts`
  renders the one route to HTML with Vue's server renderer at build time, and
  the browser hydrates it. JSON-LD is generated from `workspace/store`.
  `scripts/seo-guard.ts` checks the built page.
- **Writing, writing.gocanto.sh.** VitePress static site. Every post is a
  static HTML file. `.vitepress/seo/head.ts` builds the head tags and JSON-LD
  for each page, and `.vitepress/scripts/seo-guard.ts` checks every built page.
- **Hosting.** One Vercel deployment. `vercel.json` routes each host to its
  site's directory, sets `cleanUrls`, and redirects `gocanto.sh/writing/*` to
  the writing host.

## Audit findings

Measured with `curl` against the live sites and a body-text counter that
strips tags, scripts, styles and comments.

| Area                                        | Live before                                                                                                                                                                                                                  | After this change                                                                                                                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Body text without JS                        | Profile: 2,317 words, 47 links, one `<h1>`. Writing index: 740 words, 39 links, one `<h1>`. Post: 636 words, 9 links, one `<h1>`                                                                                             | Unchanged                                                                                                                                                                      |
| Unknown paths (`/nope`)                     | 404 on both hosts, Vercel's plain-text page                                                                                                                                                                                  | Unchanged. No soft 404s                                                                                                                                                        |
| `.html` URLs                                | 308 to the clean URL                                                                                                                                                                                                         | Unchanged                                                                                                                                                                      |
| Trailing slash (`/handling-money-in-php/`)  | 200, canonical points at the URL without the slash                                                                                                                                                                           | Unchanged. See "Not done here"                                                                                                                                                 |
| `http`                                      | 308 to `https`                                                                                                                                                                                                               | Unchanged                                                                                                                                                                      |
| `www.gocanto.sh`                            | 307 (temporary) to `https://gocanto.sh/`                                                                                                                                                                                     | Unchanged. Vercel domain setting, see "Not done here"                                                                                                                          |
| Canonical, description, Open Graph, Twitter | Present and correct on every page                                                                                                                                                                                            | Unchanged                                                                                                                                                                      |
| Open Graph image                            | 1200 x 630 PNG on both sites. Writing pages had no size or type tags, and the alt text was the page title with an em dash                                                                                                    | Writing pages add `og:image:type`, `og:image:width`, `og:image:height` and `twitter:image:alt`. The alt text describes the image: "Portrait of Gustavo Ocanto"                 |
| JSON-LD, profile                            | `Person`, `WebSite`, `ProfilePage`                                                                                                                                                                                           | Unchanged                                                                                                                                                                      |
| JSON-LD, writing                            | `Blog` on the index, one `BlogPosting` node per post                                                                                                                                                                         | Posts use an `@graph`: the `BlogPosting` links to the blog with `isPartOf`, plus a `BreadcrumbList` (Writing, then the post)                                                   |
| Writing sitemap dates                       | Taken from git commit times: 2026-12-05 for 33 of 34 posts, from a copy-editing commit, and 2026-12-04 for the other, while each page and its `dateModified` said 2026-07-22 to 2026-07-27. All 34 disagreed with their page | Taken from frontmatter `updated`, or `date`, which is what each page shows. The index uses the newest post date. The SEO guard fails the build if a date drifts                |
| Profile sitemap                             | One URL, `lastmod` from the newest content date in `workspace/store`                                                                                                                                                         | Unchanged                                                                                                                                                                      |
| `robots.txt`                                | Both hosts allow all and point at their sitemap                                                                                                                                                                              | Unchanged                                                                                                                                                                      |
| Markdown and `llms.txt`                     | Served with `X-Robots-Tag: noindex, follow`                                                                                                                                                                                  | Unchanged                                                                                                                                                                      |
| `hreflang`                                  | Profile declares `en-US` and `x-default` for the one URL                                                                                                                                                                     | Unchanged                                                                                                                                                                      |
| Writing fonts                               | Render-blocking Google Fonts stylesheet on a second origin, then font files from a third. VitePress also preloaded Inter (68 KB) on every page, and no page uses it                                                          | IBM Plex Sans and JetBrains Mono are self-hosted variable fonts. The Latin upright files are preloaded. Inter is gone. The writing CSP no longer allows the Google Fonts hosts |
| CI                                          | The SEO guards ran only inside the Vercel build                                                                                                                                                                              | CI runs `pnpm build` as well, so both SEO guards and the bundle guard gate pull requests                                                                                       |

### Lighthouse

Lighthouse 13.0.2, the version `pnpm perf:lighthouse` pins, in headless
Chrome. Mobile uses the default simulated slow 4G and 4x CPU slowdown; desktop
uses `--preset=desktop`. Each page and form factor ran three times, and the run
with the median performance score is reported. Scores are Performance /
Accessibility / Best practices / SEO.

Live sites, `main` at `388df79`:

| Page                          | Mobile        | Desktop        | Mobile FCP | Mobile LCP | CLS | TBT  |
| ----------------------------- | ------------- | -------------- | ---------- | ---------- | --- | ---- |
| Profile `/`                   | 100/97/92/100 | 100/100/92/100 | 1.5 s      | 1.5 s      | 0   | 0 ms |
| Writing `/`                   | 90/96/100/100 | 98/96/100/100  | 2.7 s      | 3.0 s      | 0   | 0 ms |
| Post `/handling-money-in-php` | 93/96/96/100  | 99/96/96/100   | 1.8 s      | 3.0 s      | 0   | 0 ms |

SEO scores 100 on every page already. The profile is not changed here.

Writing site, before and after. Both builds ran on the same local server with
brotli and clean URLs, so the comparison isolates this change:

| Page                     | Form    | Before        | After          | FCP before → after | LCP before → after |
| ------------------------ | ------- | ------------- | -------------- | ------------------ | ------------------ |
| `/`                      | mobile  | 92/96/100/100 | 96/96/100/100  | 2.7 s → 1.8 s      | 2.7 s → 2.5 s      |
| `/`                      | desktop | 97/96/100/100 | 100/96/100/100 | 1.0 s → 0.5 s      | 1.0 s → 0.7 s      |
| `/handling-money-in-php` | mobile  | 95/96/96/100  | 97/96/96/100   | 1.7 s → 1.5 s      | 2.8 s → 2.5 s      |
| `/handling-money-in-php` | desktop | 100/96/96/100 | 100/96/96/100  | 0.5 s → 0.5 s      | 0.8 s → 0.7 s      |

CLS is 0 to 0.001 and TBT is 0 ms in every run. The per-run numbers are in
[`lighthouse/summary.json`](lighthouse/summary.json).

What the numbers say:

- Mobile LCP moves from 2.7 and 2.8 s to 2.5 s, inside the "good" threshold
  for Core Web Vitals.
- The gain comes from the fonts. Before, the page waited on the Google Fonts
  stylesheet before it could paint, and Lighthouse put the render-blocking cost
  at 910 ms on the mobile index. After, no stylesheet blocks the paint on
  another origin.
- The mobile index transfers 199 KB instead of 249 KB. The unused Inter file
  was 68 KB. The self-hosted Latin files are 46 KB and 41 KB against Google's
  40 KB and 32 KB, because Google trims its files further.
- Accessibility stays at 96 because of colour contrast on faint text, which
  pull request #70 fixes. "Best practices" on posts stays at 96 because of the
  search 404 described under "Not done here".
- Local runs and live runs differ in server and network, so compare the
  before and after tables with each other, not with the live table.

## What changed

- `.vitepress/seo/sitemap-dates.ts`: sets each sitemap `lastmod` from the post
  frontmatter, through VitePress's `sitemap.transformItems`. `lastUpdated` is
  off, so the build no longer reads git history for dates.
- `.vitepress/seo/head.ts`: social-card size, type and alt tags, and the
  `@graph` with `BreadcrumbList` and `isPartOf` on posts.
- `.vitepress/seo/font-preloads.ts`: preload links for the two Latin font
  files, read from VitePress's built asset list. The build fails if a file
  goes missing.
- `.vitepress/theme/index.ts`, `SearchBox.vue`: import
  `vitepress/theme-without-fonts`, and import the `@fontsource-variable`
  fonts.
- `.vitepress/scripts/seo-guard.ts`: also checks `og:image`, `og:image:alt`,
  the post `BreadcrumbList`, and that the sitemap lists exactly the canonical
  pages with each post dated as the page says.
- `vercel.json`: the writing CSP drops `fonts.googleapis.com` and
  `fonts.gstatic.com`.
- `.github/workflows/ci.yml`: `build` joins the task matrix.

## Not done here

- **No deploy.** The live sites keep the old behaviour until this merges.
- **Resubmit the writing sitemap** in Search Console after deploy, so Google
  reads the corrected dates.
- **`www.gocanto.sh` redirected with 307.** The host was not attached to the
  Vercel project, so Vercel answered it with a temporary redirect, which tells
  search engines the `www` host may come back. On 6 Dec 2026 it was attached
  to the `gocanto-sh` project with a 308 redirect to `gocanto.sh`. This lives
  in the project's domain settings, not in `vercel.json`.
- **Trailing-slash URLs return 200.** The canonical tag already points at the
  URL without the slash, so search engines fold the two together. ollin.sh
  redirects instead. `"trailingSlash": false` in `vercel.json` would do the
  same here, but it applies to both hosts and to the `/writing/` path that
  preview hosts use, so it needs a check on a Vercel preview, which needs a
  Vercel sign-in.
- **Plain-text 404 page.** Both hosts return a real 404 status, which is what
  matters for search. A designed 404 page would need a shared `404.html` at
  the root of the combined output, which `infra/scripts/assemble-dist.ts`
  keeps empty on purpose.
- **Console errors that cost "Best practices" points.** On the profile, the
  CSP blocked the inline theme script because its allowed hash did not match
  the script. Pull request #70 removed the script, a follow-up removed the
  hash, and the profile SEO guard now fails the build if an inline script
  comes back. On every post, the semantic search client called
  `/api/search/query`, which `vercel.json` did not route anywhere, so it
  returned 404 and the page fell back to tag-based related posts. A rewrite
  now proxies that one path to the `writing-search` Worker on
  `writing-search.ollin.workers.dev`. The Worker's index route stays off the
  site.
- **Post dates after the copy edit.** If the December copy edit counts as an
  update, bump `updated` in each post's frontmatter. The page, the JSON-LD and
  the sitemap will then agree on the new date.
