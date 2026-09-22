/**
 * Migration guide content — one entry per source platform.
 * Each describes the mental-model mapping and a step-by-step guide.
 */

export type MigrationContent = {
  slug: string;
  source: string;
  positioning: string;
  intro: string;
  whyMove: ReadonlyArray<{ title: string; body: string }>;
  mapping: ReadonlyArray<{ from: string; to: string; note?: string }>;
  steps: ReadonlyArray<{ title: string; body: string }>;
  codeBlock?: { lang: string; title: string; code: string };
  faqs: ReadonlyArray<{ q: string; a: string }>;
};

export const MIGRATIONS: ReadonlyArray<MigrationContent> = [
  {
    slug: "heroku",
    source: "Heroku",
    positioning:
      "If you grew up on Heroku, Optivian will feel familiar — but on bare-metal pricing, with India-first billing, and without the platform stagnation.",
    intro:
      "Optivian uses the same mental model as Heroku — services, workers, scheduled jobs, encrypted environment variables, push-to-deploy from GitHub. The migration is mostly about porting your Procfile and changing where DNS points.",
    whyMove: [
      { title: "Per-second metering", body: "Pay only for what runs. No more &lsquo;dyno hours&rsquo; on idle dynos waiting for traffic." },
      { title: "INR billing with GST", body: "Indian customers get GST-compliant invoices in INR with UPI Autopay. No FX surcharge, no tax-paperwork hassle." },
      { title: "Modern Postgres", body: "Postgres 16, daily encrypted backups, and WAL archiving on Pro and above." },
    ],
    mapping: [
      { from: "Procfile (web)", to: "services.web in optivian.yaml" },
      { from: "Procfile (worker)", to: "services.<name> with type: worker" },
      { from: "Procfile (release)", to: "release: command in your service" },
      { from: "Heroku Scheduler", to: "services.<name> with type: cron" },
      { from: "Config Vars", to: "Encrypted environment variables (set via dashboard or CLI)" },
      { from: "Heroku Postgres", to: "Managed PostgreSQL (DATABASE_URL injected)" },
      { from: "Heroku Redis", to: "Managed Redis (REDIS_URL injected)" },
      { from: "Heroku CLI", to: "optivian CLI (single binary, similar UX)" },
      { from: "GitHub Auto Deploys", to: "Connect repo + branch → push to deploy" },
      { from: "Review Apps", to: "PR previews (open / sync / close lifecycle)" },
    ],
    steps: [
      { title: "Audit your Procfile", body: "Identify every process: web, worker, release, and any scheduled jobs you have configured in Heroku Scheduler." },
      { title: "Translate to optivian.yaml", body: "One stanza per process. Web becomes type: web, workers become type: worker, scheduled jobs become type: cron." },
      { title: "Provision Postgres and Redis", body: "Two clicks each. DATABASE_URL and REDIS_URL are injected into your service environments." },
      { title: "Move config vars", body: "Run heroku config in your old app; paste the values into the Optivian dashboard. We never log them." },
      { title: "Cut over DNS", body: "Lower your domain TTL 24 hours before; switch the CNAME to your Optivian app; let traffic drain." },
      { title: "Decommission Heroku", body: "After a soak period, delete the Heroku app. Backups of your Heroku Postgres are kept for 25 days post-delete on their side." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "Procfile → optivian.yaml",
      code: `# OLD: Procfile (Heroku)
# web: gunicorn project.wsgi --workers 4
# worker: celery -A project worker --loglevel info
# release: python manage.py migrate
# Heroku Scheduler: python manage.py send_newsletter (weekly Mon 08:00)

# NEW: optivian.yaml
services:
  web:
    type: web
    build: pip install -r requirements.txt
    start: gunicorn project.wsgi --workers 4
    release: python manage.py migrate
    healthcheck:
      path: /healthz
  worker:
    type: worker
    start: celery -A project worker --loglevel info
  send-newsletter:
    type: cron
    start: python manage.py send_newsletter
    schedule: "0 8 * * MON"`,
    },
    faqs: [
      {
        q: "Will my buildpacks work?",
        a: "Optivian doesn&rsquo;t use Heroku-style buildpacks; we use Dockerfiles or first-class language detection. For most apps the migration is one Dockerfile (or none) — easier than wrangling buildpack versions.",
      },
      {
        q: "What about Heroku add-ons?",
        a: "Most named add-ons (Papertrail, Logentries, etc.) we replace with built-ins (live logs in the dashboard) or with a service of your choice connected via env vars. We&rsquo;re building a small marketplace; until then, point an add-on URL at the env var.",
      },
      {
        q: "Can you help with the migration?",
        a: "Yes. For Pro and above, we offer a free migration session — share your repo and Procfile and we&rsquo;ll get the first deploy working with you on a call.",
      },
    ],
  },
  {
    slug: "vercel",
    source: "Vercel",
    positioning:
      "If you outgrew Vercel because of pricing, vendor lock, or the need to run something Vercel doesn&rsquo;t — Optivian is the boring, predictable option.",
    intro:
      "Vercel is excellent for Next.js + Edge functions on a Vercel-shaped workload. Optivian is excellent for the broader case: Next.js + a Postgres database + workers + cron + a custom Dockerfile, all billed transparently per-second on bare-metal pricing.",
    whyMove: [
      { title: "Predictable pricing", body: "Per-second metering, no surprise overages, no &lsquo;function invocations&rsquo; counter ticking up while you debug." },
      { title: "Run more than functions", body: "Long-running services, workers, cron jobs, managed Postgres, all in the same project as your Next.js app." },
      { title: "Indian INR + GST billing", body: "Invoices that work for your Indian accountant out of the box." },
    ],
    mapping: [
      { from: "Vercel project", to: "Optivian project" },
      { from: "Production deployment", to: "default branch deploy" },
      { from: "Preview deployments", to: "PR previews (auto)" },
      { from: "Environment variables (per-env)", to: "Branch-mapped env vars" },
      { from: "Vercel Postgres / KV / Blob", to: "Managed Postgres + Redis (Object storage on roadmap)" },
      { from: "Edge functions", to: "Web Service running close to users (true edge on roadmap)" },
      { from: "ISR", to: "Native — Next.js runs as a full Node server" },
      { from: "Domain registrar", to: "Bring your own DNS to Cloudflare or another registrar" },
    ],
    steps: [
      { title: "Connect the same GitHub repo", body: "We don&rsquo;t need a fork — point at the existing repo and pick the same default branch." },
      { title: "Re-create env vars", body: "Vercel → Settings → Environment Variables → Export. Paste into Optivian per environment (production, preview)." },
      { title: "Provision a database", body: "If you used Vercel Postgres, export with pg_dump and restore into our managed Postgres. We have a script." },
      { title: "Update DNS", body: "Lower TTL the day before; switch the CNAME / A record. Vercel keeps serving the old version until it&rsquo;s drained." },
      { title: "Test PR previews", body: "Open a small PR and verify the preview URL builds. Tweak any vercel.json-specific things into optivian.yaml." },
    ],
    faqs: [
      {
        q: "Do you support Next.js with the same fidelity?",
        a: "Yes. App Router, Server Components, Server Actions, route handlers, ISR, middleware. We run it as a full Node server; you don&rsquo;t lose any feature.",
      },
      {
        q: "What about Edge functions?",
        a: "Today, route them through the Web Service running near your users. True edge runtime is on our networking roadmap.",
      },
      {
        q: "vercel.json — what becomes of it?",
        a: "Most settings translate cleanly to optivian.yaml or build-command flags. Headers/redirects move to optivian.json. Routing rewrites usually live inside Next.js anyway.",
      },
    ],
  },
  {
    slug: "aws",
    source: "AWS",
    positioning:
      "If you&rsquo;re running on Elastic Beanstalk, App Runner, or hand-rolled ECS, you can have most of that simplicity without the AWS yak-shave.",
    intro:
      "AWS is the right answer at very large scale. For small to mid-sized teams, it&rsquo;s often a tax on every team-week — IAM, VPCs, security groups, log shipping, RDS sizing — that doesn&rsquo;t produce product. Optivian gives you the well-trodden 80% of those workloads, packaged.",
    whyMove: [
      { title: "Boring infrastructure", body: "No VPC peering, no IAM-policy archaeology. Connect a GitHub repo, set env vars, deploy." },
      { title: "Predictable pricing", body: "No 12 line items, no NAT-gateway-burned-down-the-house surprise. One bill, in your currency." },
      { title: "Built-in safety nets", body: "Encrypted env vars, daily backups, audit log on every mutation — without writing the CloudFormation for them." },
    ],
    mapping: [
      { from: "Elastic Beanstalk web tier", to: "Web Service" },
      { from: "ECS task / Fargate service", to: "Web Service or Worker (depending on traffic)" },
      { from: "RDS PostgreSQL", to: "Managed PostgreSQL" },
      { from: "ElastiCache Redis", to: "Managed Redis" },
      { from: "EventBridge cron", to: "Cron Job (type: cron)" },
      { from: "Secrets Manager / SSM", to: "Encrypted environment variables" },
      { from: "ALB + ACM", to: "Custom domain with auto-renewed TLS" },
      { from: "S3 + CloudFront", to: "Static Sites (CDN edge on networking roadmap)" },
      { from: "CloudWatch Logs", to: "Live logs in dashboard + audit log" },
    ],
    steps: [
      { title: "Identify the workloads to move", body: "Web tier first; databases second (they need a small downtime window); workers third." },
      { title: "Containerise (if you aren&rsquo;t already)", body: "Most EB / EC2 apps move easily into a Dockerfile. We have starter Dockerfiles per language." },
      { title: "Stand up Optivian alongside", body: "Run both in parallel. Use a feature flag or canary subdomain to send a fraction of traffic." },
      { title: "Migrate the database", body: "pg_dump → restore. Or use logical replication for zero-downtime cutovers (Pro / Team)." },
      { title: "Cut over DNS", body: "Lower TTL, switch the record, drain old traffic. Decommission AWS resources after a soak." },
    ],
    faqs: [
      {
        q: "What about S3?",
        a: "We&rsquo;re working on Object Storage as a first-class product. Until then, point your app at any S3-compatible store (Cloudflare R2 is our internal pick) via env vars.",
      },
      {
        q: "What if I need to be in a specific AWS region?",
        a: "We can&rsquo;t put you in an AWS region; we run on bare metal in EU and India today, with more regions on the roadmap. If you have a specific data-residency requirement, talk to us.",
      },
      {
        q: "Lambda?",
        a: "We don&rsquo;t have a serverless-functions product yet — that&rsquo;s on the roadmap. For now, run the same code as a long-running web service or worker.",
      },
    ],
  },
  {
    slug: "render",
    source: "Render",
    positioning:
      "Render and Optivian are the closest peers in the modern PaaS space. The two big reasons to switch: India-first billing and a different opinion on what &lsquo;included&rsquo; means.",
    intro:
      "Render is a great platform; if it works for you, it works. The two reasons people move from Render to Optivian are: (a) you do business in India and want INR billing with GST + UPI Autopay; (b) you want a deeper India / APAC presence over time. Otherwise the mental models are nearly identical.",
    whyMove: [
      { title: "INR billing with GST", body: "Render bills in USD only. We bill Indian customers in INR with proper GST invoices and UPI Autopay." },
      { title: "Closer support in IST", body: "Our team is in India. Working hours overlap with yours by default." },
      { title: "Audit log out of the box", body: "Every mutation is logged on Pro and above — no add-on, no extra config." },
    ],
    mapping: [
      { from: "Render Web Service", to: "Web Service" },
      { from: "Render Static Site", to: "Static Sites" },
      { from: "Render Background Worker", to: "Background Workers" },
      { from: "Render Cron Job", to: "Cron Jobs" },
      { from: "Render Postgres", to: "Managed PostgreSQL" },
      { from: "Render Redis", to: "Managed Redis" },
      { from: "Environment Groups", to: "Branch-mapped env vars" },
      { from: "Health Check Path", to: "healthcheck.path in optivian.yaml" },
    ],
    steps: [
      { title: "Connect the same repo", body: "GitHub OAuth at the org level, then pick the repo and branch you currently deploy from Render." },
      { title: "Translate render.yaml", body: "render.yaml → optivian.yaml; the structure is similar. We have a converter on request." },
      { title: "Move env vars", body: "Render dashboard → export. Paste into Optivian per branch / environment." },
      { title: "Migrate Postgres", body: "Render Postgres dump → our managed Postgres. Logical replication available for zero-downtime." },
      { title: "Cut over DNS", body: "Same drill — lower TTL, switch CNAME, drain." },
    ],
    faqs: [
      {
        q: "What about Render&rsquo;s Free tier?",
        a: "We don't run an always-on free tier — instead every account gets a 30-day free trial, then Hobby from ₹500/mo with a usage credit built in, and apps scale to zero so idle costs stay minimal.",
      },
      {
        q: "Disk service?",
        a: "Render Disk maps to Object Storage on our roadmap. For now most teams swap to S3-compatible storage via env vars.",
      },
    ],
  },
  {
    slug: "railway",
    source: "Railway",
    positioning:
      "Railway is a great prototyping platform. Optivian is the production-grade option once you&rsquo;ve outgrown the project-graph UX.",
    intro:
      "Railway shines for hobby projects and template-driven prototyping. As you grow into production traffic, audit requirements, and predictable bills, the tradeoffs change. Optivian is built for the production stage of the same lifecycle.",
    whyMove: [
      { title: "Predictable pricing", body: "Per-second metering with hard caps you set in the dashboard. No more &lsquo;why is the bill 4x last month&rsquo;." },
      { title: "Audit log, encrypted secrets, mTLS", body: "Production-grade defaults for compliance — no separate plan needed." },
      { title: "Indian INR billing", body: "GST invoices, UPI Autopay, IST support hours." },
    ],
    mapping: [
      { from: "Project (canvas)", to: "Project" },
      { from: "Service", to: "Service (web / worker / cron)" },
      { from: "Plugin (Postgres / Redis)", to: "Managed Postgres / Redis" },
      { from: "Environment", to: "Branch / environment env vars" },
      { from: "Variables", to: "Encrypted environment variables" },
      { from: "Templates", to: "Manual setup (templates marketplace on roadmap)" },
    ],
    steps: [
      { title: "Pick a service to start with", body: "If you have several, start with the highest-traffic web service to validate the migration." },
      { title: "Translate the canvas", body: "Each Railway service becomes one optivian.yaml stanza. Each plugin becomes a managed-database link." },
      { title: "Move env vars per environment", body: "Railway dashboard → export per env. Paste into Optivian per branch." },
      { title: "Migrate the database", body: "pg_dump / pg_restore. We can help on a free migration call." },
      { title: "Cut DNS", body: "Same routine. Drain traffic from Railway, then teardown." },
    ],
    faqs: [
      {
        q: "Do you have project canvases?",
        a: "Not as a graph UI today — services are listed and grouped by project. The full topology is described in optivian.yaml in your repo, which most production teams prefer for code-review reasons.",
      },
    ],
  },
];
