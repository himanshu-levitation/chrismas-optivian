# Optivian Marketing Site — MVP TASKS

**Stack:** Next.js (latest, App Router) · React 19 · TypeScript strict · Tailwind v4 · MDX for blog · Vercel-ready (or self-host).
**Hosting target:** Lightning fast — static-first (SSG / ISR), zero client JS where possible, no heavy frameworks beyond Next.
**Design system:** Dark-mode only. Lime/olive accent (`#A8C73C` / `#D7FF64` / `#7A8F2C`) on near-black `#050505`. Inter + JetBrains Mono. Full token list ported from `optivian (2).html`.

---

## Locked scope decisions (from brief)

| Decision | Choice |
| --- | --- |
| **Product claims posture** | Roadmap-honest. Real products get full pages; roadmap products show on `/products/` hub as "Coming soon — join waitlist" cards with no individual pages, no fake screenshots, no fabricated stats. |
| **MVP scope** | Lean SEO base + power SEO pages (~50 pages). Includes top-5 migrations, top-5 compares, top-10 stacks, alternatives/heroku hub. |
| **No dummy content** | Every link resolves. Every claim is grounded. No placeholder lorem-ipsum, no fake testimonials, no fabricated metrics, no logo walls of customers we don't have. |
| **No broken links** | Navbar and footer trimmed to only built pages. All internal hrefs verified before merge. External links open in new tab + `rel="noopener"`. |

**What `/products/*` real pages map to (per Optivian product audit):**

- ✅ Real today (full pages): Web Services, Static Sites, Background Workers, Cron Jobs, Postgres, Redis, Git Deploy (push-to-deploy), Preview Environments, Custom Domains, Logs, Secrets, CLI, API.
- 🟡 Coming soon (hub-only with waitlist): GPU Compute, AI Inference, Edge Functions, Serverless Functions, Object Storage, ClickHouse, MongoDB, Vector DB, CDN, Load Balancer, DNS, DDoS, WAF, SSO, IAM, Audit Logs (the audit-log feature exists internally; surface decision deferred), Metrics, Traces, Alerts, Uptime Monitoring.

---

## NOT in MVP (explicit non-goals)

- AI/GPU product pages, edge-function pages, vector-DB pages → only listed on hub as "Coming soon".
- Full glossary tree, free tools, regions/[region] programmatic pages, how-to long tail.
- Full case studies / customer stories (no signed customers yet).
- Full webinars / events / podcasts / press / investors pages.
- Industry-by-industry solutions (fintech/healthtech/etc.) — Q2.
- I18n / localized routes — Q3.
- Templates marketplace — Q2.
- Documentation deep tree — MVP ships a `/docs/` hub that links to externally hosted docs (or 1-pager) until docs site is built.

---

# Phase A — Foundation (P0, must complete first)

| ID | Task | Path / file | Notes |
| --- | --- | --- | --- |
| A1 | Init Next.js latest project with App Router, TS strict, Tailwind v4 | `package.json`, `next.config.ts`, `tsconfig.json`, `app/` | `pnpm` to match product repo; no `^`/`~` in deps. |
| A2 | Port design tokens to Tailwind v4 `@theme` directive | `app/globals.css` | All `--bg`, `--lime`, `--text*`, `--radius*`, `--ease` from homepage. |
| A3 | Configure Inter + JetBrains Mono via `next/font` | `app/layout.tsx` | Self-hosted via next/font/google to avoid render-blocking. |
| A4 | Build atmospheric background component (radial gradients, dot overlay, drift animation) | `components/page-background.tsx` | Match homepage `.page` ::before/::after exactly. |
| A5 | Build shared `<Navbar />` (sticky, blur, mega menu, dropdown) | `components/nav/*` | **Trim links to only built pages.** Mega menu uses real products; coming-soon items go to `/products/#coming-soon` anchor. |
| A6 | Build shared `<Footer />` (brand, 7 cols, compliance row, bottom bar) | `components/footer/*` | Trim columns to built pages only. |
| A7 | Reusable primitives: `<Button />`, `<EyebrowLabel />`, `<SectionHeader />`, `<ContentCard />`, `<MetricStat />`, `<Pin />`, `<DeployLogCard />`, `<Terminal />` | `components/ui/*` | Pure RSC where possible; `'use client'` only where animation requires. |
| A8 | World-map dot generator (SSG, not client JS) | `components/visuals/world-map.tsx` | Pre-render SVG dots at build time so no JS ships. |
| A9 | SEO meta system: per-page `metadata` exports, OG image generation, canonical URLs | `app/lib/seo.ts`, `app/og/[slug]/route.tsx` | Default OG template with lime-on-black brand mark. |
| A10 | Structured data (JSON-LD) helpers: `Organization`, `WebSite`, `Article`, `Product`, `BreadcrumbList`, `FAQPage` | `app/lib/jsonld.ts` | Inject via `<script type="application/ld+json">`. |
| A11 | `app/sitemap.ts` (auto-generates from route manifest) | `app/sitemap.ts` | Excludes coming-soon stubs; includes only canonical built pages. |
| A12 | `app/robots.ts` | `app/robots.ts` | Allow all, point to sitemap, disallow `/api/*`. |
| A13 | `llms.txt` route (AIO standard — concise URL list + TL;DR for LLMs) | `app/llms.txt/route.ts` | Lists key URLs grouped by intent, with one-line summaries. |
| A14 | `.well-known/security.txt` | `public/.well-known/security.txt` | RFC 9116 — security contact, encryption key, hiring URL. |
| A15 | `not-found.tsx` (404) and `error.tsx` (500) | `app/not-found.tsx`, `app/error.tsx` | Branded, lime accent, search prompt + nav back. |
| A16 | Cookie banner + preferences toggle wired to `/legal/cookie-preferences/` | `components/cookie-banner.tsx` | GDPR-compliant: deny-by-default for non-essential. |
| A17 | Lighthouse / PageSpeed budget: LCP < 1.5s, JS bundle per route < 80KB | n/a (verification) | Verify before each phase merges. |

---

# Phase B — Critical pages (P0)

These are required for launch — no live site without them.

| ID | Path | Priority | Content brief |
| --- | --- | --- | --- |
| B1 | `/` (Home) | P0 | Adapt homepage HTML to Next.js. **Strip:** GPU section, customer-logo bar (replace with "Built by Optivian on Optivian" or remove), "10M+ deployments" stat (use grounded metric or omit), 120-region claim. **Keep:** hero with globe (only real regions plotted), deploy log demo, real feature grid (8 real products), real perf claims tied to bench page, DX terminal, 3 simple value-prop columns, real pricing teaser, final CTA. |
| B2 | `/pricing/` | P0 | Real plan tiers: Hobby (free), Pro (paid), Team (paid), Enterprise (custom). Real INR + USD pricing; UPI Autopay note for India; GST line; calculator deferred to P1. Feature checks tied to actual product capabilities. |
| B3 | `/about/` | P0 | Founder story (factual), mission ("global infra, India-first"), where we operate, current size, hiring CTA. No fake "team of 50" claims. |
| B4 | `/contact/` | P0 | Real contact form (POST to a form endpoint or mailto fallback), sales email, support email, India HQ address (if disclosable), GST number placeholder slot. |
| B5 | `/signup/` | P0 | Skeleton page that 302s to `app.optivian.com/signup` — or hosts the BetterAuth signup widget if cross-domain works. Decision in subtask. |
| B6 | `/login/` | P0 | Same approach as `/signup/`. |
| B7 | `/legal/terms/` | P0 | Real Terms of Service. Cite GST, Indian Contract Act, governing law, cancellation, refunds. **Source from a lawyer-reviewed template — flag for legal review before publish.** |
| B8 | `/legal/privacy/` | P0 | Real Privacy Policy. Lists data collected, retention, sub-processors, GDPR + DPDPA (India) compliance. |
| B9 | `/legal/cookie-policy/` | P0 | Categories: essential, analytics, marketing. Lists actual cookies set. |
| B10 | `/legal/cookie-preferences/` | P0 | User-controlled toggle UI; reads/writes consent state used by banner. |
| B11 | `/legal/acceptable-use/` | P0 | What customers can/can't host (no malware, no spam relays, etc.). |
| B12 | `/legal/sla/` | P0 | Public SLA tiers + credit table. Match Pro/Team/Enterprise plan promises only. |
| B13 | `/legal/dpa/` | P0 | Data Processing Agreement — downloadable PDF + on-page summary. |
| B14 | `/trust/` | P0 | Trust hub — links to security, sub-processors, responsible disclosure, DPA, status page. |
| B15 | `/trust/security/` | P0 | Real security architecture: mTLS, encrypted-at-rest customer secrets, audit logging, master-key isolation, Trivy scanning, gitleaks, IP allowlists. |
| B16 | `/trust/sub-processors/` | P0 | Real list: Razorpay (payments), AWS SES (email), Cloudflare (DNS+R2), Hetzner (compute), GitHub (OAuth). GDPR-required. |
| B17 | `/trust/responsible-disclosure/` | P0 | Reporting channel (security@), PGP key, scope, safe-harbour clause. Mirrors `/.well-known/security.txt`. |
| B18 | `/docs/` | P0 | Hub that links to externally hosted docs subdomain OR a static MDX-rendered "Quickstart + Concepts" page until full docs site exists. **No broken doc links anywhere on marketing site** — every doc link resolves to this hub or an existing doc. |

---

# Phase C — Products (P0)

Products hub + 7 real product detail pages (the rest live as "Coming soon" cards on the hub).

| ID | Path | Priority | Real / Coming soon | Notes |
| --- | --- | --- | --- | --- |
| C1 | `/products/` | P0 | hub | Grid of all primitives. Real products link to detail pages; coming-soon products show waitlist CTA opening a small modal/inline form. Group by Compute · Data · Networking · DX · Security. |
| C2 | `/products/web-services/` | P0 | real | Long-running Node/Python/Go/Ruby/etc. Auto-deploy from GitHub, custom domains, env vars, healthchecks, autoscaling status. |
| C3 | `/products/static-sites/` | P0 | real | JAMstack hosting via Coolify; build-and-serve, custom domains, redirects, headers. |
| C4 | `/products/background-workers/` | P0 | real | Always-on workers, queue consumers; same deploy pipeline as services. |
| C5 | `/products/cron-jobs/` | P0 | real | Scheduled jobs (the `ScheduledJob` schema exists in product); cron syntax, retries, run history. |
| C6 | `/products/postgresql/` | P0 | real | Managed Postgres provisioned per project, daily encrypted backups via age+R2, WAL archiving. |
| C7 | `/products/redis/` | P0 | real | Managed Redis 7 — cache + pubsub + queues. |
| C8 | `/products/git-deploy/` | P0 | real | Push-to-deploy, GitHub OAuth, PR previews, build minutes metering. |
| C9 | `/products/cli/` | P1 | real | Optivian CLI exists in product repo (`apps/cli`); document install + commands. |

---

# Phase D — SEO power pages (P0/P1)

These are the highest-converting organic traffic pages. Build with a fixed template — programmatic render from a data file.

## D.1 Solutions / By Stack — top 10

Template: hero with stack logo + lime accent → 3-step deploy guide (real commands) → "What you get" features tied to real products → migration pointer → pricing band → CTA.

| ID | Path | Priority | Stack |
| --- | --- | --- | --- |
| D1 | `/solutions/` | P0 | Hub |
| D2 | `/solutions/nextjs/` | P0 | Next.js |
| D3 | `/solutions/django/` | P0 | Django |
| D4 | `/solutions/rails/` | P0 | Ruby on Rails |
| D5 | `/solutions/nodejs/` | P0 | Node.js |
| D6 | `/solutions/python/` | P0 | Python |
| D7 | `/solutions/fastapi/` | P1 | FastAPI |
| D8 | `/solutions/go/` | P1 | Go |
| D9 | `/solutions/laravel/` | P1 | Laravel |
| D10 | `/solutions/express/` | P1 | Express |
| D11 | `/solutions/flask/` | P1 | Flask |

## D.2 Migration pages — top 5

Template: side-by-side "Heroku → Optivian" mapping table → step-by-step migration → pricing comparison → migration support CTA.

| ID | Path | Priority | Source |
| --- | --- | --- | --- |
| D12 | `/solutions/migrate-from-heroku/` | P0 | Heroku |
| D13 | `/solutions/migrate-from-vercel/` | P0 | Vercel |
| D14 | `/solutions/migrate-from-aws/` | P0 | AWS Elastic Beanstalk / App Runner |
| D15 | `/solutions/migrate-from-render/` | P0 | Render |
| D16 | `/solutions/migrate-from-railway/` | P0 | Railway |

## D.3 Compare pages — top 5

Template: feature matrix (honest — checks for both sides), pricing comparison, "best for X / best for Y" framing, third-party benchmark links if available.

| ID | Path | Priority | Competitor |
| --- | --- | --- | --- |
| D17 | `/compare/` | P0 | Hub |
| D18 | `/compare/optivian-vs-vercel/` | P0 | Vercel |
| D19 | `/compare/optivian-vs-render/` | P0 | Render |
| D20 | `/compare/optivian-vs-railway/` | P0 | Railway |
| D21 | `/compare/optivian-vs-heroku/` | P0 | Heroku |
| D22 | `/compare/optivian-vs-aws/` | P1 | AWS |

## D.4 Alternatives — top hub

| ID | Path | Priority | Notes |
| --- | --- | --- | --- |
| D23 | `/alternatives/heroku/` | P0 | "Heroku alternative" lands here. List 5 alternatives including Optivian; honest comparison; the Optivian column is just one of them. Differs from `/compare/optivian-vs-heroku/` in framing — this targets generic "alternative" search intent. |

---

# Phase E — Content seed (P1)

| ID | Path | Priority | Notes |
| --- | --- | --- | --- |
| E1 | `/blog/` | P0 | Blog index. MDX-driven. List view with cover, title, author, read time. |
| E2 | `/blog/[slug]/` | P0 | MDX article template — table of contents, prev/next, author card, share. |
| E3 | Seed post: "Why we built Optivian (and what hosting in India costs in 2026)" | P1 | Founder narrative. |
| E4 | Seed post: "Migrating a Django app from Heroku to Optivian in 14 minutes" | P1 | Real migration walkthrough. Backs `/solutions/migrate-from-heroku/`. |
| E5 | Seed post: "The architecture of a 99.999% deployment platform" | P1 | Engineering deep-dive. Mirrors product `ARCHITECTURE.md` highlights. |
| E6 | RSS feed at `/blog/rss.xml` | P1 | For aggregators + AIO. |

---

# Phase F — Polish + verification (P0)

Must complete before any launch.

| ID | Task | Notes |
| --- | --- | --- |
| F1 | Link audit: every internal href resolves, every external opens in new tab | Run a crawler against local build; fail CI if any 404. |
| F2 | Trim final navbar / footer to **only** the pages built in this MVP | No links to unbuilt pages. |
| F3 | OG image generator working for all routes; preview via opengraph.xyz | Per-route customization on at least Home / Pricing / each top-level hub. |
| F4 | JSON-LD validates via Google Rich Results test on top 10 pages | Organization, Product, Article, FAQ, Breadcrumb where applicable. |
| F5 | Lighthouse: LCP < 1.5s, CLS < 0.05, INP < 200ms on Home + 3 sample pages | Verified on production build, throttled mobile. |
| F6 | a11y: axe-core run on every page, zero serious violations | Keyboard nav full coverage, contrast AA on dark theme. |
| F7 | Reduced-motion: all animations gate on `prefers-reduced-motion: reduce` | Audit every animated component. |
| F8 | `llms.txt` reviewed and updated with final URL list + summaries | Grouped by intent (products, solutions, compare, legal, etc.). |
| F9 | `sitemap.xml` includes only canonical built URLs, served from `/sitemap.xml` | Submitted to Search Console post-deploy. |
| F10 | 404 page tested by visiting unknown routes — never errors out | Includes search box + nav back. |
| F11 | Cookie banner verified: blocks analytics until consent | Test in incognito. |
| F12 | All copy passes "no dummy content" check | No lorem ipsum, no fake testimonials, no fabricated metrics anywhere. |

---

# Build sequence

1. **Phase A** in full (foundation must precede pages).
2. **Phase B** (critical legal/auth/trust + Home + Pricing). Site can soft-launch after this.
3. **Phase C** (products) and **D.1 stacks (P0 only — D2-D6)** in parallel (one engineer / agent each).
4. **D.2 migrations + D.3 compares + D.4 alternatives** — programmatic from data file, single batch.
5. **D.1 stacks P1** (D7-D11) — same template, content fill-in.
6. **Phase E** content seed.
7. **Phase F** polish + verification gate before public link goes anywhere.

---

# Page totals

- Phase A: 0 pages (foundation/infra)
- Phase B: 18 pages
- Phase C: 9 pages (1 hub + 8 detail)
- Phase D: 23 pages (10 stacks + 5 migrations + 6 compares + 1 alternatives + 1 solutions hub already in D)
- Phase E: 1 index + 3 seed = 4 pages
- Phase F: 0 pages

**Total MVP: 54 routes** (plus 4 utility routes — robots, sitemap, llms.txt, security.txt).

---

# Open questions to resolve before / during build

1. **Auth pages** — embed BetterAuth UI on the marketing domain, or 302 to `app.optivian.com`? (Cross-domain cookies + branding tradeoff.)
2. **Legal text** — terms / privacy / DPA / SLA copy must be reviewed by legal counsel before publishing. MVP can ship behind feature flag if not ready.
3. **Customer logo bar / testimonials on Home** — drop entirely until we have signed customers, or replace with "early access" framing? Recommend drop until real.
4. **Real metrics on Home** — drop "10M+ deployments / 99.999% / 120 regions" until honest numbers exist; replace with founder/mission narrative or specific real numbers (e.g. "Hosted on bare metal in 2 regions today, 6 by Q3 2026").
5. **Docs subdomain** — does `docs.optivian.com` exist yet? If not, `/docs/` ships a static "coming soon + read CLAUDE.md on GitHub" until built.
6. **Pricing in INR vs USD** — show both with detected default per IP, or pick one? Recommend both with a toggle.
