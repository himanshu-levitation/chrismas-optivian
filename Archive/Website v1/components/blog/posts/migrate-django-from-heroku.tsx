import { ArticleShell, H2, CodeBlock } from "@/components/blog/article-shell";
import { getPost } from "@/lib/blog";

export function PostMigrateDjangoFromHeroku() {
  const post = getPost("migrate-django-from-heroku")!;
  return (
    <ArticleShell post={post}>
      <p>
        We&apos;ve done a few of these now and the timing keeps surprising people. A Django app
        with Postgres and a Celery worker — the canonical Heroku setup — moves to Optivian in
        about fifteen minutes of human time, plus however long the database takes to copy.
        Here&apos;s the sequence we&apos;ve run for several teams, with no downtime and no
        rewriting.
      </p>

      <H2>The starting point</H2>

      <p>
        Typical &ldquo;classic&rdquo; Django app on Heroku:
      </p>

      <ul className="list-disc pl-6 flex flex-col gap-1.5 my-2">
        <li>One <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">web</code> dyno running gunicorn.</li>
        <li>One <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">worker</code> dyno running celery.</li>
        <li>Heroku Postgres (Standard-0).</li>
        <li>Heroku Redis (Premium-0) for celery queue + cache.</li>
        <li>A <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">release</code> phase running migrations.</li>
        <li>Heroku Scheduler running a weekly newsletter job.</li>
      </ul>

      <p>The Procfile looks like every Django Procfile you&apos;ve ever read.</p>

      <CodeBlock lang="procfile">{`web: gunicorn project.wsgi --workers 4
worker: celery -A project worker --loglevel info
release: python manage.py migrate`}</CodeBlock>

      <H2>Step 1 — translate the Procfile (2 minutes)</H2>

      <p>
        Drop an <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">optivian.yaml</code> at
        the repo root with one stanza per process:
      </p>

      <CodeBlock lang="yaml">{`services:
  web:
    type: web
    build: pip install -r requirements.txt && python manage.py collectstatic --noinput
    start: gunicorn project.wsgi --workers 4
    release: python manage.py migrate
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
    schedule: "0 8 * * MON"
    timezone: "Asia/Kolkata"`}</CodeBlock>

      <p>
        That&apos;s it. The mental model carries over one-to-one: Procfile names become service
        keys; the worker process becomes <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">type: worker</code>;
        Heroku Scheduler becomes <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">type: cron</code>.
      </p>

      <H2>Step 2 — provision Postgres and Redis (3 minutes)</H2>

      <p>
        Two clicks in the dashboard each. We auto-inject{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">DATABASE_URL</code> and{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">REDIS_URL</code> into every
        service in the project — Django and django-environ pick them up unchanged.
      </p>

      <p>
        Optivian Postgres is 16, encrypted at rest, with daily{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">age</code>-encrypted
        backups and WAL archiving on Pro. Heroku Postgres ranges from 13 to 17 depending on the
        plan; if you&apos;re on 13/14, this is a good moment to plan the major-version upgrade.
      </p>

      <H2>Step 3 — copy the database (5–10 minutes, mostly waiting)</H2>

      <p>
        For most apps, an offline copy is acceptable. Put the app into maintenance mode for a
        couple of minutes, then:
      </p>

      <CodeBlock lang="bash">{`# 1. Capture the latest dump from Heroku
$ heroku pg:backups:capture --app my-heroku-app
$ heroku pg:backups:download --app my-heroku-app
# saves latest.dump

# 2. Restore into Optivian Postgres
$ optivian psql --project my-project --admin <<'EOF'
CREATE DATABASE myapp;
EOF
$ pg_restore --no-owner --no-acl \\
    --dbname "$(optivian env get DATABASE_URL --raw)" \\
    latest.dump`}</CodeBlock>

      <p>
        For zero-downtime cutovers (high-traffic apps), use Postgres logical replication
        instead — Pro includes the helper script. The first sync is offline; replication keeps
        the destination caught up; you cut DNS during the smallest write window you can find.
      </p>

      <H2>Step 4 — port environment variables (2 minutes)</H2>

      <CodeBlock lang="bash">{`# Export from Heroku
$ heroku config --app my-heroku-app --json > heroku-config.json

# Bulk-import into Optivian
$ optivian env import heroku-config.json --project my-project`}</CodeBlock>

      <p>
        Anything sensitive (your{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">SECRET_KEY</code>, OAuth client
        secrets, API tokens) lands as encrypted at rest. We never log them. The values that pointed
        at Heroku Postgres or Heroku Redis can be removed —{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">DATABASE_URL</code> and{" "}
        <code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">REDIS_URL</code> are auto-injected
        from the new managed services.
      </p>

      <H2>Step 5 — soak on a preview URL, then cut DNS (~5 minutes)</H2>

      <p>
        Before flipping production, exercise the new stack on its Optivian-issued URL
        (<code className="px-1 py-0.5 rounded bg-[var(--color-panel-3)] border border-[var(--color-line-3)] text-[var(--color-text)] text-[13px]">myapp.optivian.app</code>).
        Hit a few real endpoints, check the logs, run a quick scripted smoke test against the
        admin login flow.
      </p>

      <p>
        When you&apos;re happy, cut DNS. We always recommend lowering the TTL the day before so
        the switch propagates quickly.
      </p>

      <CodeBlock lang="bash">{`# In your DNS provider:
#   www.example.com  CNAME  myapp.optivian.app
#   example.com      CNAME  myapp.optivian.app  (with flattening if needed)

# Optivian provisions a TLS cert automatically the moment DNS resolves.
# You can watch it happen:

$ optivian domains add www.example.com --project my-project
[verifying]   DNS resolves to Optivian
[provisioning] Certificate via ACME
[ready]       https://www.example.com → myapp.optivian.app`}</CodeBlock>

      <H2>Total elapsed</H2>

      <p>
        Translate Procfile (2 min) + provision databases (3 min) + database copy
        (5–10 min, mostly waiting) + env vars (2 min) + DNS (2 min once cert is up) ≈
        <strong className="text-[var(--color-text)]"> 14 minutes</strong> of active work for
        most teams. Add 30 minutes if you choose logical replication for zero downtime.
      </p>

      <H2>What changes for you afterwards</H2>

      <p>
        Most things don&apos;t change. The deploy mental model is identical: push to your
        default branch, watch a build run, traffic flips when the health check passes. The
        differences customers actually notice in the first week:
      </p>

      <ul className="list-disc pl-6 flex flex-col gap-1.5 my-2">
        <li>The bill is in INR, with a GST line item.</li>
        <li>Recurring billing runs on UPI Autopay instead of failing card retries.</li>
        <li>Audit log on every mutation is included on Pro — no add-on.</li>
        <li>Logs and shell are first-class in the dashboard, not a Papertrail link-out.</li>
        <li>Build minutes are metered per-second; quick builds cost essentially nothing.</li>
      </ul>

      <p>
        That&apos;s the entire migration. If you&apos;re considering the move, we offer a free
        migration session for Pro and Business — bring a Heroku app, leave with it running on
        Optivian.
      </p>
    </ArticleShell>
  );
}
