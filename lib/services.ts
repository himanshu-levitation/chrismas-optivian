/**
 * The six services (docs/positioning.md §6, ADR 0062). A status badge is a
 * factual claim: change it here only when the product status changes.
 */
export type Status = "GA" | "Beta" | "Coming";
export type GlyphName = "compute" | "database" | "cache" | "queue" | "storage" | "monitoring";

export type Service = {
  slug: GlyphName;
  name: string;
  status: Status;
  /** One short line for tiles. */
  line: string;
  /** One sentence for cards. */
  job: string;
  instead: string;
  vendor: string;
  metaTitle: string;
  metaDescription: string;
  h1: [string, string];
  lede: string;
  points: { title: string; body: string }[];
  snippet?: { label: string; code: string };
  faqs: { q: string; a: string }[];
  guides: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "compute",
    name: "Compute",
    status: "GA",
    line: "Live URL, TLS, rollback",
    job: "Any Docker app becomes a live URL with TLS, a domain, logs and rollback.",
    instead: "a hosting platform",
    vendor: "Hosting vendor",
    metaTitle: "Compute: run any Docker app with TLS and a live URL",
    metaDescription:
      "Deploy a Dockerfile, a Compose file, a prebuilt image or a static site. Optivian builds it, gives it a live URL with TLS, and keeps logs and previous releases ready.",
    h1: ["Any Docker app.", "A live URL."],
    lede: "Push a repo or a folder. Optivian builds it, routes traffic to it over TLS and keeps every previous release ready to roll back to.",
    points: [
      { title: "Four ways in", body: "A Dockerfile, a Compose file, a prebuilt image or a static site. There is no proprietary runtime and no framework to adopt." },
      { title: "Push to deploy", body: "Connect a GitHub repo and every push to the branch you choose builds and deploys. Or deploy the folder you are in from the CLI, with no commit." },
      { title: "A URL straight away", body: "Each service gets an address on optivian.app with TLS. Add your own domain and its certificate is issued and renewed for you." },
      { title: "Logs while it builds and runs", body: "Build logs stream as the build runs. Runtime logs are there the moment the container starts." },
      { title: "Scale between limits you set", body: "Run more replicas by hand, or let the service scale between a floor and a ceiling you choose." },
      { title: "Roll back from the list", body: "Every release is kept. Pick a previous one from the deployments list and it becomes live again." },
    ],
    snippet: { label: "Deploy the folder you are in", code: "$ npm install -g @optivian/cli\n$ optivian login\n$ optivian up --wait" },
    faqs: [
      { q: "Do I have to change my app to run it on Optivian?", a: "No. If it has a Dockerfile, a Compose file or a prebuilt image, or it is a static site, it deploys as it is." },
      { q: "Can I deploy without pushing to Git?", a: "Yes. Run optivian up in a folder and the CLI uploads and deploys it. Files in .gitignore are left out, and .env files and private keys are never uploaded." },
      { q: "Can I use my own domain?", a: "Yes. Add the domain to a service, create the DNS record the dashboard shows you, and the certificate is issued and renewed automatically." },
      { q: "What if a deploy fails?", a: "The previous release keeps serving. The failed deployment shows the reason and the tail of the build log, in the dashboard and from optivian deploy --wait." },
    ],
    guides: ["nextjs", "node", "python", "dockerfile", "docker-compose", "static-site"],
  },
  {
    slug: "database",
    name: "Database",
    status: "GA",
    line: "Postgres next to your app",
    job: "Postgres, provisioned next to your app. MySQL, MariaDB and MongoDB too.",
    instead: "a hosted database vendor",
    vendor: "Postgres vendor",
    metaTitle: "Database: Postgres provisioned in the same project as your app",
    metaDescription:
      "Add Postgres, MySQL, MariaDB or MongoDB to a project in Optivian. Real engines, a standard connection string, and a dump that works anywhere.",
    h1: ["Postgres,", "next to your app."],
    lede: "Add a database to the project that needs it. It is real Postgres, it lives beside the app that uses it, and a standard dump takes it anywhere.",
    points: [
      { title: "Real engines", body: "Postgres, MySQL, MariaDB and MongoDB. The tools, drivers and ORMs you already use work without changes." },
      { title: "In the same project", body: "The database sits in the project with the service that reads it, on the same bill and in the same dashboard." },
      { title: "Not on the public internet", body: "A database is reachable from your project. Nothing is public unless you publish it." },
      { title: "Yours to take away", body: "A standard dump and restore works in both directions. Bringing data in and taking it out use the same tools." },
    ],
    faqs: [
      { q: "Is this real Postgres?", a: "Yes. It is the standard Postgres engine, so extensions, drivers and migration tools behave as they do anywhere else." },
      { q: "Can I move an existing database in?", a: "Yes. Restore a standard dump into the database you create. The same applies to MySQL, MariaDB and MongoDB with their own tools." },
      { q: "Can I get my data out?", a: "Yes. Take a dump with the engine's own tool and restore it wherever you like." },
    ],
    guides: ["nextjs", "python", "docker-compose"],
  },
  {
    slug: "cache",
    name: "Cache",
    status: "GA",
    line: "Redis, ready to use",
    job: "Redis, provisioned in the same project as the app that uses it.",
    instead: "a hosted Redis vendor",
    vendor: "Redis vendor",
    metaTitle: "Cache: Redis in the same project as your app",
    metaDescription:
      "Add Redis to an Optivian project for caching, sessions and rate limiting. No separate signup, no extra dashboard, no second bill.",
    h1: ["Redis,", "without the signup."],
    lede: "Add Redis to a project for caching, sessions and rate limits. It arrives in the project you are already working in.",
    points: [
      { title: "Standard Redis", body: "Your existing client library connects with a normal connection string." },
      { title: "Beside your app", body: "The cache runs in the same project as the service that calls it, so there is no cross-vendor hop to reason about." },
      { title: "One place to look", body: "Its logs and metrics sit with the rest of the project instead of in another vendor's console." },
    ],
    faqs: [
      { q: "What can I use it for?", a: "Anything you use Redis for today: caching, sessions, rate limiting, locks and simple pub/sub." },
      { q: "Do I need a separate account?", a: "No. Redis is added to a project from the same dashboard and appears on the same bill." },
    ],
    guides: ["node", "docker-compose"],
  },
  {
    slug: "queue",
    name: "Queue",
    status: "Coming",
    line: "Workers for long jobs",
    job: "Redis plus a worker process you declare, for long-running jobs with no HTTP route.",
    instead: "a queue service",
    vendor: "Queue vendor",
    metaTitle: "Queue: background workers for long-running jobs",
    metaDescription:
      "Coming to Optivian: declare a worker process next to your web service and run background jobs on Redis, in the same project.",
    h1: ["Background jobs,", "in the same project."],
    lede: "Queue is being built. It pairs Redis with a worker process you declare: a long-running job with no HTTP route, deployed with the rest of your app.",
    points: [
      { title: "A worker is just a process", body: "Declare a second process for your app. It runs continuously, takes no web traffic and is deployed from the same repo." },
      { title: "Backed by Redis", body: "Jobs travel through the Redis already in your project, with the queue library you already know." },
      { title: "Shipped in the open", body: "The badge on this page changes when the service does. The changelog records the date." },
    ],
    faqs: [
      { q: "Can I use Queue today?", a: "Not yet. It is marked Coming. Compute, Database and Cache are generally available now." },
      { q: "How will I know when it ships?", a: "The status badge on this page changes and the release is recorded in the changelog." },
    ],
    guides: ["node", "python"],
  },
  {
    slug: "storage",
    name: "Storage",
    status: "Beta",
    line: "S3-compatible files",
    job: "S3-compatible object storage for uploads and files.",
    instead: "a bucket on another cloud",
    vendor: "Storage vendor",
    metaTitle: "Storage: S3-compatible object storage for your app",
    metaDescription:
      "Object storage in beta on Optivian. It speaks the S3 API, so the SDKs and tools you already use for uploads and files keep working.",
    h1: ["Object storage", "that speaks S3."],
    lede: "Keep uploads and files in a bucket that belongs to your organization. It speaks the S3 API, so existing SDKs and tools work.",
    points: [
      { title: "The S3 API", body: "Point your existing S3 client at the endpoint. There is no new SDK to learn." },
      { title: "With the rest of your backend", body: "Storage is managed from the same dashboard as your services and databases." },
      { title: "In beta", body: "Storage is available to beta accounts and is still growing. The badge and the changelog record each step." },
    ],
    faqs: [
      { q: "Will my S3 code work?", a: "Storage speaks the S3 API, so standard S3 SDKs and command-line tools can talk to it." },
      { q: "What does Beta mean here?", a: "The service is available and in use, and it is still being extended before it is marked generally available." },
    ],
    guides: ["nextjs", "python"],
  },
  {
    slug: "monitoring",
    name: "Monitoring",
    status: "Beta",
    line: "Alerts nobody configured",
    job: "Logs, metrics and alerts nobody had to configure.",
    instead: "an error tracker and a metrics tool",
    vendor: "Monitoring vendor",
    metaTitle: "Monitoring: logs, metrics and alerts with zero setup",
    metaDescription:
      "Optivian already runs your app, so it already knows when it is down, slow, erroring, out of memory or out of disk. Logs, metrics and alerts with nothing to install.",
    h1: ["Alerts nobody", "had to configure."],
    lede: "The platform is already underneath your app, so there is no SDK to install and no rule to write. You are told when something is wrong.",
    points: [
      { title: "No setup", body: "There is no agent to install and no project to create in another tool. Monitoring starts when the service does." },
      { title: "Five things you are told about", body: "Down, slow, erroring, out of memory and out of disk. Each arrives without you authoring an alert rule." },
      { title: "One timeline", body: "Logs and metrics for every service in a project sit together, so an incident is read in one place." },
      { title: "Build and runtime logs", body: "Build output streams while the build runs. Runtime logs are available per service, in the dashboard and from the CLI." },
    ],
    snippet: { label: "Read logs from the terminal", code: "$ optivian logs checkout-api web --lines 200 --timestamps" },
    faqs: [
      { q: "Do I need to add an SDK to my app?", a: "No. Monitoring works from the platform side, so your code does not change." },
      { q: "Do I have to write alert rules?", a: "No. You are told when a service is down, slow, erroring, out of memory or out of disk without configuring anything." },
      { q: "What does Beta mean here?", a: "Monitoring is available and in use, and it is still being extended before it is marked generally available." },
    ],
    guides: ["nextjs", "node", "docker-compose"],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
