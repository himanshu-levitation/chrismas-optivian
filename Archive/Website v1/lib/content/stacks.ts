/**
 * Real, deploy-tested content for each MVP stack page.
 * The shape is consistent so the template can render any of them.
 */

export type StackContent = {
  slug: string;
  name: string;
  fullName: string;
  intro: string;
  buildCommand: string;
  startCommand: string;
  packageFile: string;
  benefits: ReadonlyArray<{ title: string; body: string }>;
  steps: ReadonlyArray<{ title: string; body: string }>;
  codeBlock: { lang: string; title: string; code: string };
  faqs: ReadonlyArray<{ q: string; a: string }>;
  migrateHint?: { from: string; href: string; line: string };
};

export const STACKS: ReadonlyArray<StackContent> = [
  {
    slug: "nextjs",
    name: "Next.js",
    fullName: "Next.js",
    intro:
      "Deploy a Next.js app to Optivian in three steps. Server components, API routes, image optimisation, and ISR all work — including App Router and Server Actions. Custom domain with TLS, encrypted env vars, and PR previews come for free.",
    buildCommand: "next build",
    startCommand: "next start",
    packageFile: "package.json",
    benefits: [
      {
        title: "Full Next.js, not a static export",
        body: "Run with App Router, RSC, Server Actions, and ISR. Use Node primitives like fs and crypto without restrictions.",
      },
      {
        title: "PR previews",
        body: "Every pull request gets a unique URL. Reviewers see the diff live before merge.",
      },
      {
        title: "Image optimisation",
        body: "next/image works out of the box. We host the optimisation endpoint inside your container so traffic stays in-region.",
      },
    ],
    steps: [
      { title: "Connect your repo", body: "Authorise GitHub once at the org level, then pick the repo and branch you want to deploy." },
      { title: "Set environment variables", body: "Add DATABASE_URL and any auth secrets in the dashboard. They&rsquo;re encrypted at rest." },
      { title: "Push to your default branch", body: "Optivian builds, runs the health check, and routes traffic. Done." },
    ],
    codeBlock: {
      lang: "bash",
      title: "Deploy a Next.js app",
      code: `# 1. Install the CLI
$ brew install optivian/tap/optivian
$ optivian login

# 2. Create the project from your repo root
$ optivian init --name my-next-app

# 3. Set production env vars
$ optivian env set DATABASE_URL=postgres://...

# 4. Push to GitHub — Optivian takes it from there
$ git push origin main`,
    },
    faqs: [
      {
        q: "Do you support App Router and Server Components?",
        a: "Yes. We run Next.js as a full Node server. App Router, Server Components, Server Actions, route handlers, middleware, and ISR all work the way the framework documents.",
      },
      {
        q: "What about static export?",
        a: "If your project uses output: export, deploy it as a Static Site instead — same repo, change the project type. You get cheaper hosting and edge caching.",
      },
      {
        q: "Does next/image work?",
        a: "Yes. The optimisation endpoint runs in your container by default; for large image catalogues we recommend a CDN in front of it (rolling out as part of our networking roadmap).",
      },
      {
        q: "How do I configure the Node version?",
        a: "Add an .nvmrc or set engines.node in package.json. We pick the closest available LTS at build time.",
      },
    ],
    migrateHint: {
      from: "Vercel",
      href: "/solutions/migrate-from-vercel/",
      line: "Coming from Vercel? See the migration guide.",
    },
  },
  {
    slug: "django",
    name: "Django",
    fullName: "Django",
    intro:
      "Deploy a Django application to Optivian with managed Postgres, encrypted env vars, and gunicorn or uvicorn out of the box. The classic 12-factor model with one less hosting decision.",
    buildCommand: "pip install -r requirements.txt && python manage.py collectstatic --noinput",
    startCommand: "gunicorn project.wsgi --workers 4",
    packageFile: "requirements.txt",
    benefits: [
      {
        title: "Managed Postgres included",
        body: "Provision Postgres alongside your service. DATABASE_URL is injected automatically; django-environ or dj-database-url picks it up.",
      },
      {
        title: "Background workers + cron",
        body: "Run Celery / RQ workers and scheduled tasks from the same repo, same Dockerfile, same env. No separate infra.",
      },
      {
        title: "Static files via collectstatic",
        body: "Run collectstatic at build; we serve from inside the container or hand off to a CDN if configured.",
      },
    ],
    steps: [
      { title: "Connect your repo", body: "Add the GitHub repo and pick the branch." },
      { title: "Set DATABASE_URL", body: "Provision Postgres from the dashboard or set your own URL." },
      { title: "Configure gunicorn / uvicorn", body: "Set the start command to gunicorn project.wsgi --workers 4 (or an ASGI server for async views)." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "optivian.yaml — Django + worker + cron",
      code: `services:
  web:
    type: web
    build: pip install -r requirements.txt
    start: gunicorn project.wsgi --workers 4
    healthcheck:
      path: /healthz
  worker:
    type: worker
    build: pip install -r requirements.txt
    start: celery -A project worker --loglevel info
  send-newsletter:
    type: cron
    build: pip install -r requirements.txt
    start: python manage.py send_newsletter
    schedule: "0 8 * * MON"`,
    },
    faqs: [
      {
        q: "Which Python versions?",
        a: "3.10 through 3.13, picked from runtime.txt or .python-version. Default is 3.12.",
      },
      {
        q: "Can I run Daphne / Uvicorn for async views?",
        a: "Yes. Set the start command to your ASGI server. Works with Channels for WebSockets too.",
      },
      {
        q: "How do migrations run?",
        a: "Add a release command to optivian.yaml; it runs once per deploy before traffic is shifted. Failed migrations roll back the deploy.",
      },
    ],
    migrateHint: {
      from: "Heroku",
      href: "/solutions/migrate-from-heroku/",
      line: "Coming from Heroku? Most Procfiles port over with one config change.",
    },
  },
  {
    slug: "rails",
    name: "Rails",
    fullName: "Ruby on Rails",
    intro:
      "Deploy Ruby on Rails 7 / 8 with managed Postgres and Redis, asset precompilation, and Sidekiq workers. Same 12-factor mental model you know — minus the Heroku invoice.",
    buildCommand: "bundle install && bundle exec rake assets:precompile",
    startCommand: "bundle exec puma -C config/puma.rb",
    packageFile: "Gemfile",
    benefits: [
      {
        title: "Postgres + Redis in one project",
        body: "Cable, ActiveJob backends, fragment cache, and your primary database all alongside your web service.",
      },
      {
        title: "Sidekiq workers",
        body: "Run Sidekiq from the same repo as a worker process; it picks up REDIS_URL automatically.",
      },
      {
        title: "Asset precompile at build",
        body: "Sprockets / propshaft / esbuild all work. Precompile happens once per build and is reused.",
      },
    ],
    steps: [
      { title: "Connect your repo", body: "Pick the repo and the branch you treat as production." },
      { title: "Set RAILS_MASTER_KEY", body: "Paste your master.key into the encrypted env-var section. We never log it." },
      { title: "Provision Postgres + Redis", body: "Two clicks. DATABASE_URL and REDIS_URL are injected automatically." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "optivian.yaml — Rails + Sidekiq",
      code: `services:
  web:
    type: web
    build: bundle install && bundle exec rake assets:precompile
    start: bundle exec puma -C config/puma.rb
    release: bundle exec rake db:migrate
    healthcheck:
      path: /up
  sidekiq:
    type: worker
    build: bundle install
    start: bundle exec sidekiq`,
    },
    faqs: [
      {
        q: "Which Ruby versions?",
        a: "Ruby 3.1 through 3.4, picked from .ruby-version or Gemfile. Default is the latest stable.",
      },
      {
        q: "Does ActionCable work?",
        a: "Yes. Run a separate Cable service or share with Puma; we have a recipe for both.",
      },
      {
        q: "What about Solid Queue?",
        a: "Solid Queue / Solid Cable / Solid Cache (Rails 8) work directly against managed Postgres — no Redis needed for them.",
      },
    ],
    migrateHint: {
      from: "Heroku",
      href: "/solutions/migrate-from-heroku/",
      line: "Coming from Heroku? Bring your Procfile — we&rsquo;ll port it.",
    },
  },
  {
    slug: "nodejs",
    name: "Node.js",
    fullName: "Node.js",
    intro:
      "Deploy any Node.js app — Express, Fastify, Hono, NestJS, raw http — with auto-detected runtime, npm/pnpm/yarn lockfiles honoured, and zero-config TLS on a custom domain.",
    buildCommand: "pnpm install --frozen-lockfile && pnpm build",
    startCommand: "node dist/server.js",
    packageFile: "package.json",
    benefits: [
      {
        title: "Any framework",
        body: "Express, Fastify, Hono, NestJS, Koa, raw http — anything that listens on PORT.",
      },
      {
        title: "Lockfile-first install",
        body: "We honour pnpm-lock.yaml, package-lock.json, or yarn.lock. Reproducible installs, no surprise upgrades.",
      },
      {
        title: "Workspaces + monorepos",
        body: "Turborepo / Nx / pnpm workspaces all work. Set the workspace root in optivian.yaml and we build only the affected package.",
      },
    ],
    steps: [
      { title: "Connect your repo", body: "Pick repo and branch." },
      { title: "Verify build/start commands", body: "We auto-detect from package.json scripts; tweak if needed." },
      { title: "Push to deploy", body: "First deploy completes in 30–90 seconds depending on your dependency tree." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "optivian.yaml — Node monorepo",
      code: `services:
  api:
    type: web
    workspace: apps/api
    build: pnpm install --frozen-lockfile && pnpm --filter api build
    start: node apps/api/dist/server.js
  worker:
    type: worker
    workspace: apps/worker
    build: pnpm install --frozen-lockfile && pnpm --filter worker build
    start: node apps/worker/dist/index.js`,
    },
    faqs: [
      {
        q: "Which Node versions?",
        a: "Node 20 through 24, picked from .nvmrc or engines.node in package.json. Default is the latest LTS at build time.",
      },
      {
        q: "Do you support Bun or Deno?",
        a: "Bun ships when you pin it via a Dockerfile FROM oven/bun base. Native Bun runtime support is on the roadmap. Deno via Dockerfile.",
      },
      {
        q: "How do I run TypeScript directly?",
        a: "tsx, ts-node, or a pre-build with tsc all work. We recommend pre-building for production.",
      },
    ],
  },
  {
    slug: "python",
    name: "Python",
    fullName: "Python",
    intro:
      "Generic Python deploy — Flask, FastAPI, Django, plain ASGI / WSGI, or anything you can run with uvicorn or gunicorn. Pip, poetry, or uv lockfiles honoured.",
    buildCommand: "pip install -r requirements.txt",
    startCommand: "uvicorn app:app --host 0.0.0.0 --port $PORT",
    packageFile: "requirements.txt",
    benefits: [
      {
        title: "Pip / Poetry / uv",
        body: "Auto-detected by lockfile. Reproducible installs across deploys.",
      },
      {
        title: "ASGI + WSGI",
        body: "Run uvicorn for async, gunicorn for sync, or both behind a reverse proxy in the same project.",
      },
      {
        title: "Workers and cron",
        body: "Celery, RQ, Dramatiq workers and scheduled tasks share the project, same env vars.",
      },
    ],
    steps: [
      { title: "Add a requirements.txt or pyproject.toml", body: "We auto-detect; pin Python version with .python-version or runtime.txt." },
      { title: "Set the start command", body: "uvicorn for async or gunicorn for sync, default workers = 2 × cores + 1." },
      { title: "Push to deploy", body: "Cold start is typically 5–10 seconds for a small app." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "optivian.yaml — FastAPI + worker",
      code: `services:
  api:
    type: web
    build: pip install -r requirements.txt
    start: uvicorn app:app --host 0.0.0.0 --port $PORT
  worker:
    type: worker
    build: pip install -r requirements.txt
    start: celery -A app.tasks worker --loglevel info`,
    },
    faqs: [
      {
        q: "Which Python versions?",
        a: "3.10 through 3.13. Default 3.12.",
      },
      {
        q: "Can I use uv?",
        a: "Yes. uv lockfiles (uv.lock) are auto-detected and we use uv to install — much faster than pip on cold builds.",
      },
    ],
  },
  {
    slug: "fastapi",
    name: "FastAPI",
    fullName: "FastAPI",
    intro:
      "Deploy a FastAPI app with uvicorn, async DB drivers, and Pydantic models. Clean Python typing all the way through — Optivian provisions the database, you write the routes.",
    buildCommand: "pip install -r requirements.txt",
    startCommand: "uvicorn app:app --host 0.0.0.0 --port $PORT --workers 4",
    packageFile: "requirements.txt",
    benefits: [
      {
        title: "Uvicorn workers",
        body: "Run uvicorn directly or via gunicorn -k uvicorn.workers.UvicornWorker for graceful reloads.",
      },
      {
        title: "Async Postgres",
        body: "asyncpg or psycopg-async talks to managed Postgres over TLS, connection-pooled.",
      },
      {
        title: "OpenAPI for free",
        body: "FastAPI&rsquo;s built-in OpenAPI works behind your TLS-terminated custom domain.",
      },
    ],
    steps: [
      { title: "Connect your repo", body: "Pick the FastAPI app and branch." },
      { title: "Provision Postgres", body: "DATABASE_URL injected; switch to async driver if needed." },
      { title: "Push to deploy", body: "Healthcheck path defaults to /healthz; configure to /health or whatever your app exposes." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "optivian.yaml — FastAPI",
      code: `services:
  api:
    type: web
    build: pip install -r requirements.txt
    start: gunicorn app:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:$PORT
    healthcheck:
      path: /healthz
    release: alembic upgrade head`,
    },
    faqs: [
      {
        q: "How do I run Alembic migrations?",
        a: "Add a release command in optivian.yaml. It runs after build, before traffic is shifted.",
      },
      {
        q: "Sync or async DB driver?",
        a: "Either works. asyncpg is faster for high-concurrency workloads; psycopg2 is simpler if you don&rsquo;t need full async.",
      },
    ],
  },
  {
    slug: "go",
    name: "Go",
    fullName: "Go",
    intro:
      "Deploy a Go binary in seconds. Optivian builds with the official toolchain; the resulting image is tiny because Go statically links by default. Single binary, zero runtime fuss.",
    buildCommand: "go build -ldflags=\"-s -w\" -o app ./cmd/server",
    startCommand: "./app",
    packageFile: "go.mod",
    benefits: [
      {
        title: "Tiny images",
        body: "Static binary on a scratch or distroless base — pulls fast, starts faster.",
      },
      {
        title: "Cross-compile",
        body: "Build linux/amd64 and linux/arm64 in one step; we run on whichever fleet is cheapest.",
      },
      {
        title: "First-class HTTP",
        body: "net/http, chi, gin, fiber, echo — all work. Use the standard library if you can.",
      },
    ],
    steps: [
      { title: "Add a Dockerfile", body: "A two-stage build: build with golang:1.23-alpine, run on gcr.io/distroless/static." },
      { title: "Set the start command", body: "Whatever your binary is called. The default Dockerfile we provide handles this." },
      { title: "Push to deploy", body: "First build typically takes 60 seconds; cached builds are 15–20 seconds." },
    ],
    codeBlock: {
      lang: "dockerfile",
      title: "Dockerfile — minimal Go service",
      code: `# syntax=docker/dockerfile:1
FROM golang:1.23-alpine AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /out/app ./cmd/server

FROM gcr.io/distroless/static:nonroot
COPY --from=build /out/app /app
EXPOSE 8080
ENTRYPOINT ["/app"]`,
    },
    faqs: [
      {
        q: "Do you ship a default Go buildpack?",
        a: "Yes, but for production we recommend a Dockerfile — it&rsquo;s explicit and gives you full control over the base image.",
      },
      {
        q: "What about Go workspaces / multiple binaries?",
        a: "Set the workspace root in optivian.yaml and declare each binary as a separate service.",
      },
    ],
  },
  {
    slug: "laravel",
    name: "Laravel",
    fullName: "Laravel",
    intro:
      "Deploy Laravel 10 / 11 with PHP-FPM, queues, schedules, and Octane (optional). Composer install, asset build, and artisan migrate run as part of every deploy.",
    buildCommand: "composer install --no-dev --optimize-autoloader && npm ci && npm run build",
    startCommand: "php-fpm",
    packageFile: "composer.json",
    benefits: [
      {
        title: "PHP-FPM + nginx",
        body: "Standard PHP-FPM in front of nginx, tuned for Laravel routing. Or run Octane if you want long-running workers.",
      },
      {
        title: "Queues + schedules",
        body: "php artisan queue:work as a worker; php artisan schedule:run as a once-a-minute cron.",
      },
      {
        title: "Migrations on deploy",
        body: "php artisan migrate --force runs as a release command. Failed migrations roll back the deploy.",
      },
    ],
    steps: [
      { title: "Add a Dockerfile or use our PHP buildpack", body: "Either works; the buildpack auto-detects Laravel and configures Octane if you opt-in." },
      { title: "Provision Postgres or MySQL", body: "Set DB_CONNECTION in env. Both managed databases are supported." },
      { title: "Push to deploy", body: "First deploy runs composer install + npm build; cached deploys reuse the layers." },
    ],
    codeBlock: {
      lang: "yaml",
      title: "optivian.yaml — Laravel + queue + schedule",
      code: `services:
  web:
    type: web
    build: composer install --no-dev && npm ci && npm run build
    start: php-fpm
    release: php artisan migrate --force
  queue:
    type: worker
    start: php artisan queue:work --tries=3 --backoff=10
  schedule:
    type: cron
    start: php artisan schedule:run
    schedule: "* * * * *"`,
    },
    faqs: [
      {
        q: "Octane support?",
        a: "Yes — set OCTANE=swoole and our buildpack installs the right extensions. Octane is faster for steady-state traffic; PHP-FPM is simpler if you&rsquo;re not at that scale yet.",
      },
      {
        q: "Where do logs go?",
        a: "Set LOG_CHANNEL=stderr so Laravel writes to stdout/stderr; we stream the logs in the dashboard.",
      },
    ],
  },
  {
    slug: "express",
    name: "Express",
    fullName: "Express.js",
    intro:
      "Deploy Express.js the way it&rsquo;s meant to be deployed — process per request, run cleanly behind a reverse proxy, scale by adding instances.",
    buildCommand: "npm ci",
    startCommand: "node server.js",
    packageFile: "package.json",
    benefits: [
      {
        title: "Behind a reverse proxy",
        body: "trust proxy is set automatically. req.ip and X-Forwarded-* headers are honest.",
      },
      {
        title: "Cluster or instances",
        body: "Most teams scale by instance count; if you really want cluster mode, our PaaS-style worker count makes it redundant.",
      },
      {
        title: "WebSockets",
        body: "ws and socket.io work over HTTP/1.1; we keep connections sticky to a single instance for the duration.",
      },
    ],
    steps: [
      { title: "Push the repo", body: "We auto-detect package.json and install with the lockfile manager you used." },
      { title: "Set process.env.PORT", body: "Listen on $PORT; we route traffic for you." },
      { title: "Open a custom domain", body: "Point DNS, we provision TLS." },
    ],
    codeBlock: {
      lang: "javascript",
      title: "server.js — minimum viable Express",
      code: `import express from 'express'

const app = express()
app.set('trust proxy', true)

app.get('/healthz', (_req, res) => res.send('ok'))

app.get('/', (req, res) => {
  res.json({ hello: 'world', ip: req.ip })
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log(\`listening on :\${port}\`))`,
    },
    faqs: [
      {
        q: "Do I need a separate worker process?",
        a: "Only if you have non-HTTP work to do (queues, polling, long-running jobs). Otherwise the web service alone is enough.",
      },
    ],
  },
  {
    slug: "flask",
    name: "Flask",
    fullName: "Flask",
    intro:
      "Deploy Flask with gunicorn (or uvicorn for async views), managed Postgres, and a clean WSGI server in front. The minimal Python web framework, deployed minimally.",
    buildCommand: "pip install -r requirements.txt",
    startCommand: "gunicorn app:app -w 4 --bind 0.0.0.0:$PORT",
    packageFile: "requirements.txt",
    benefits: [
      {
        title: "Production-grade WSGI",
        body: "gunicorn with sane worker count; switch to uvicorn workers for async views (Flask 2+).",
      },
      {
        title: "Postgres injected",
        body: "DATABASE_URL is auto-set; SQLAlchemy / peewee / raw psycopg all work.",
      },
      {
        title: "Workers + cron",
        body: "Celery / RQ workers and scheduled jobs from the same repo, same env vars.",
      },
    ],
    steps: [
      { title: "Pin Python version", body: "Add runtime.txt with python-3.12 (or your preferred 3.10+)." },
      { title: "Set FLASK_APP and start command", body: "FLASK_APP=app.py and gunicorn app:app -w 4 — done." },
      { title: "Push to deploy", body: "First boot is fast; gunicorn workers spin up in well under a second each." },
    ],
    codeBlock: {
      lang: "python",
      title: "app.py — Flask with healthcheck",
      code: `from flask import Flask, jsonify
import os

app = Flask(__name__)

@app.get('/healthz')
def healthz():
    return ('ok', 200)

@app.get('/')
def index():
    return jsonify({'hello': 'world', 'env': os.environ.get('FLASK_ENV', 'production')})`,
    },
    faqs: [
      {
        q: "Async Flask?",
        a: "Flask 2+ supports async route handlers when you swap to uvicorn workers. Use gunicorn -k uvicorn.workers.UvicornWorker for both.",
      },
      {
        q: "How do I serve static files?",
        a: "For small apps Flask serves them directly. For larger sites, build a CDN-friendly static-site project alongside or precompile into a /static directory we can cache.",
      },
    ],
  },
];
