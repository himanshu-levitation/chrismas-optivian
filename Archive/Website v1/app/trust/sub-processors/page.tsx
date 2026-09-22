import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Sub-processors",
  description:
    "Every third-party service that processes Optivian customer data, what they do, and where they store it.",
  path: "/trust/sub-processors/",
});

const processors = [
  {
    name: "Hetzner Cloud GmbH",
    purpose: "Bare-metal compute, block storage, private networking",
    data: "Customer application code (running, ephemeral); managed Postgres and Redis volumes (encrypted at rest)",
    region: "Falkenstein and Helsinki, EU",
    href: "https://www.hetzner.com/legal/privacy-policy/",
  },
  {
    name: "Cloudflare, Inc.",
    purpose: "DNS, CDN, R2 object storage (backups, invoice PDFs, log archives)",
    data: "Public DNS records; encrypted backups (AES-256 with age); generated invoice PDFs",
    region: "Global, with EU data localisation for EU customers",
    href: "https://www.cloudflare.com/privacypolicy/",
  },
  {
    name: "Razorpay Software Pvt. Ltd.",
    purpose: "Payment processing, UPI Autopay, e-mandate, card processing",
    data: "Cardholder PAN handled by Razorpay only (PCI-DSS Level 1); we receive a tokenised customer reference and transaction status",
    region: "India (primary), with international card rails for non-India customers",
    href: "https://razorpay.com/privacy/",
  },
  {
    name: "Amazon Web Services, Inc. (SES)",
    purpose: "Transactional email delivery (account verification, magic-link login, billing notifications)",
    data: "Recipient email address, message content (subject + body), bounce/complaint metadata",
    region: "AWS Mumbai (ap-south-1) for India customers; AWS Frankfurt (eu-central-1) for EU customers",
    href: "https://aws.amazon.com/privacy/",
  },
  {
    name: "GitHub, Inc.",
    purpose: "Source-code OAuth, repository read access for builds, webhook delivery",
    data: "OAuth identity (GitHub user id, email, avatar); customer source code is fetched at build time and not persisted",
    region: "Global (GitHub-managed)",
    href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
  },
  {
    name: "Google LLC",
    purpose: "Google OAuth identity (sign-in option only)",
    data: "OAuth identity (Google user id, email, name)",
    region: "Global (Google-managed)",
    href: "https://policies.google.com/privacy",
  },
];

export default function SubProcessorsPage() {
  return (
    <DocumentShell
      eyebrow="Trust"
      title="Sub-processors"
      lead="The third parties Optivian uses to operate the platform, the data each one handles, and where it lives."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Trust", path: "/trust/" },
        { name: "Sub-processors", path: "/trust/sub-processors/" },
      ]}
      toc={[
        { id: "list", label: "Current sub-processors" },
        { id: "changes", label: "Notification of changes" },
        { id: "object", label: "Right to object" },
      ]}
    >
      <DocSection id="list" title="Current sub-processors">
        <p>
          Each entry below names the entity, the purpose for which they process data on our
          behalf, the categories of data they receive, and the storage region. We update this
          list whenever a sub-processor is added, removed, or replaced.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-[13px] mt-4">
            <thead>
              <tr className="text-[var(--color-text-2)] text-[11.5px] uppercase tracking-[0.14em]">
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Entity</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Purpose</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Data</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Region</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-text-2)] align-top">
              {processors.map((p) => (
                <tr key={p.name} className="border-b border-[var(--color-line)]">
                  <td className="py-3 pr-3 font-semibold text-[var(--color-text)]">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--color-accent)] transition-colors"
                    >
                      {p.name}
                    </a>
                  </td>
                  <td className="py-3 pr-3">{p.purpose}</td>
                  <td className="py-3 pr-3 text-[var(--color-text-2)]">{p.data}</td>
                  <td className="py-3 text-[var(--color-text-2)]">{p.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="changes" title="Notification of changes">
        <p>
          We notify customers in advance whenever we add, remove, or replace a sub-processor. The
          notification window is at least 30 days for organisations on Pro and Business
          plans. Notifications are sent to the organisation&apos;s billing-contact email and
          posted to this page on the same day.
        </p>
        <p>
          Subscribe to changes by emailing{" "}
          <a
            href={`mailto:${SITE.trustEmail}`}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            {SITE.trustEmail}
          </a>{" "}
          and we&apos;ll add you to the dedicated notification list.
        </p>
      </DocSection>

      <DocSection id="object" title="Right to object">
        <p>
          Customers on Pro and Business plans may object to a new sub-processor on
          reasonable data-protection grounds. If we cannot offer a path that meets your
          objection, you may terminate the affected service with a pro-rated refund. The full
          process is described in our{" "}
          <a
            href="/legal/dpa/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Data Processing Agreement
          </a>
          .
        </p>
      </DocSection>
    </DocumentShell>
  );
}
