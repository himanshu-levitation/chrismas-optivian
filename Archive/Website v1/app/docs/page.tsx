import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Documentation",
  description:
    "Optivian documentation — quickstart, concepts, deploy guides, and API reference.",
  path: "/docs/",
});

const sections = [
  {
    title: "Quickstart",
    body: "Get from your first commit to a live URL in under five minutes.",
    items: [
      { label: "Create your first project", href: "/docs/" },
      { label: "Connect a GitHub repository", href: "/docs/" },
      { label: "Configure environment variables", href: "/docs/" },
      { label: "Add a custom domain", href: "/docs/" },
    ],
  },
  {
    title: "Concepts",
    body: "How Optivian thinks about projects, services, builds, and deploys.",
    items: [
      { label: "Projects, services, and deploys", href: "/docs/" },
      { label: "Build pipeline", href: "/docs/" },
      { label: "Networking & TLS", href: "/docs/" },
      { label: "Audit log", href: "/docs/" },
    ],
  },
  {
    title: "Deploy guides",
    body: "Frameworks and runtimes we&apos;ve battle-tested.",
    items: [
      { label: "Deploy a Next.js app", href: "/solutions/nextjs/" },
      { label: "Deploy a Django service", href: "/solutions/django/" },
      { label: "Deploy a Rails app", href: "/solutions/rails/" },
      { label: "All deploy guides", href: "/solutions/" },
    ],
  },
  {
    title: "Databases",
    body: "Managed Postgres and Redis, backups, restores, and PITR.",
    items: [
      { label: "Provision Postgres", href: "/products/postgresql/" },
      { label: "Provision Redis", href: "/products/redis/" },
      { label: "Backups & retention", href: "/docs/" },
      { label: "Connection strings & pooling", href: "/docs/" },
    ],
  },
  {
    title: "Security",
    body: "How we protect your code, data, and customer credentials.",
    items: [
      { label: "Security architecture", href: "/trust/security/" },
      { label: "Encrypted env vars", href: "/products/" },
      { label: "Sub-processors", href: "/trust/sub-processors/" },
      { label: "Responsible disclosure", href: "/trust/responsible-disclosure/" },
    ],
  },
  {
    title: "CLI & API",
    body: "Programmatic access from your terminal or your CI.",
    items: [
      { label: "Install the CLI", href: "/products/cli/" },
      { label: "API reference (coming soon)", href: "/docs/" },
      { label: "Webhooks (coming soon)", href: "/docs/" },
    ],
  },
];

export default function DocsPage() {
  return (
    <>
      <JsonLd
        id="docs-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Docs", path: "/docs/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mb-12">
            <Eyebrow>Documentation</Eyebrow>
            <h1 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Everything you need
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#6644E8 0%, #4F2FD0 100%)",
                }}
              >
                to ship on Optivian.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[560px]">
              Documentation is being expanded as we approach public launch. Use this hub for the
              currently-published guides; deeper API reference and tutorials are coming soon.
            </p>
          </div>

          <div className="rounded-[14px] p-5 mb-10 max-w-[820px]"
            style={{
              background: "var(--color-accent-soft)",
              border: "1px solid var(--color-accent-chip)",
            }}
          >
            <div className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-accent)] font-semibold mb-2">
              Pre-launch
            </div>
            <p className="text-[13.5px] text-[var(--color-text-2)] leading-[1.6]">
              We&apos;re currently in early access. Until the full docs site is published, deeper
              technical guides live alongside the product itself. If you need help with something
              specific,{" "}
              <Link href="/contact/" className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]">
                reach out
              </Link>{" "}
              and we&apos;ll get you unblocked the same day.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
            {sections.map((s) => (
              <div
                key={s.title}
                className="p-6 rounded-[14px]"
                style={{
                  background: "var(--color-panel)",
                  boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                  border: "1px solid var(--color-line)",
                }}
              >
                <h2 className="text-[18px] font-bold tracking-[-0.01em] mb-2 text-[var(--color-text)]">
                  {s.title}
                </h2>
                <p className="text-[12.5px] text-[var(--color-text-2)] leading-[1.55] mb-4">
                  {s.body}
                </p>
                <ul className="list-none flex flex-col gap-1.5">
                  {s.items.map((it) => (
                    <li key={it.label}>
                      <Link
                        href={it.href}
                        className="text-[13px] text-[var(--color-text-2)] hover:text-[var(--color-accent)] transition-colors flex items-center gap-1.5"
                      >
                        <span className="text-[var(--color-text-2)]">›</span>
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex gap-3 flex-wrap items-center justify-center">
            <Button href="/contact/">Need help shipping?</Button>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-[var(--color-text-2)] hover:text-[var(--color-accent)] inline-flex items-center px-4 py-3"
            >
              Star us on GitHub →
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
