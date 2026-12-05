/**
 * Comparison pages. Rules (docs/design/content-guidelines.md §4.2, ADR 0062):
 * state what is present on each side, never a quality verdict; every row is
 * checkable against the other platform's own page, linked as its source; rows
 * we could not confirm from an official page are left out, not guessed.
 *
 * CHECKED is the date these rows were last verified. Re-verify before each
 * release and update the date.
 */
export const CHECKED = "12 November 2026";
export const CHECKED_ISO = "2026-11-12";

export type RowKey = "dockerfile" | "postgres" | "redis" | "storage" | "alerts" | "seats" | "egress" | "ceiling";

export const ROWS: { key: RowKey; label: string; optivian: string }[] = [
  { key: "dockerfile", label: "Runs any Dockerfile as a long-running service", optivian: "Yes, built as written" },
  { key: "postgres", label: "Postgres from the platform itself", optivian: "Yes, in the same project" },
  { key: "redis", label: "Redis from the platform itself", optivian: "Yes, in the same project" },
  { key: "storage", label: "Object storage from the platform itself", optivian: "Yes, S3-compatible (Beta)" },
  { key: "alerts", label: "Alerts when a service is down or unhealthy", optivian: "Included, no rules to write (Beta)" },
  { key: "seats", label: "Charge per team member", optivian: "None" },
  { key: "egress", label: "Outbound bandwidth", optivian: "Billed per GB at a published rate" },
  { key: "ceiling", label: "A spending ceiling you set", optivian: "Yes, checked before any charge" },
];

export type Competitor = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  /** What the other platform is, said fairly. */
  about: string;
  rows: Partial<Record<RowKey, { value: string; source: string }>>;
  moving: string[];
  faqs: { q: string; a: string }[];
};

const MOVE_DOCKER = [
  "Make sure the app has a Dockerfile that starts a server on a port. The deploy guides have ready examples.",
  "Run optivian up --wait in the folder, or connect the GitHub repository.",
  "Add Postgres or Redis to the project and restore a standard dump of your data.",
  "Point your domain at the new service. The certificate is issued for you.",
];

export const COMPETITORS: Competitor[] = [
  {
    slug: "vercel",
    name: "Vercel",
    metaTitle: "Optivian and Vercel compared",
    metaDescription:
      "What Optivian and Vercel each include: containers, Postgres, Redis, storage, alerts, seat charges, bandwidth and spending limits. Every row linked to its source.",
    lede: "Vercel is a strong home for frontend frameworks. Optivian is one platform for the whole backend behind them. Here is what each includes.",
    about: "Vercel runs frontend frameworks and functions, and connects databases through its Marketplace.",
    rows: {
      dockerfile: { value: "In beta: containers run as autoscaling functions", source: "https://vercel.com/kb/guide/docker" },
      postgres: { value: "Through Marketplace partners", source: "https://vercel.com/docs/storage" },
      redis: { value: "Through Marketplace partners", source: "https://vercel.com/docs/storage" },
      storage: { value: "Yes, Vercel Blob", source: "https://vercel.com/docs/storage" },
      alerts: { value: "With the Observability Plus add-on", source: "https://vercel.com/docs/alerts" },
      seats: { value: "$20 a month per additional seat on Pro", source: "https://vercel.com/docs/plans/pro-plan" },
      egress: { value: "Billed beyond 1 TB a month on Pro", source: "https://vercel.com/pricing" },
      ceiling: { value: "Yes, a budget with optional pause", source: "https://vercel.com/docs/spend-management" },
    },
    moving: [
      "Add a Dockerfile to the app. The Next.js guide has one that uses standalone output.",
      "Run optivian up --wait in the folder, or connect the GitHub repository.",
      "Add Postgres to the project and restore a dump from your current database.",
      "Point your domain at the new service. The certificate is issued for you.",
    ],
    faqs: [
      { q: "Can I run Next.js on Optivian?", a: "Yes. Next.js runs as a regular Node server in a container, so server components, API routes and middleware all work." },
      { q: "Can I keep my frontend on Vercel and put the backend on Optivian?", a: "Yes. An API, workers and databases on Optivian are reachable from any frontend over HTTPS." },
    ],
  },
  {
    slug: "railway",
    name: "Railway",
    metaTitle: "Optivian and Railway compared",
    metaDescription:
      "What Optivian and Railway each include: Dockerfile deploys, Postgres, Redis, storage, alerts, bandwidth and spending limits. Every row linked to its source.",
    lede: "Railway and Optivian both run containers with databases alongside. Here is what each includes, row by row.",
    about: "Railway runs any container as a service, with database templates and usage-based pricing.",
    rows: {
      dockerfile: { value: "Yes", source: "https://docs.railway.com/guides/dockerfiles" },
      postgres: { value: "Yes, a Railway-maintained template", source: "https://docs.railway.com/guides/databases" },
      redis: { value: "Yes, a Railway-maintained template", source: "https://docs.railway.com/guides/databases" },
      storage: { value: "Yes, Railway Buckets", source: "https://docs.railway.com/guides/storage-buckets" },
      alerts: { value: "Threshold monitors on the Pro plan", source: "https://docs.railway.com/guides/observability" },
      seats: { value: "None on Pro", source: "https://railway.com/pricing" },
      egress: { value: "Billed per GB", source: "https://railway.com/pricing" },
      ceiling: { value: "Yes, a hard usage limit", source: "https://docs.railway.com/reference/usage-limits" },
    },
    moving: MOVE_DOCKER,
    faqs: [
      { q: "Will my Railway Dockerfile work on Optivian?", a: "Yes. A Dockerfile is built as written, with no proprietary runtime around it." },
      { q: "How do I move my database?", a: "Take a standard dump from the current database and restore it into the one you create in your Optivian project." },
    ],
  },
  {
    slug: "render",
    name: "Render",
    metaTitle: "Optivian and Render compared",
    metaDescription:
      "What Optivian and Render each include: Dockerfile deploys, Postgres, Redis, alerts, bandwidth and spending limits. Every row linked to its source.",
    lede: "Render and Optivian both run web services with managed data stores. Here is what each includes, row by row.",
    about: "Render runs web services, workers and static sites, with managed Postgres and a Redis-compatible store.",
    rows: {
      dockerfile: { value: "Yes", source: "https://render.com/docs/docker" },
      postgres: { value: "Yes, Render Postgres", source: "https://render.com/docs/service-types" },
      redis: { value: "Yes, Render Key Value", source: "https://render.com/docs/service-types" },
      alerts: { value: "Notifications for failed deploys, unhealthy services and full disks", source: "https://render.com/docs/notifications" },
      egress: { value: "Billed beyond the included amount", source: "https://render.com/docs/outbound-bandwidth" },
      ceiling: { value: "For build minutes", source: "https://render.com/docs/faq" },
    },
    moving: MOVE_DOCKER,
    faqs: [
      { q: "Will my Render service run on Optivian?", a: "If it builds from a Dockerfile or runs from an image, yes. It deploys as it is." },
      { q: "How do I move my database?", a: "Take a standard dump from Render Postgres and restore it into the Postgres you create in your Optivian project." },
    ],
  },
  {
    slug: "heroku",
    name: "Heroku",
    metaTitle: "Optivian and Heroku compared",
    metaDescription:
      "What Optivian and Heroku each include: container deploys, Postgres, Redis and alerts. Every row linked to its source, with steps for moving an app across.",
    lede: "Heroku made git push to deploy the standard. Optivian keeps that and puts the rest of the backend in the same project. Here is what each includes.",
    about: "Heroku runs apps on dynos from buildpacks or container images, with Heroku Postgres and a key-value store.",
    rows: {
      dockerfile: { value: "Yes, through Container Registry, with limits", source: "https://devcenter.heroku.com/articles/container-registry-and-runtime" },
      postgres: { value: "Yes, Heroku Postgres", source: "https://www.heroku.com/pricing" },
      redis: { value: "Yes, Heroku Key-Value Store", source: "https://www.heroku.com/pricing" },
      alerts: { value: "Threshold alerts on Standard and Performance dynos", source: "https://devcenter.heroku.com/articles/metrics" },
    },
    moving: [
      "Add a Dockerfile that runs the same command as the web line in your Procfile.",
      "Run optivian up --wait in the folder, or connect the GitHub repository.",
      "Copy your config vars across with optivian env set.",
      "Add Postgres to the project and restore a dump taken with pg_dump.",
    ],
    faqs: [
      { q: "I use buildpacks, not Docker. Can I still move?", a: "Yes, by adding a Dockerfile. The deploy guides have short ones for Node.js, Python and Next.js that do what the buildpack does." },
      { q: "How do I move my Heroku Postgres data?", a: "Take a dump with pg_dump and restore it into the Postgres you create in your Optivian project. It is the standard engine on both sides." },
    ],
  },
];

export const competitorBySlug = (slug: string) => COMPETITORS.find((c) => c.slug === slug);
