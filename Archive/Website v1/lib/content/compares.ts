/**
 * Honest comparison content. Each entry includes:
 *  - what the competitor is best at (yes — actually their strengths)
 *  - what Optivian is best at
 *  - a balanced feature matrix
 *  - a "best for" framing for each side
 */

export type CompareContent = {
  slug: string;
  competitor: string;
  positioning: string;
  intro: string;
  bestFor: { optivian: string; competitor: string };
  matrix: ReadonlyArray<{
    feature: string;
    optivian: string;
    competitor: string;
  }>;
  whenToPick: ReadonlyArray<{
    side: "optivian" | "competitor";
    line: string;
  }>;
  pricingNote: string;
  faqs: ReadonlyArray<{ q: string; a: string }>;
};

export const COMPARES: ReadonlyArray<CompareContent> = [
  {
    slug: "vercel",
    competitor: "Vercel",
    positioning: "Vercel is the home of Next.js + edge functions. Optivian is the broader, more predictable PaaS for the same Next.js code plus the rest of your stack.",
    intro:
      "Vercel and Optivian both deploy modern Node.js apps from GitHub with PR previews. The differences show up around scope, billing, and how much of your infrastructure you can keep in one place.",
    bestFor: {
      optivian:
        "Teams running Next.js plus Postgres plus workers plus cron, who want predictable per-second billing and India-first invoicing.",
      competitor:
        "Pure-frontend teams shipping Next.js with edge functions and best-in-class Vercel-native integrations.",
    },
    matrix: [
      { feature: "Next.js with Server Components and ISR", optivian: "Yes", competitor: "Yes" },
      { feature: "PR preview URLs", optivian: "Yes", competitor: "Yes" },
      { feature: "Edge functions / V8 isolates", optivian: "Coming soon", competitor: "Yes" },
      { feature: "Long-running workers in same project", optivian: "Yes", competitor: "Limited" },
      { feature: "Cron jobs in same project", optivian: "Yes", competitor: "Yes" },
      { feature: "Managed Postgres in same project", optivian: "Yes (Postgres 16)", competitor: "Yes (Vercel Postgres)" },
      { feature: "Managed Redis", optivian: "Yes", competitor: "Yes (Vercel KV)" },
      { feature: "Object storage", optivian: "On roadmap", competitor: "Yes (Vercel Blob)" },
      { feature: "Pricing model", optivian: "Per-second metering", competitor: "Function invocations + bandwidth + add-ons" },
      { feature: "INR billing with GST", optivian: "Yes", competitor: "No (USD only)" },
      { feature: "UPI Autopay", optivian: "Yes", competitor: "No" },
      { feature: "Audit log", optivian: "Included on Pro and above", competitor: "Enterprise only" },
      { feature: "Encrypted env vars at rest", optivian: "AES-256-GCM, per-org subkey", competitor: "Encrypted (managed)" },
      { feature: "BYO Dockerfile", optivian: "Yes", competitor: "No (Node-only runtime)" },
    ],
    whenToPick: [
      { side: "competitor", line: "Your stack is 100% Next.js + edge, the team is non-Indian, and you&rsquo;re happy on USD billing." },
      { side: "competitor", line: "You depend on Vercel-specific products like Web Analytics or v0 deeply." },
      { side: "optivian", line: "You want Next.js in one project alongside a Postgres database, a worker, and a daily cron, all on the same bill." },
      { side: "optivian", line: "You bill in INR and need GST-compliant invoices with UPI Autopay." },
      { side: "optivian", line: "You want to run some services from a Dockerfile rather than be locked to a Node-only runtime." },
    ],
    pricingNote:
      "Vercel charges by function invocations, bandwidth, and per-team-member; Optivian charges per-second compute on bare-metal pricing. For long-running services, Optivian is typically cheaper at any non-trivial traffic level.",
    faqs: [
      {
        q: "Can I have parity with Vercel for Next.js features?",
        a: "Yes for App Router, Server Components, Server Actions, route handlers, ISR, middleware. No (yet) for true edge runtime — those run as a regional Web Service on Optivian today.",
      },
      {
        q: "What about Vercel Marketplace integrations?",
        a: "Most marketplace add-ons (Sanity, Stripe, Resend, etc.) are SDKs that work anywhere — point env vars at the same upstream service from Optivian and you&rsquo;re fine.",
      },
    ],
  },
  {
    slug: "render",
    competitor: "Render",
    positioning: "Render and Optivian are close peers. The decision is mostly about billing currency, support hours, and a few specific features.",
    intro:
      "Both Render and Optivian are full-stack PaaS for modern apps — web services, static sites, workers, cron, managed databases. We&rsquo;ll be honest: if you&rsquo;re a USD-billed team in the US time zone, Render&rsquo;s a fine choice. The reasons to pick Optivian are specific.",
    bestFor: {
      optivian:
        "Teams that bill in INR (or want IST-overlapping support), and need audit-log-first defaults out of the box.",
      competitor:
        "USD-billed teams in US/EU time zones who are happy with Render&rsquo;s feature surface.",
    },
    matrix: [
      { feature: "Web services / static sites / workers / cron", optivian: "Yes", competitor: "Yes" },
      { feature: "Managed Postgres", optivian: "Postgres 16", competitor: "Postgres 15 / 16" },
      { feature: "Managed Redis", optivian: "Yes", competitor: "Yes" },
      { feature: "PR previews", optivian: "Yes", competitor: "Yes" },
      { feature: "Custom domains with auto-TLS", optivian: "Yes", competitor: "Yes" },
      { feature: "Audit log on every mutation", optivian: "Included on Pro and above", competitor: "Enterprise tier" },
      { feature: "Per-second metering", optivian: "Yes", competitor: "Per-minute" },
      { feature: "INR billing", optivian: "Yes", competitor: "No" },
      { feature: "GST invoices for India", optivian: "Yes", competitor: "No" },
      { feature: "UPI Autopay", optivian: "Yes", competitor: "No" },
      { feature: "Disk attached storage", optivian: "Object storage on roadmap", competitor: "Yes (Render Disk)" },
      { feature: "Region presence", optivian: "EU + India today, expanding", competitor: "Multi-region across NA, EU, APAC" },
    ],
    whenToPick: [
      { side: "competitor", line: "You need persistent disk storage attached to a service today (Render Disk)." },
      { side: "competitor", line: "Your team and your end-users sit firmly in North America and you&rsquo;re happy on USD billing." },
      { side: "optivian", line: "Your business is registered in India and you want GST invoices in INR." },
      { side: "optivian", line: "You need an audit log included on the production tier rather than as an Enterprise upgrade." },
      { side: "optivian", line: "Your support requests need answers during IST, not after EST has gone home." },
    ],
    pricingNote:
      "Render and Optivian sit in similar pricing ranges; the deciding factor is usually currency. INR-paying customers save the FX surcharge plus get GST treatment.",
    faqs: [
      {
        q: "Can I migrate from render.yaml?",
        a: "Yes. The structure of optivian.yaml maps closely. We have a converter — email us your render.yaml and we&rsquo;ll send back the equivalent.",
      },
      {
        q: "Disk service alternative?",
        a: "Most Render Disk users move to an S3-compatible bucket; we recommend Cloudflare R2 in the interim until our first-party Object Storage ships.",
      },
    ],
  },
  {
    slug: "railway",
    competitor: "Railway",
    positioning: "Railway is the prototyping favourite. Optivian is the production-grade option once you outgrow the project canvas.",
    intro:
      "Railway has the best onboarding UX in the space — drop a template, click deploy, watch it run. Where teams move on is when production becomes a serious concern: predictable billing, audit-grade defaults, and India-specific invoicing.",
    bestFor: {
      optivian:
        "Teams that have outgrown rapid-prototyping and want production-shape defaults and predictable bills.",
      competitor:
        "Solo developers, hobbyists, and early prototypes that benefit from the templates marketplace and the canvas UX.",
    },
    matrix: [
      { feature: "Push-to-deploy from GitHub", optivian: "Yes", competitor: "Yes" },
      { feature: "Project / service canvas UI", optivian: "List + optivian.yaml", competitor: "Visual canvas" },
      { feature: "Templates marketplace", optivian: "On roadmap", competitor: "Yes (large catalogue)" },
      { feature: "Managed Postgres / Redis", optivian: "Yes", competitor: "Yes (plugins)" },
      { feature: "Cron jobs as first-class services", optivian: "Yes", competitor: "Yes" },
      { feature: "Audit log included", optivian: "Pro and above", competitor: "Limited" },
      { feature: "Per-second metering with caps", optivian: "Yes", competitor: "Yes" },
      { feature: "INR / GST billing", optivian: "Yes", competitor: "No" },
      { feature: "Region presence", optivian: "EU + India, expanding", competitor: "Multiple US, EU, APAC regions" },
    ],
    whenToPick: [
      { side: "competitor", line: "You want to deploy a one-click template (Stripe demo, Discord bot, etc.) without writing config." },
      { side: "competitor", line: "You&rsquo;re building a hobby project and the templates catalogue + canvas UX matter." },
      { side: "optivian", line: "You&rsquo;ve hit the production lifecycle — audit, predictable billing, GST — and want the same easy deploys without buying a separate compliance plan." },
      { side: "optivian", line: "Your team works in IST and your billing entity is Indian." },
    ],
    pricingNote:
      "Both platforms meter compute. Optivian is currently more conservative on free-tier resources (one of each service), with Pro starting at predictable per-user pricing on top of metering.",
    faqs: [
      {
        q: "Can you import a Railway project?",
        a: "Manually today — you describe the services in optivian.yaml and we deploy. We don&rsquo;t parse Railway&rsquo;s canvas format directly; that may change.",
      },
      {
        q: "Do you have templates?",
        a: "A small starter set, growing. Until our marketplace launches, the README of any GitHub repo can be a one-click deploy with the right buttons.",
      },
    ],
  },
  {
    slug: "heroku",
    competitor: "Heroku",
    positioning: "Heroku invented the modern PaaS. Optivian carries the same mental model into the present, on bare-metal pricing.",
    intro:
      "If you grew up with Procfiles, dynos, and heroku run rake db:migrate, Optivian will feel familiar. The mental model is preserved; the underlying economics and the tax treatment are different.",
    bestFor: {
      optivian:
        "Teams that liked the Heroku UX but want to pay bare-metal prices, with INR billing and modern Postgres defaults.",
      competitor:
        "Teams already deeply embedded in the Heroku add-on ecosystem and not motivated to leave by cost or pace of platform development.",
    },
    matrix: [
      { feature: "Procfile-style services (web / worker / release)", optivian: "Yes", competitor: "Yes" },
      { feature: "Push-to-deploy from GitHub", optivian: "Yes", competitor: "Yes" },
      { feature: "Per-second metering", optivian: "Yes", competitor: "Per-second metering" },
      { feature: "Managed Postgres", optivian: "Postgres 16", competitor: "Postgres 13–17" },
      { feature: "Managed Redis", optivian: "Yes", competitor: "Heroku Data for Redis" },
      { feature: "Cron-style scheduler", optivian: "First-class type: cron service", competitor: "Heroku Scheduler add-on" },
      { feature: "Add-ons marketplace", optivian: "No (small first-party set)", competitor: "Yes (large catalogue)" },
      { feature: "Pricing baseline", optivian: "Bare-metal (typically lower)", competitor: "Cloud markup" },
      { feature: "INR billing", optivian: "Yes", competitor: "No" },
      { feature: "GST invoices", optivian: "Yes", competitor: "No" },
    ],
    whenToPick: [
      { side: "competitor", line: "Your business depends on a stack of Heroku add-ons that have no equivalent and you don&rsquo;t want to swap them all at once." },
      { side: "competitor", line: "You&rsquo;re on a long-term Salesforce contract that bundles Heroku." },
      { side: "optivian", line: "Your bills have crept up; you want similar UX at bare-metal prices." },
      { side: "optivian", line: "You&rsquo;re Indian-incorporated and want GST invoices in INR." },
      { side: "optivian", line: "You want a platform on a faster development pace." },
    ],
    pricingNote:
      "Optivian&rsquo;s Pro plan plus per-second metering typically lands well below an equivalent Heroku Standard configuration once you add data add-ons.",
    faqs: [
      {
        q: "Will my Procfile port over?",
        a: "Yes, almost always one-to-one. We have a Procfile → optivian.yaml converter; share yours and we&rsquo;ll send the equivalent.",
      },
      {
        q: "What about Heroku Connect / Salesforce integration?",
        a: "We don&rsquo;t replicate Salesforce-specific tooling. If that&rsquo;s your reason for being on Heroku, stay on Heroku.",
      },
    ],
  },
  {
    slug: "aws",
    competitor: "AWS",
    positioning: "AWS gives you everything. That&rsquo;s the problem. Optivian gives you the well-trodden 80% in one place.",
    intro:
      "AWS is the right answer for very large or very weird workloads. For small to mid-size teams running a handful of web services, a database, and some workers, the AWS cost — measured in IAM, VPC, security-group, and CloudWatch hours — usually exceeds the AWS bill.",
    bestFor: {
      optivian:
        "Teams who want a working production environment without learning Kubernetes, IAM, or CloudFormation.",
      competitor:
        "Teams with very specific scale, region, or service requirements that only AWS satisfies.",
    },
    matrix: [
      { feature: "Push-to-deploy", optivian: "Yes (built-in)", competitor: "App Runner / Amplify / pipelines you wire up" },
      { feature: "Managed Postgres", optivian: "Yes (Postgres 16)", competitor: "RDS Postgres" },
      { feature: "Managed Redis", optivian: "Yes", competitor: "ElastiCache" },
      { feature: "Encrypted env vars", optivian: "Built-in", competitor: "Secrets Manager / SSM (separate setup)" },
      { feature: "Audit log", optivian: "Built-in (Pro+)", competitor: "CloudTrail (separate setup)" },
      { feature: "Cron", optivian: "First-class service", competitor: "EventBridge / cloud-cron-on-EC2" },
      { feature: "Custom domain TLS", optivian: "Auto", competitor: "ACM + ALB / CloudFront wiring" },
      { feature: "Setup complexity", optivian: "Minutes", competitor: "Hours to weeks" },
      { feature: "Pricing line items", optivian: "1–3", competitor: "Many" },
      { feature: "Predictable bill", optivian: "Yes", competitor: "Possible — with discipline" },
    ],
    whenToPick: [
      { side: "competitor", line: "You need a service AWS provides that we don&rsquo;t (specific compliance regions, GovCloud, very specific instance types, etc.)." },
      { side: "competitor", line: "You&rsquo;ve already built a deep AWS-native architecture and migration cost outweighs ongoing simplicity." },
      { side: "optivian", line: "You&rsquo;re not at the scale where AWS&rsquo;s flexibility pays for its complexity." },
      { side: "optivian", line: "You&rsquo;re a small team and would rather not maintain Terraform for &lsquo;deploy a Node app&rsquo;." },
    ],
    pricingNote:
      "AWS pricing is the most variable in the industry. For small/mid-size teams, Optivian is generally cheaper once you include the human-time cost of maintaining the AWS side.",
    faqs: [
      {
        q: "Can I use S3?",
        a: "Yes — point env vars at it. We don&rsquo;t lock you out of any AWS service; many customers run Optivian web services that talk to S3 buckets.",
      },
      {
        q: "Lambda?",
        a: "Serverless functions are on our roadmap. In the meantime most workloads can run as a Web Service or Worker.",
      },
    ],
  },
];
