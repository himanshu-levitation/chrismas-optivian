import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Managed PostgreSQL",
  description:
    "Production-ready managed PostgreSQL 16. Daily encrypted backups, WAL archiving, point-in-time recovery, TLS-only connections.",
  path: "/products/postgresql/",
  keywords: ["managed Postgres", "Postgres India", "PostgreSQL hosting", "Postgres 16", "PITR"],
});

export default function PostgresPage() {
  return (
    <ProductPageShell
      category="Data & Storage"
      name="Managed PostgreSQL"
      title="Postgres that just"
      accentTitle="runs."
      lead="Provision a PostgreSQL 16 database in the same project as your app. Daily encrypted backups, write-ahead-log archiving, TLS-only connections, sensible defaults — and a connection string the moment it&rsquo;s ready."
      path="/products/postgresql/"
      features={[
        {
          title: "PostgreSQL 16, tuned defaults",
          body: "Latest stable Postgres with conservative-but-modern defaults: jit on, random_page_cost tuned for SSD, shared_buffers and work_mem sized for the instance.",
        },
        {
          title: "Daily encrypted backups",
          body: "pg_dump nightly, encrypted with age (X25519 + ChaCha20-Poly1305), uploaded to object storage. We never see your data unencrypted on the backup path.",
        },
        {
          title: "WAL archiving",
          body: "Continuous write-ahead-log archiving to object storage means we can roll forward between nightly dumps when restoring.",
        },
        {
          title: "TLS-only by default",
          body: "All connections require TLS. Old clients that can&rsquo;t do TLS won&rsquo;t connect — by design.",
        },
        {
          title: "Wired into your app",
          body: "We inject a DATABASE_URL into your service&rsquo;s environment automatically. Switching the database in or out is one config change.",
        },
        {
          title: "Read-only superuser",
          body: "An auto-rotating read-only role for connecting BI tools or the support team without giving up DDL access.",
        },
      ]}
      whatYouGet={[
        "Postgres 16 instance per project",
        "TLS-only connections, modern cipher suites",
        "Daily encrypted backups (7-day retention on Pro, 30-day on Team)",
        "WAL archiving for point-in-time recovery (Team / Enterprise)",
        "DATABASE_URL injected into your service env",
        "Read-only role for analytics / BI",
        "Slow-query log accessible from the dashboard",
        "One-click upgrade between minor versions",
      ]}
      codeBlock={{
        lang: "bash",
        title: "Connect from your service",
        code: `# We inject DATABASE_URL automatically
$ optivian env get DATABASE_URL
postgres://app:****@db-acme.optivian.internal:5432/acme?sslmode=require

# Connect from your machine for ad-hoc queries
$ optivian psql --project acme
psql (16.4)
SSL connection (protocol: TLSv1.3, cipher: TLS_AES_256_GCM_SHA384)
Type "help" for help.

acme=>`,
      }}
      faqs={[
        {
          q: "Can I bring my own database?",
          a: "Yes. Set DATABASE_URL to your external host and we&rsquo;ll route to it. Backups, scaling, and monitoring would then be on you. Most customers use ours.",
        },
        {
          q: "How do restores work?",
          a: "Pick a target time from the dashboard. We restore the most recent dump before that time, then replay WALs up to your target. The restored database appears as a sibling instance; you choose when to point traffic at it.",
        },
        {
          q: "What about extensions?",
          a: "Common extensions are available: pg_stat_statements, pgcrypto, citext, hstore, pg_trgm, uuid-ossp, postgis (Pro and above). Custom extensions on Enterprise.",
        },
        {
          q: "Is the backup tested?",
          a: "Yes. We restore a representative subset of customer backups to a sandboxed instance weekly to verify the encrypted-at-rest pipeline works end-to-end.",
        },
        {
          q: "Where does the data live?",
          a: "By default in our European or Indian region depending on your billing currency. Enterprise customers can pin a specific region for data-residency reasons.",
        },
      ]}
      pricingNote="Hobby includes a shared Postgres instance suitable for prototyping. Pro provisions a dedicated, isolated instance with daily backups."
    />
  );
}
