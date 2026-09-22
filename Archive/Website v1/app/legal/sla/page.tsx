import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Service Level Agreement",
  description:
    "Optivian uptime targets and service credit table by plan.",
  path: "/legal/sla/",
});

export default function SlaPage() {
  return (
    <DocumentShell
      eyebrow="Legal"
      title="Service Level Agreement"
      lead="Our commitments on availability, what we measure, what we credit when we miss, and what falls outside the SLA."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Legal", path: "/legal/terms/" },
        { name: "SLA", path: "/legal/sla/" },
      ]}
      toc={[
        { id: "covered", label: "What this covers" },
        { id: "targets", label: "Uptime targets" },
        { id: "credits", label: "Service credits" },
        { id: "claim", label: "How to claim" },
        { id: "exclusions", label: "Exclusions" },
        { id: "definitions", label: "Definitions" },
      ]}
    >
      <DocSection id="covered" title="What this covers">
        <p>
          This SLA covers the production endpoints of the Optivian platform — the customer
          dashboard at <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">{SITE.appHost}</code>,
          the API at <code className="px-1.5 py-0.5 rounded-[6px] bg-[var(--color-panel-3)] text-[var(--color-text)] font-mono text-[12.5px]">{SITE.apiHost}</code>,
          and the deploy / build pipeline that turns a git push into a running service.
        </p>
        <p>
          It does not apply to the free trial, to features explicitly marked as Beta or
          Preview, or to the marketing site you&apos;re reading right now.
        </p>
      </DocSection>

      <DocSection id="targets" title="Uptime targets">
        <div className="overflow-x-auto">
          <table className="w-full text-[13.5px]">
            <thead>
              <tr className="text-[var(--color-text-2)] text-[11.5px] uppercase tracking-[0.14em]">
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Plan</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Monthly target</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Allowed downtime</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-text-2)]">
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-semibold text-[var(--color-text)]">Trial</td>
                <td className="py-3 pr-3 text-[var(--color-text-2)]">Best-effort</td>
                <td className="py-3 text-[var(--color-text-2)]">No SLA</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-semibold text-[var(--color-text)]">Hobby</td>
                <td className="py-3 pr-3">99.9%</td>
                <td className="py-3 text-[var(--color-text-2)]">~43 minutes / month</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-semibold text-[var(--color-text)]">Pro</td>
                <td className="py-3 pr-3">99.95%</td>
                <td className="py-3 text-[var(--color-text-2)]">~21 minutes / month</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3 font-semibold text-[var(--color-text)]">Business</td>
                <td className="py-3 pr-3">Up to 99.95%, customised</td>
                <td className="py-3 text-[var(--color-text-2)]">Per signed SLA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="credits" title="Service credits">
        <p>If we miss the target in a given month, we credit the customer&apos;s next invoice:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-[13.5px]">
            <thead>
              <tr className="text-[var(--color-text-2)] text-[11.5px] uppercase tracking-[0.14em]">
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Monthly uptime</th>
                <th className="text-left py-3 border-b border-[var(--color-line-3)]">Credit</th>
              </tr>
            </thead>
            <tbody className="text-[var(--color-text-2)]">
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3">≥ target</td>
                <td className="py-3 text-[var(--color-text-2)]">No credit</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3">99.0% – &lt; target</td>
                <td className="py-3">10% of monthly fee</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3">95.0% – 98.99%</td>
                <td className="py-3">25% of monthly fee</td>
              </tr>
              <tr className="border-b border-[var(--color-line)]">
                <td className="py-3 pr-3">&lt; 95.0%</td>
                <td className="py-3">50% of monthly fee</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[12.5px] text-[var(--color-text-2)] italic">
          Credits are the sole and exclusive remedy for SLA breaches.
        </p>
      </DocSection>

      <DocSection id="claim" title="How to claim">
        <p>
          Email{" "}
          <a
            href={`mailto:${SITE.supportEmail}`}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            {SITE.supportEmail}
          </a>{" "}
          within 30 days of the affected month with: (a) the affected organisation, (b) the
          affected service(s), (c) the period of unavailability, and (d) any logs you have.
          We&apos;ll verify against our incident records and apply credits to your next
          invoice.
        </p>
      </DocSection>

      <DocSection id="exclusions" title="Exclusions">
        <p>The following do not count as SLA-covered downtime:</p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>Scheduled maintenance, announced at least 7 days in advance</li>
          <li>Issues caused by your application code, database queries, or runaway resource use</li>
          <li>Issues caused by your CI/CD configuration or external services you depend on</li>
          <li>Force majeure (natural disaster, war, government action, internet backbone failure)</li>
          <li>Issues caused by your violation of the Terms or AUP</li>
          <li>Periods of suspension for non-payment</li>
          <li>Beta or Preview features</li>
        </ul>
      </DocSection>

      <DocSection id="definitions" title="Definitions">
        <p>
          <strong>Uptime</strong> is calculated as the percentage of total minutes in the month
          during which the covered services were reachable and serving HTTP responses with
          status &lt; 500 from our public probes. We use multiple probe locations and require
          multiple consecutive failures to register downtime, to avoid false positives from a
          single network path.
        </p>
        <p>
          <strong>Monthly fee</strong> means the recurring subscription fee for the affected
          plan, excluding usage-based charges, taxes, and credits.
        </p>
      </DocSection>
    </DocumentShell>
  );
}
