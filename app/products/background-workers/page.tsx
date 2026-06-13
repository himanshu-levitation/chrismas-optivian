import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Background Workers",
  description:
    "Always-on workers for queue consumers, long-running tasks, and event processors. Same deploy pipeline as your web services — with restarts, scaling, and audit.",
  path: "/products/background-workers/",
});

export default function BackgroundWorkersPage() {
  return (
    <ProductPageShell
      category="Compute"
      name="Background Workers"
      title="Always-on workers,"
      accentTitle="same deploy as your app."
      lead="Pull from a queue. Process events. Run a long-lived consumer. Workers share the same Dockerfile, the same repo, and the same deploy pipeline as your web service — they just don&rsquo;t serve HTTP."
      path="/products/background-workers/"
      features={[
        {
          title: "Same repo, same Dockerfile",
          body: "Add a worker process to your service config; we run it as a separate, restart-monitored container. Scale it independently from web.",
        },
        {
          title: "Restarts on crash",
          body: "Workers restart automatically with exponential back-off. Persistent crash loops surface in the dashboard with the last 100 lines of logs.",
        },
        {
          title: "Scoped env vars",
          body: "Share env vars with your web service, or scope them per-worker. Encrypted at rest, decrypted only inside the container.",
        },
        {
          title: "Live logs and metrics",
          body: "Stream worker stdout/stderr live. CPU and memory metrics in the dashboard help you size correctly.",
        },
      ]}
      whatYouGet={[
        "Run any number of worker processes per project",
        "Auto-restart on crash with capped back-off",
        "Independent scaling — worker count separate from web",
        "Shared or per-worker env vars",
        "ANSI-coloured live logs and metrics",
        "Audit log of every deploy and config change",
        "Pay only for what runs",
      ]}
      codeBlock={{
        lang: "yaml",
        title: "optivian.yaml — declare a worker",
        code: `services:
  web:
    type: web
    build: .
    start: node server.js
    healthcheck:
      path: /healthz

  email-worker:
    type: worker
    build: .
    start: node workers/email.js
    instances: 2

  payment-reconciler:
    type: worker
    build: .
    start: node workers/recon.js
    env:
      RECONCILE_INTERVAL: 60`,
      }}
      faqs={[
        {
          q: "Can workers reach my web service privately?",
          a: "Yes. Services in the same project can reach each other over a private network on the configured ports — no public exposure required.",
        },
        {
          q: "What about Sidekiq / Celery / BullMQ?",
          a: "Anything that runs as a long-lived process works. Connect it to our managed Redis (or your own queue) and let it pull.",
        },
        {
          q: "Are workers metered separately?",
          a: "Yes. Worker CPU/memory time is metered just like web instances. Idle workers cost the same as idle web — both get charged for the resources reserved.",
        },
      ]}
      pricingNote="Hobby includes one worker. Pro adds unlimited workers and the ability to scale instance count."
    />
  );
}
