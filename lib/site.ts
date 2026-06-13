/**
 * Single source of truth for site-wide constants.
 * Update here, every page + sitemap + meta picks it up.
 *
 * Domain-agnostic by design. Set NEXT_PUBLIC_SITE_URL (and optionally
 * NEXT_PUBLIC_APP_URL / NEXT_PUBLIC_STATUS_URL) and the entire site
 * re-domains: SEO metadata, sitemap, OG, JSON-LD, canonical, emails,
 * status link, and signup/login CTAs. Everything below is DERIVED from
 * those knobs — never hardcode the domain anywhere else.
 *
 * Note: optivian.app is reserved for customers' temporary app domains
 * (e.g. myapp.optivian.app). It is NOT the dashboard. The control panel
 * lives at APP_URL (app.<domain>).
 */

/** Strip a trailing slash so we can safely concatenate paths. */
function trimTrailingSlash(value: string): string {
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

const SITE_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://optivian.cloud",
);

const APP_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.optivian.cloud",
);

// hostname derived from SITE_URL — drives every email and the status link.
const DOMAIN = new URL(SITE_URL).hostname;

const STATUS_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_STATUS_URL ?? `https://status.${DOMAIN}`,
);

/** Build a role-based address on the site's own domain (e.g. hello@<domain>). */
function email(role: string): string {
  return `${role}@${DOMAIN}`;
}

export const SITE = {
  name: "Optivian",
  url: SITE_URL,
  domain: DOMAIN,
  description:
    "Hosted, multi-tenant deployment platform. Push code from GitHub, deploy globally in minutes. India-first billing (GST, UPI Autopay), globally usable.",
  shortDescription: "Push code. Deploy globally. Built for modern teams.",
  locale: "en-US",
  defaultOgImage: "/og/default.png",
  themeColor: "#050505",
  twitter: "@optivian",
  github: "https://github.com/optivian",
  status: STATUS_URL,
  app: APP_URL,
  /** Dashboard sign-up / log-in live on the app origin, not the marketing site. */
  signupUrl: `${APP_URL}/signup`,
  loginUrl: `${APP_URL}/login`,
  apiHost: `api.${DOMAIN}`,
  appHost: new URL(APP_URL).hostname,
  docs: "/docs/",
  contactEmail: email("hello"),
  salesEmail: email("sales"),
  securityEmail: email("security"),
  supportEmail: email("support"),
  abuseEmail: email("abuse"),
  legalEmail: email("legal"),
  privacyEmail: email("privacy"),
  trustEmail: email("trust"),
} as const;

/**
 * Real product catalogue — used by /products/ hub and footer.
 * Coming-soon items show on hub with waitlist CTA but have no detail page yet.
 */
export type ProductStatus = "available" | "coming-soon";

export const PRODUCTS: ReadonlyArray<{
  slug: string;
  name: string;
  group: "compute" | "data" | "networking" | "dx" | "security" | "ai" | "observability";
  status: ProductStatus;
  href: string | null;
  oneLiner: string;
}> = [
  // Compute (real)
  {
    slug: "web-services",
    name: "Web Services",
    group: "compute",
    status: "available",
    href: "/products/web-services/",
    oneLiner: "Long-running apps in any language. Auto-deploy from GitHub.",
  },
  {
    slug: "static-sites",
    name: "Static Sites",
    group: "compute",
    status: "available",
    href: "/products/static-sites/",
    oneLiner: "JAMstack hosting with custom domains and instant rollback.",
  },
  {
    slug: "background-workers",
    name: "Background Workers",
    group: "compute",
    status: "available",
    href: "/products/background-workers/",
    oneLiner: "Always-on workers and queue consumers, same deploy pipeline.",
  },
  {
    slug: "cron-jobs",
    name: "Cron Jobs",
    group: "compute",
    status: "available",
    href: "/products/cron-jobs/",
    oneLiner: "Scheduled jobs with retries and run history.",
  },
  // Compute (coming soon)
  {
    slug: "serverless-functions",
    name: "Serverless Functions",
    group: "compute",
    status: "coming-soon",
    href: null,
    oneLiner: "Per-request compute, pay only for what you run.",
  },
  {
    slug: "edge-functions",
    name: "Edge Functions",
    group: "compute",
    status: "coming-soon",
    href: null,
    oneLiner: "V8 isolates close to your users.",
  },
  {
    slug: "bare-metal",
    name: "Bare Metal",
    group: "compute",
    status: "coming-soon",
    href: null,
    oneLiner: "Dedicated hardware for high-throughput workloads.",
  },

  // Data (real)
  {
    slug: "postgresql",
    name: "PostgreSQL",
    group: "data",
    status: "available",
    href: "/products/postgresql/",
    oneLiner: "Managed Postgres 16 with daily encrypted backups and WAL archiving.",
  },
  {
    slug: "redis",
    name: "Redis",
    group: "data",
    status: "available",
    href: "/products/redis/",
    oneLiner: "Managed Redis 7 — cache, queue, pubsub.",
  },
  // Data (coming soon)
  {
    slug: "object-storage",
    name: "Object Storage",
    group: "data",
    status: "coming-soon",
    href: null,
    oneLiner: "S3-compatible buckets with lifecycle rules.",
  },
  {
    slug: "clickhouse",
    name: "ClickHouse",
    group: "data",
    status: "coming-soon",
    href: null,
    oneLiner: "Columnar analytics database, managed.",
  },
  {
    slug: "vector-database",
    name: "Vector Database",
    group: "data",
    status: "coming-soon",
    href: null,
    oneLiner: "Embeddings + similarity search for AI workloads.",
  },

  // DX (real)
  {
    slug: "git-deploy",
    name: "Git Deploy",
    group: "dx",
    status: "available",
    href: "/products/git-deploy/",
    oneLiner: "Push to GitHub → live in minutes. Auto preview on every PR.",
  },
  {
    slug: "cli",
    name: "CLI",
    group: "dx",
    status: "available",
    href: "/products/cli/",
    oneLiner: "The optivian CLI — manage projects, logs, env, deploys.",
  },

  // Networking (coming soon)
  {
    slug: "edge-network",
    name: "Edge Network",
    group: "networking",
    status: "coming-soon",
    href: null,
    oneLiner: "Anycast routing across our global PoPs.",
  },
  {
    slug: "cdn",
    name: "CDN",
    group: "networking",
    status: "coming-soon",
    href: null,
    oneLiner: "Static asset delivery at the edge.",
  },
  {
    slug: "load-balancer",
    name: "Load Balancer",
    group: "networking",
    status: "coming-soon",
    href: null,
    oneLiner: "L4/L7 load balancing with health checks.",
  },
  {
    slug: "dns",
    name: "DNS",
    group: "networking",
    status: "coming-soon",
    href: null,
    oneLiner: "Authoritative DNS with global anycast.",
  },

  // Security (coming soon)
  {
    slug: "sso",
    name: "SSO",
    group: "security",
    status: "coming-soon",
    href: null,
    oneLiner: "SAML and OIDC for enterprise identity.",
  },
];

/**
 * Solutions — stack pages we will build for MVP.
 */
export const SOLUTION_STACKS: ReadonlyArray<{
  slug: string;
  name: string;
  priority: "P0" | "P1";
}> = [
  { slug: "nextjs", name: "Next.js", priority: "P0" },
  { slug: "django", name: "Django", priority: "P0" },
  { slug: "rails", name: "Rails", priority: "P0" },
  { slug: "nodejs", name: "Node.js", priority: "P0" },
  { slug: "python", name: "Python", priority: "P0" },
  { slug: "fastapi", name: "FastAPI", priority: "P1" },
  { slug: "go", name: "Go", priority: "P1" },
  { slug: "laravel", name: "Laravel", priority: "P1" },
  { slug: "express", name: "Express", priority: "P1" },
  { slug: "flask", name: "Flask", priority: "P1" },
];

/**
 * Migration source platforms — top 5 only for MVP.
 */
export const MIGRATIONS: ReadonlyArray<{ slug: string; name: string }> = [
  { slug: "heroku", name: "Heroku" },
  { slug: "vercel", name: "Vercel" },
  { slug: "aws", name: "AWS" },
  { slug: "render", name: "Render" },
  { slug: "railway", name: "Railway" },
];

/**
 * Comparison competitors — top 5 only for MVP.
 */
export const COMPARES: ReadonlyArray<{ slug: string; name: string; priority: "P0" | "P1" }> = [
  { slug: "vercel", name: "Vercel", priority: "P0" },
  { slug: "render", name: "Render", priority: "P0" },
  { slug: "railway", name: "Railway", priority: "P0" },
  { slug: "heroku", name: "Heroku", priority: "P0" },
  { slug: "aws", name: "AWS", priority: "P1" },
];

/**
 * Every canonical route on the site, as published in the sitemap and
 * checked against by the link-audit step in Phase F. Update when you add
 * a new page.
 */
export const ROUTES: ReadonlyArray<string> = [
  "/",
  "/pricing/",
  "/about/",
  "/contact/",
  "/signup/",
  "/login/",
  "/docs/",

  // Products
  "/products/",
  ...PRODUCTS.filter((p) => p.status === "available" && p.href).map((p) => p.href!),

  // Solutions
  "/solutions/",
  ...SOLUTION_STACKS.map((s) => `/solutions/${s.slug}/`),
  ...MIGRATIONS.map((m) => `/solutions/migrate-from-${m.slug}/`),

  // Compare
  "/compare/",
  ...COMPARES.map((c) => `/compare/optivian-vs-${c.slug}/`),

  // Alternatives
  "/alternatives/heroku/",

  // Trust
  "/trust/",
  "/trust/security/",
  "/trust/sub-processors/",
  "/trust/responsible-disclosure/",

  // Legal
  "/legal/terms/",
  "/legal/privacy/",
  "/legal/cookie-policy/",
  "/legal/cookie-preferences/",
  "/legal/acceptable-use/",
  "/legal/sla/",
  "/legal/dpa/",

  // Blog
  "/blog/",
  "/blog/why-we-built-optivian/",
  "/blog/migrate-django-from-heroku/",
  "/blog/architecture-of-five-nines/",
];
