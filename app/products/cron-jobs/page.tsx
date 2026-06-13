import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cron Jobs",
  description:
    "Scheduled jobs for periodic tasks. Cron syntax, retries with back-off, full run history, and audit log of every change.",
  path: "/products/cron-jobs/",
});

export default function CronJobsPage() {
  return (
    <ProductPageShell
      category="Compute"
      name="Cron Jobs"
      title="Scheduled jobs"
      accentTitle="without the cron-misfires."
      lead="Standard cron syntax, retried on failure, with a per-run history that shows exit code, duration, and logs. No more guessing whether yesterday&rsquo;s 03:00 reconciliation actually ran."
      path="/products/cron-jobs/"
      features={[
        {
          title: "Standard cron syntax",
          body: "Five-field cron expressions you already know. Time zones configurable per job; we use IST by default for India-billed orgs and UTC for global.",
        },
        {
          title: "Retries with exponential back-off",
          body: "Failed runs retry up to N times with exponential back-off. After all retries are exhausted, the run is marked failed and an alert can fire.",
        },
        {
          title: "Run history per job",
          body: "Every run shows start time, end time, duration, exit code, and a snippet of logs. Click in for the full log stream.",
        },
        {
          title: "Same deploy pipeline",
          body: "Cron jobs build from the same Dockerfile and repo as your web service. Same env vars, same secrets, same audit trail.",
        },
      ]}
      whatYouGet={[
        "Standard 5-field cron expressions",
        "Time-zone-aware scheduling (IST or UTC default)",
        "Configurable retries and back-off",
        "Per-run history with exit codes and logs",
        "Audit log of every schedule change",
        "Alerts on N consecutive failures",
        "Manual run-now button for testing",
      ]}
      codeBlock={{
        lang: "yaml",
        title: "optivian.yaml — declare a cron job",
        code: `services:
  daily-billing-reconcile:
    type: cron
    build: .
    start: node jobs/reconcile.js
    schedule: "0 3 * * *"        # every day at 03:00
    timezone: "Asia/Kolkata"
    retries: 3
    backoff: "exponential"
    timeout: 900                 # seconds

  hourly-cleanup:
    type: cron
    build: .
    start: node jobs/cleanup.js
    schedule: "@hourly"
    retries: 1`,
      }}
      faqs={[
        {
          q: "What if my cron job overlaps with itself?",
          a: "By default a new run is skipped if the previous run is still in flight. You can change this to &lsquo;allow overlap&rsquo; or &lsquo;wait for previous&rsquo; per job.",
        },
        {
          q: "Can I run a job manually for testing?",
          a: "Yes. The dashboard has a &ldquo;Run now&rdquo; button that triggers an immediate execution outside the schedule, with logs streamed live.",
        },
        {
          q: "Are runs metered like web services?",
          a: "Cron jobs are billed per-second of execution time, not per-instance-hour. A daily 30-second job costs effectively nothing.",
        },
      ]}
      pricingNote="Hobby includes one cron job. Pro adds unlimited cron jobs and metered execution."
    />
  );
}
