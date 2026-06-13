import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Managed Redis",
  description:
    "Managed Redis 7 for cache, queue, and pub/sub. TLS-only, persistence configurable per-instance.",
  path: "/products/redis/",
});

export default function RedisPage() {
  return (
    <ProductPageShell
      category="Data & Storage"
      name="Managed Redis"
      title="Redis 7,"
      accentTitle="ready in seconds."
      lead="Cache, queue, pubsub. We provision a TLS-only Redis 7 instance, hand you the URL, and stay out of your way. Persistence and eviction policies are configurable per-instance."
      path="/products/redis/"
      features={[
        {
          title: "Redis 7 with TLS-only",
          body: "Modern Redis with required TLS. ACL-based auth scoped to your project — no shared password across customers.",
        },
        {
          title: "Persistence you control",
          body: "AOF every-second by default. Switch to RDB snapshots, or no-persistence cache mode, depending on whether the data is recoverable from elsewhere.",
        },
        {
          title: "Eviction policies",
          body: "allkeys-lru by default for caches; configurable to allkeys-lfu, volatile-ttl, or noeviction for queues that must not lose work.",
        },
        {
          title: "REDIS_URL injected",
          body: "We auto-inject REDIS_URL into your service env. BullMQ, Sidekiq, RQ, and similar frameworks just work.",
        },
      ]}
      whatYouGet={[
        "Redis 7 instance per project",
        "TLS-only with project-scoped ACL",
        "Configurable persistence (AOF / RDB / off)",
        "Configurable eviction policy",
        "REDIS_URL injected into service env",
        "Slow-log and command-stats from the dashboard",
        "One-click password rotation",
      ]}
      codeBlock={{
        lang: "javascript",
        title: "BullMQ — connect from your worker",
        code: `import { Queue, Worker } from 'bullmq'

// REDIS_URL is injected by Optivian; rediss:// because TLS is enforced
const connection = { url: process.env.REDIS_URL }

const emails = new Queue('emails', { connection })
new Worker(
  'emails',
  async (job) => {
    await sendEmail(job.data)
  },
  { connection }
)

await emails.add('welcome', { userId: '...' })`,
      }}
      faqs={[
        {
          q: "How do I size the instance?",
          a: "Start with the Hobby shared instance for prototyping. For production, pick the size based on the working set you want resident in memory + a 30% headroom. The dashboard shows used/peak memory.",
        },
        {
          q: "Can I cluster?",
          a: "Single-instance for now. Redis Cluster support is on the roadmap; until then, very large workloads can use multiple separate Redis instances per logical concern (cache, queue, pubsub).",
        },
        {
          q: "Is data encrypted at rest?",
          a: "Yes. Storage volumes are encrypted at the block level. AOF/RDB files inherit that encryption.",
        },
      ]}
      pricingNote="Hobby includes a shared Redis instance. Pro provisions a dedicated instance with configurable persistence."
    />
  );
}
