/** Shared page content: changelog, blog posts, starter stacks, plans and the objections FAQ. */

export const HOME_FAQ = [
  {
    q: "Isn't putting everything on one vendor riskier?",
    a: "Not when you can leave. There is no proprietary runtime and no custom framework: your Dockerfile and your Postgres dump work anywhere. While you stay, your app runs isolated from every other customer's, and your secrets are encrypted and scoped to your app alone.",
  },
  { q: "Am I locked in?", a: "No. Your app is a standard container and your database is real Postgres. Take the Dockerfile and a dump, and run them wherever you like." },
  {
    q: "Is your database as good as a specialist's?",
    a: "It is real Postgres, provisioned in the same project as your app. A standard dump and restore works in both directions. MySQL, MariaDB and MongoDB are available too.",
  },
  {
    q: "What happens if I exceed my plan?",
    a: "Nothing is charged above the ceiling you set. We check the ceiling before any charge and send a notice before every debit. If a bill would go over, we talk to you first.",
  },
  { q: "Can I bring my existing app?", a: "Yes. If it has a Dockerfile, a compose file or a prebuilt image, or it is a static site, it deploys as it is. There is no framework to adopt." },
] as const;

/** Release notes. Each entry maps to changes that shipped in the platform repo on that date. */
export const CHANGELOG = [
  {
    date: "2026-09-28",
    title: "A spending ceiling you set, and rates that stay put",
    items: [
      "You authorise a monthly ceiling. We check it before any charge and send a notice before every debit.",
      "Your rates are fixed when you subscribe. A price change applies from your next renewal and never to usage you have already run up.",
      "A domain now belongs to your organization and can be pointed at any service, or moved between them.",
    ],
  },
  {
    date: "2026-09-27",
    title: "A Claude Code plugin",
    items: ["Install the Optivian plugin in Claude Code to deploy a repository or a local folder, and to fix a failed deploy until it is live."],
  },
  {
    date: "2026-09-22",
    title: "Deploy a folder, sign in from the browser, connect an AI agent",
    items: [
      "optivian up deploys the folder you are in, with no commit or push.",
      "optivian login opens your browser with a one-time code instead of asking you to paste a key.",
      "A hosted MCP server lets AI clients create projects, deploy and read logs after you approve access in the browser.",
    ],
  },
  {
    date: "2026-07-24",
    title: "Scoped, short-lived access tokens",
    items: ["Create tokens for scripts, CI and agents that can deploy and read logs but cannot delete things or read secret values."],
  },
  {
    date: "2026-07-21",
    title: "Repositories from more than one GitHub account",
    items: ["The repository picker now lists every GitHub account and organization you have connected."],
  },
  {
    date: "2026-07-16",
    title: "Roles for teams",
    items: ["Organization roles now decide who can change projects and services."],
  },
  {
    date: "2026-06-18",
    title: "Alerts for services that stop and disks that fill",
    items: [
      "You are alerted when a service goes down and when a disk is close to full.",
      "A certificate that is close to expiry raises an alert on its domain.",
      "Auto-deploy on push can be switched on or off per project.",
    ],
  },
  {
    date: "2026-06-17",
    title: "MySQL, MariaDB, MongoDB and Redis join Postgres",
    items: ["Every in-project database engine is now available.", "Apps and Compose files that declare volumes get persistent storage."],
  },
  {
    date: "2026-06-16",
    title: "Static sites, Docker Compose, autoscaling and automatic TLS",
    items: [
      "Deploy a static site without a Dockerfile.",
      "Bring a full docker-compose.yml: each service in it becomes a service in your project.",
      "Scale a service between a floor and a ceiling you set.",
      "Custom domains get a certificate that is issued and renewed automatically.",
    ],
  },
] as const;

export type Block = { h?: string; p?: string[]; list?: string[]; code?: string };
export type Post = { slug: string; title: string; description: string; date: string; minutes: number; blocks: Block[]; related: { href: string; label: string }[] };

export const POSTS: Post[] = [
  {
    slug: "your-backend-breaks-at-the-seams",
    title: "Your backend breaks at the seams",
    description: "Outages rarely start inside a service. They start in the joins between the five to ten vendors a modern backend is assembled from.",
    date: "2026-11-12",
    minutes: 4,
    blocks: [
      {
        p: [
          "Ask a team where their last incident started and the answer is rarely \"Postgres fell over\" or \"the hosting platform went down\". It is an API key that expired. A webhook that failed without telling anyone. An environment variable that existed in one dashboard and not in another.",
          "Each of those is a seam: a place where two vendors meet and neither owns the join.",
        ],
      },
      {
        h: "The bolt-on stack",
        p: [
          "The default modern backend is assembled from five to ten specialists: hosting, a database, a cache, a queue, object storage, error tracking, metrics. Each one is good at its job. We call the assembly the bolt-on stack.",
          "You can tell you are running one when:",
        ],
        list: [
          "You have more API keys than engineers.",
          "Your infrastructure doc is a list of logins.",
          "During an outage you check four status pages before you check your own code.",
          "Adding a queue means a new signup, a new SDK, new keys and a new dashboard.",
        ],
      },
      {
        h: "The parts are fine. The joins cost you.",
        p: [
          "None of this is a criticism of the vendors. They are good products. The cost is in the assembly: every join is something to configure, secure, monitor and pay for separately, and nobody on your team was hired to do that.",
          "It is also where time goes during an incident. Before you can fix anything you have to find out which vendor to look at, and the evidence is spread across as many consoles as you have vendors.",
        ],
      },
      {
        h: "Fewer vendors, fewer seams",
        p: [
          "Optivian's answer is to put the six jobs in one project: compute, database, cache, queue, storage and monitoring. One dashboard, one bill, one timeline when something goes wrong.",
          "The risk people raise is the obvious one: what if the one vendor is the problem? The answer is that leaving has to stay easy. There is no proprietary runtime. Your Dockerfile and your Postgres dump work anywhere.",
        ],
      },
    ],
    related: [
      { href: "/platform/", label: "The six services in one project" },
      { href: "/platform/monitoring/", label: "One timeline for every service" },
      { href: "/compare/", label: "How Optivian compares" },
    ],
  },
  {
    slug: "billing-with-a-ceiling",
    title: "You should know November's bill in October",
    description: "Usage pricing is fair until the invoice surprises you. Here is how billing on Optivian is built to remove the surprise.",
    date: "2026-11-12",
    minutes: 3,
    blocks: [
      {
        p: [
          "Most complaints about cloud bills are not about the rate. They are about the surprise: a traffic spike, a forgotten preview environment, a new teammate who turned out to be a line item.",
          "We do not compete on being the cheapest. We compete on you knowing what the bill will be.",
        ],
      },
      {
        h: "Five things that hold",
        list: [
          "Every plan includes usage equal to its price, at rates we publish.",
          "Seats are not billed. Adding a teammate is not a billing event.",
          "You set a ceiling, and it is checked before any charge.",
          "You get a notice before every debit, with the amount.",
          "Your rates are fixed when you subscribe. A price change applies from your next renewal.",
        ],
      },
      {
        h: "What the ceiling changes",
        p: [
          "With a ceiling, the worst case is a number you chose. A bill that would go over it is not charged on its own: it becomes a conversation with you first.",
          "With pinned rates, usage you have already run up is never re-priced. If we change a price, you see the new one at your next renewal and can decide then.",
        ],
      },
    ],
    related: [
      { href: "/pricing/", label: "Plans and what each includes" },
      { href: "/compare/", label: "How other platforms bill" },
      { href: "/docs/", label: "Start with the docs" },
    ],
  },
  {
    slug: "what-deploys-on-optivian",
    title: "What deploys on Optivian: four ways in",
    description: "A Dockerfile, a Compose file, a prebuilt image or a static site. No proprietary runtime, and nothing you cannot take with you.",
    date: "2026-11-12",
    minutes: 3,
    blocks: [
      { p: ["There are four ways to put something on Optivian. All four end in the same place: a service with a live URL, TLS, logs and a list of previous releases."] },
      { h: "A Dockerfile", p: ["If it builds with docker build, it deploys. The Dockerfile is built as written, so any language or framework works."] },
      { h: "A Compose file", p: ["Bring the docker-compose.yml you run locally. Each service in the file becomes a service in your project, and declared volumes become persistent storage."] },
      { h: "A prebuilt image", p: ["Point a service at an image in a registry. Deploy a new tag to release it."] },
      { h: "A static site", p: ["A folder with an index.html deploys without a Dockerfile."] },
      {
        h: "From Git, or from the folder you are in",
        p: ["Connect a GitHub repository and every push to the branch you choose deploys. Or skip the commit and deploy the folder directly:"],
        code: "$ optivian up --wait",
      },
      {
        h: "Why there is no special runtime",
        p: ["Because the exit has to stay open. An app that runs here as a standard container runs anywhere else as one too."],
      },
    ],
    related: [
      { href: "/deploy/", label: "Deploy guides for each stack" },
      { href: "/platform/compute/", label: "Compute" },
      { href: "/docs/#cli", label: "CLI reference" },
    ],
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

/** Starter stacks: each one points at the guide that deploys it. */
export const STACKS = [
  { name: "Next.js and Postgres", kind: "Web app", blurb: "A Next.js server in a container with Postgres in the same project.", includes: ["Compute", "Database"], href: "/deploy/nextjs/" },
  { name: "Node.js API and Redis", kind: "API", blurb: "Express, Fastify or NestJS with Redis for sessions and caching.", includes: ["Compute", "Cache"], href: "/deploy/node/" },
  { name: "FastAPI or Django", kind: "API", blurb: "A Python service with a real Postgres database beside it.", includes: ["Compute", "Database"], href: "/deploy/python/" },
  { name: "Docker Compose app", kind: "Multi-service", blurb: "Web, database and cache from the Compose file you already have.", includes: ["Compute", "Database", "Cache"], href: "/deploy/docker-compose/" },
  { name: "Any Dockerfile", kind: "Anything", blurb: "Go, Rust, Ruby, PHP, Java, Elixir. Built as written.", includes: ["Compute"], href: "/deploy/dockerfile/" },
  { name: "Static site", kind: "Static", blurb: "Plain HTML or a generator's output on a URL with TLS.", includes: ["Compute"], href: "/deploy/static-site/" },
] as const;

/** Plan identity and limits (apps/api/src/modules/billing/plans.ts). Monthly prices in USD; each plan includes usage worth its price. */
export const PLANS = [
  {
    code: "hobby",
    name: "Hobby",
    tagline: "Personal projects and prototypes.",
    price: 5,
    limits: ["5 projects", "3 custom domains per project", "Up to 8 vCPU and 8 GB memory", "5 GB disk", "2 replicas per service"],
  },
  {
    code: "pro",
    name: "Pro",
    tagline: "Products with users.",
    price: 20,
    limits: ["25 projects", "10 custom domains per project", "Up to 24 vCPU and 24 GB memory", "50 GB disk", "4 replicas per service"],
  },
  {
    code: "business",
    name: "Business",
    tagline: "Teams running production.",
    price: 50,
    limits: ["Unlimited projects and domains", "CPU and memory sized to your workload", "Organization audit log and roles", "Priority email support"],
  },
] as const;

/**
 * Usage rates in USD, from the founder's price list of 15 November 2026.
 * The price list is per minute and per MB; these are the same rates per 30-day month and per GB, rounded.
 */
export const RATES: { group: string; rows: [string, string][] }[] = [
  {
    group: "Apps",
    rows: [
      ["CPU", "$19.99 per vCPU a month"],
      ["Memory", "$10.02 per GB a month"],
      ["Disk", "$0.16 per GB a month"],
      ["Outbound bandwidth", "$0.05 per GB"],
      ["Builds", "$0.006 per build minute"],
      ["Backup storage", "$0.002 per GB a month"],
    ],
  },
  {
    group: "Managed Postgres",
    rows: [
      ["Compute", "$19.99 a month while running"],
      ["Storage", "$0.0026 per GB a month"],
      ["Outbound bandwidth", "$0.10 per GB"],
    ],
  },
  {
    group: "Object storage",
    rows: [
      ["Storage", "$0.002 per GB a month"],
      ["Outbound bandwidth", "$0.05 per GB"],
      ["Operations", "$0.37 per million"],
    ],
  },
];

export const PROMISES = [
  ["Usage included", "equal to your plan price"],
  ["Seats on your team", "not billed"],
  ["Monthly ceiling", "set by you"],
  ["Notice", "before every debit"],
  ["Your rates", "fixed until renewal"],
] as const;

export const SECURITY_OUTCOMES = [
  "Your app runs isolated from every other customer's.",
  "Secrets are encrypted at rest, scoped to your app alone, and never appear in logs.",
  "TLS is enforced. Nothing is public unless you publish it.",
  "Containers run as non-root, with resource limits.",
] as const;
