import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Trust center",
  description:
    "How Optivian protects your code, your data, and your customers — security architecture, sub-processors, disclosure policy, and compliance roadmap.",
  path: "/trust/",
});

const sections = [
  {
    title: "Security architecture",
    body: "Defence in depth. Encrypted-at-rest customer secrets, mTLS between internal services, master keys never on the build host.",
    href: "/trust/security/",
    cta: "Read security architecture",
  },
  {
    title: "Sub-processors",
    body: "Every third-party service that processes customer data. Required for GDPR; updated as our stack changes.",
    href: "/trust/sub-processors/",
    cta: "View sub-processors",
  },
  {
    title: "Responsible disclosure",
    body: "How to safely report a security issue. Scope, safe-harbour, PGP key, and reward policy.",
    href: "/trust/responsible-disclosure/",
    cta: "Disclosure policy",
  },
  {
    title: "Data Processing Agreement",
    body: "Standard DPA for customers who need one for GDPR or DPDPA compliance.",
    href: "/legal/dpa/",
    cta: "Read the DPA",
  },
  {
    title: "Service Level Agreement",
    body: "Uptime targets and credit table per plan. Public, machine-readable.",
    href: "/legal/sla/",
    cta: "Read the SLA",
  },
  {
    title: "Status page",
    body: "Live system health, incident history, and scheduled maintenance.",
    href: SITE.status,
    cta: "View status",
    external: true,
  },
];

export default function TrustHubPage() {
  return (
    <>
      <JsonLd
        id="trust-hub-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Trust", path: "/trust/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mb-14">
            <Eyebrow>Trust center</Eyebrow>
            <h1 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              How we keep your
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#6644E8 0%, #4F2FD0 100%)",
                }}
              >
                infrastructure safe.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[640px]">
              We&apos;re building infrastructure that runs other companies&apos; production
              software. That demands honest, auditable security — not vanity badges. This page
              is everything that matters: how we protect your data today, who else processes it,
              and where we&apos;re heading on compliance.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
            {sections.map((s) => {
              const card = (
                <div
                  className="p-7 rounded-[14px] h-full flex flex-col transition-transform duration-300 hover:-translate-y-[2px]"
                  style={{
                    background: "var(--color-panel)",
                    boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                    border: "1px solid var(--color-line)",
                  }}
                >
                  <h2 className="text-[18px] font-semibold text-[var(--color-text)] mb-2">
                    {s.title}
                  </h2>
                  <p className="text-[13.5px] text-[var(--color-text-2)] leading-[1.6] mb-5 flex-1">
                    {s.body}
                  </p>
                  <span className="text-[13px] text-[var(--color-accent)] font-medium inline-flex items-center gap-1.5">
                    {s.cta} →
                  </span>
                </div>
              );
              return s.external ? (
                <a
                  key={s.title}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {card}
                </a>
              ) : (
                <Link key={s.title} href={s.href} className="block">
                  {card}
                </Link>
              );
            })}
          </div>

          <div className="mt-14 max-w-[820px]">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-4">Compliance roadmap</h2>
            <p className="text-[14px] leading-[1.7] text-[var(--color-text-2)] mb-4">
              We&apos;re a small, pre-launch team — we don&apos;t claim audits we haven&apos;t
              completed. Here&apos;s where we are and where we&apos;re heading:
            </p>
            <table className="w-full text-[13.5px] border-separate border-spacing-0">
              <thead>
                <tr className="text-[var(--color-text-2)] text-[12px] uppercase tracking-[0.14em]">
                  <th className="text-left py-2 border-b border-[var(--color-line-3)]">Standard</th>
                  <th className="text-left py-2 border-b border-[var(--color-line-3)]">Status</th>
                  <th className="text-left py-2 border-b border-[var(--color-line-3)]">Target</th>
                </tr>
              </thead>
              <tbody className="text-[var(--color-text-2)]">
                {[
                  ["GDPR", "Compliant", "Active"],
                  ["DPDPA (India)", "Compliant", "Active"],
                  ["SOC 2 Type I", "In progress", "Q4 2026"],
                  ["SOC 2 Type II", "Not yet started", "Q3 2027"],
                  ["ISO 27001", "Not yet started", "2027"],
                  ["HIPAA", "Not yet started", "2027 (BAA on Business)"],
                ].map(([std, status, target]) => (
                  <tr key={std} className="border-b border-[var(--color-line)]">
                    <td className="py-3 font-semibold text-[var(--color-text)]">{std}</td>
                    <td className="py-3">{status}</td>
                    <td className="py-3 text-[var(--color-text-2)]">{target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-[12.5px] text-[var(--color-text-2)] mt-5">
              If you have a specific compliance requirement,{" "}
              <Link
                href="/contact/?topic=compliance"
                className="text-[var(--color-text-2)] hover:text-[var(--color-accent)] underline decoration-dotted"
              >
                let us know
              </Link>{" "}
              and we&apos;ll tell you honestly whether we can meet it today.
            </p>
          </div>

          <div className="mt-14 text-center">
            <Button href="/trust/security/">Read the security architecture</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
