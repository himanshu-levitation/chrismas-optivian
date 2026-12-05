/**
 * Deploy guides. Every command here is a real CLI command (apps/cli README in
 * the platform repo). Dockerfiles are ordinary, runnable examples.
 */
export type Guide = {
  slug: string;
  name: string;
  /** Short label for cards and menus. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  h1: [string, string];
  lede: string;
  needs: string[];
  steps: { title: string; body: string; code?: string; lang?: string }[];
  next: { title: string; body: string; href: string }[];
  faqs: { q: string; a: string }[];
};

const CLI_STEPS = [
  {
    title: "Install the CLI and sign in",
    body: "Signing in opens your browser with a one-time code. Approve it and the terminal is signed in.",
    code: "$ npm install -g @optivian/cli\n$ optivian login",
  },
  {
    title: "Deploy the folder",
    body: "Run this from the project folder. The CLI uploads it, the platform builds the Dockerfile, and --wait holds until the deployment is live or has failed with the reason.",
    code: "$ optivian up --wait",
  },
];

const GITHUB_STEP = {
  title: "Or connect the repo",
  body: "In the dashboard, create a project from a GitHub repository and pick the branch. Every push to that branch builds and deploys.",
};

const NEXT_DOMAIN = { title: "Add your domain", body: "Point a domain at the service and its certificate is issued and renewed for you.", href: "/docs/#domains" };
const NEXT_DB = { title: "Add a database", body: "Put Postgres in the same project as the app.", href: "/platform/database/" };
const NEXT_LOGS = { title: "Watch it run", body: "Logs, metrics and alerts with nothing to install.", href: "/platform/monitoring/" };

export const GUIDES: Guide[] = [
  {
    slug: "nextjs",
    name: "Next.js",
    short: "Next.js",
    metaTitle: "Deploy a Next.js app with a Dockerfile",
    metaDescription:
      "Deploy a Next.js app to Optivian in three commands. A standalone-output Dockerfile, a live URL with TLS, and Postgres in the same project.",
    h1: ["Deploy a", "Next.js app."],
    lede: "Next.js runs on Optivian as a normal Node server in a container. You bring a Dockerfile; you get a live URL with TLS.",
    needs: ["A Next.js app", "Node 20 or later on your machine", "An Optivian account"],
    steps: [
      {
        title: "Turn on standalone output",
        body: "This makes Next.js produce a self-contained server, which keeps the image small.",
        code: "// next.config.js\nmodule.exports = { output: 'standalone' };",
        lang: "js",
      },
      {
        title: "Add a Dockerfile",
        body: "Put this at the top of the repo. It builds the app, then copies only what the server needs.",
        code:
          "FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-alpine\nWORKDIR /app\nENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0\nCOPY --from=build /app/.next/standalone ./\nCOPY --from=build /app/.next/static ./.next/static\nCOPY --from=build /app/public ./public\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]",
        lang: "dockerfile",
      },
      ...CLI_STEPS,
      GITHUB_STEP,
    ],
    next: [NEXT_DB, NEXT_DOMAIN, NEXT_LOGS],
    faqs: [
      { q: "Do server components, API routes and middleware work?", a: "Yes. The app runs as a regular Next.js Node server in a container, so everything that works with next start works here." },
      { q: "Where do environment variables go?", a: "Set them on the project with optivian env set or in the dashboard. They are encrypted at rest. Use --scope build for values the build needs." },
      { q: "Can I deploy a static export instead?", a: "Yes. A fully static export can be deployed as a static site. See the static site guide." },
    ],
  },
  {
    slug: "node",
    name: "Node.js",
    short: "Node.js",
    metaTitle: "Deploy a Node.js API (Express, Fastify, NestJS)",
    metaDescription:
      "Deploy an Express, Fastify or NestJS service to Optivian with a short Dockerfile. Live URL with TLS, logs, and Redis or Postgres in the same project.",
    h1: ["Deploy a", "Node.js service."],
    lede: "Express, Fastify, NestJS or a plain http server: if it starts with node and listens on a port, it deploys.",
    needs: ["A Node.js app that listens on a port", "An Optivian account"],
    steps: [
      {
        title: "Add a Dockerfile",
        body: "Listen on the port in the PORT variable and on all interfaces, not only localhost.",
        code:
          "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nENV NODE_ENV=production PORT=3000\nEXPOSE 3000\nUSER node\nCMD [\"node\", \"server.js\"]",
        lang: "dockerfile",
      },
      ...CLI_STEPS,
      GITHUB_STEP,
    ],
    next: [
      { title: "Add Redis", body: "Sessions, caching and rate limits without another vendor.", href: "/platform/cache/" },
      NEXT_DB,
      NEXT_DOMAIN,
    ],
    faqs: [
      { q: "Which port should my app listen on?", a: "Any port, as long as the Dockerfile exposes it. You can also set it explicitly with optivian up --port 8080." },
      { q: "Does TypeScript need anything special?", a: "No. Compile in the Dockerfile with your usual build script and start the compiled output." },
    ],
  },
  {
    slug: "python",
    name: "Python",
    short: "Python (FastAPI, Django)",
    metaTitle: "Deploy a Python app (FastAPI, Django, Flask)",
    metaDescription:
      "Deploy FastAPI, Django or Flask to Optivian with a Dockerfile. Live URL with TLS, real Postgres in the same project, logs from the first request.",
    h1: ["Deploy a", "Python app."],
    lede: "FastAPI, Django and Flask all deploy the same way: a Dockerfile that starts your server on a port.",
    needs: ["A Python web app with a requirements.txt", "An Optivian account"],
    steps: [
      {
        title: "Add a Dockerfile",
        body: "This one serves a FastAPI app with uvicorn. For Django or Flask, swap the last line for the gunicorn command below.",
        code:
          "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nENV PORT=8000\nEXPOSE 8000\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
        lang: "dockerfile",
      },
      {
        title: "Django or Flask",
        body: "Replace the CMD line. Use your own project module in place of myproject.",
        code: "CMD [\"gunicorn\", \"myproject.wsgi:application\", \"--bind\", \"0.0.0.0:8000\"]",
        lang: "dockerfile",
      },
      ...CLI_STEPS,
      GITHUB_STEP,
    ],
    next: [NEXT_DB, NEXT_DOMAIN, NEXT_LOGS],
    faqs: [
      { q: "How do I run migrations?", a: "Run them as part of the container start command, before the server starts, so each release migrates the database it is about to use." },
      { q: "Can I use Poetry or uv instead of requirements.txt?", a: "Yes. The Dockerfile is yours: install dependencies however your project does." },
    ],
  },
  {
    slug: "dockerfile",
    name: "Dockerfile",
    short: "Any Dockerfile",
    metaTitle: "Deploy any Dockerfile to a live URL",
    metaDescription:
      "If it builds with docker build, it deploys on Optivian. Go, Rust, Ruby, PHP, Java, Elixir: bring a Dockerfile and get a live URL with TLS.",
    h1: ["Deploy any", "Dockerfile."],
    lede: "Go, Rust, Ruby, PHP, Java, Elixir. Optivian builds your Dockerfile exactly as written and runs the result.",
    needs: ["A Dockerfile at the top of the folder", "An Optivian account"],
    steps: [
      {
        title: "Check the Dockerfile",
        body: "It should start a process that listens on a port, on all interfaces. This is a small Go example.",
        code:
          "FROM golang:1.23 AS build\nWORKDIR /src\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /app ./cmd/server\n\nFROM gcr.io/distroless/static\nCOPY --from=build /app /app\nEXPOSE 8080\nCMD [\"/app\"]",
        lang: "dockerfile",
      },
      ...CLI_STEPS,
      {
        title: "Name the project or the port",
        body: "Without flags, the project takes the folder's name. Flags let you choose.",
        code: "$ optivian up -p my-api --port 8080 -m \"first deploy\"",
      },
      GITHUB_STEP,
    ],
    next: [NEXT_DB, NEXT_DOMAIN, NEXT_LOGS],
    faqs: [
      { q: "Is my Dockerfile changed in any way?", a: "No. It is built as written. There is no proprietary runtime wrapped around it." },
      { q: "Is there a size limit for a folder deploy?", a: "A folder deployed with optivian up can be up to 50 MB compressed. Connect a Git repository for anything larger." },
      { q: "Are my .env files uploaded?", a: "No. .env files and private keys are never uploaded, even when they are tracked. Set values with optivian env set." },
    ],
  },
  {
    slug: "docker-compose",
    name: "Docker Compose",
    short: "Docker Compose",
    metaTitle: "Deploy a Docker Compose app",
    metaDescription:
      "Bring a docker-compose.yml to Optivian. Each service in the file becomes a service in your project, with its own logs, on one bill.",
    h1: ["Deploy a", "Compose app."],
    lede: "Bring the docker-compose.yml you already run locally. Each service in the file becomes a service in your project.",
    needs: ["A docker-compose.yml in a GitHub repository", "An Optivian account"],
    steps: [
      {
        title: "Start from your Compose file",
        body: "A typical web app, database and cache. Services reach each other by name, as they do on your machine.",
        code:
          "services:\n  web:\n    build: .\n    ports: [\"3000:3000\"]\n    depends_on: [db, cache]\n  db:\n    image: postgres:16\n    volumes: [\"pgdata:/var/lib/postgresql/data\"]\n  cache:\n    image: redis:7\nvolumes:\n  pgdata:",
        lang: "yaml",
      },
      {
        title: "Create the project from the repo",
        body: "In the dashboard, create a project from the GitHub repository that holds the Compose file. Each service is created for you, and volumes are provisioned.",
      },
      {
        title: "Set your secrets",
        body: "Keep passwords out of the file. Set them on the project and reference them as environment variables.",
        code: "$ optivian env set my-app POSTGRES_PASSWORD=...",
      },
      {
        title: "Redeploy from the terminal",
        body: "With several services in a project, name the one you mean.",
        code: "$ optivian deploy my-app web --wait",
      },
    ],
    next: [
      { title: "Read each service's logs", body: "Logs are kept per service inside the project.", href: "/platform/monitoring/" },
      NEXT_DOMAIN,
      { title: "See what a project can hold", body: "Compute, databases, cache and storage in one place.", href: "/platform/" },
    ],
    faqs: [
      { q: "Do I need to rewrite my Compose file?", a: "No. Bring the file you have. Each service in it becomes a service in the project." },
      { q: "Is my database data kept between deploys?", a: "Yes. Volumes declared in the file are provisioned as persistent storage." },
    ],
  },
  {
    slug: "static-site",
    name: "Static site",
    short: "Static site",
    metaTitle: "Deploy a static site with TLS and your own domain",
    metaDescription:
      "Deploy plain HTML, a docs site or a static export to Optivian from the terminal. Live URL with TLS in one command, custom domain when you are ready.",
    h1: ["Deploy a", "static site."],
    lede: "Plain HTML, a docs site, or the build output of any static generator. One command puts it on a URL with TLS.",
    needs: ["A folder with an index.html", "An Optivian account"],
    steps: [
      {
        title: "Install the CLI and sign in",
        body: "Signing in opens your browser with a one-time code.",
        code: "$ npm install -g @optivian/cli\n$ optivian login",
      },
      {
        title: "Deploy the folder",
        body: "Point the command at the folder that contains index.html. The --static flag skips detection.",
        code: "$ optivian up ./site --static --wait",
      },
      GITHUB_STEP,
    ],
    next: [NEXT_DOMAIN, { title: "Need a server later?", body: "Add a Dockerfile and the same project runs it.", href: "/deploy/dockerfile/" }, { title: "Pricing", body: "Published rates and no per-seat charges.", href: "/pricing/" }],
    faqs: [
      { q: "Do I need a Dockerfile for a static site?", a: "No. A folder with an index.html deploys as a static site." },
      { q: "Can I deploy the output of a static site generator?", a: "Yes. Build it locally or in CI, then deploy the output folder." },
    ],
  },
  {
    slug: "claude-code",
    name: "Claude Code",
    short: "From an AI agent",
    metaTitle: "Deploy from Claude Code and other AI agents",
    metaDescription:
      "Let an AI coding agent deploy for you. Optivian has a Claude Code plugin and a hosted MCP server, with scoped access that cannot delete or read secrets by default.",
    h1: ["Deploy from", "your AI agent."],
    lede: "Ask your coding agent to ship the repo. It creates the project, deploys, reads the build log when something fails, fixes it and tries again.",
    needs: ["Claude Code, or any client that supports remote MCP servers", "An Optivian account"],
    steps: [
      {
        title: "Claude Code: install the plugin",
        body: "Run these two commands inside Claude Code.",
        code: "/plugin marketplace add https://api.optivian.cloud/claude-code/marketplace.json\n/plugin install optivian@optivian",
      },
      {
        title: "Other clients: add the MCP server",
        body: "Add this URL as a remote MCP server or custom connector. You sign in and approve access in the browser.",
        code: "https://api.optivian.cloud/mcp",
      },
      {
        title: "Or add it to Claude Code by hand",
        body: "The same server, added from the terminal.",
        code: "$ claude mcp add --transport http optivian https://api.optivian.cloud/mcp",
      },
      {
        title: "Ask for a deploy",
        body: "Say what you want in plain words, such as: deploy this repo to Optivian and fix it until it is live.",
      },
    ],
    next: [
      { title: "What the agent can do", body: "The CLI reference covers the same commands.", href: "/docs/#cli" },
      { title: "How access is scoped", body: "Secrets, isolation and access, stated plainly.", href: "/security/" },
      { title: "What it deploys onto", body: "Six services in one project.", href: "/platform/" },
    ],
    faqs: [
      { q: "What is the agent allowed to do?", a: "By default it gets agent access: it can create projects, set environment variables, deploy and read logs. It cannot delete things, read secret values or touch databases." },
      { q: "Does it work in CI too?", a: "Yes. The CLI is pipe-friendly with meaningful exit codes. Set OPTIVIAN_API_URL and OPTIVIAN_API_KEY and skip the login step." },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
