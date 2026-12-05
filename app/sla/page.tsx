import type { Metadata } from "next";
import { DocHero, DocLayout, DocSection } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/sla/" },
  title: "Service Level Agreement",
  description: "Optivian uptime targets and service credit table by plan.",
};

export default function Page() {
  return (
    <>
      <DocHero eyebrow="Legal" meta={[["Updated", "2026-05-09"], ["Claims", <a key="Claims" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>]]} title={<>Service Level Agreement</>} lede="Our commitments on availability, what we measure, what we credit when we miss, and what falls outside the SLA." />
      <DocLayout updated="2026-05-09" toc={[
        { id: "covered", label: "What this covers" },
        { id: "targets", label: "Uptime targets" },
        { id: "credits", label: "Service credits" },
        { id: "claim", label: "How to claim" },
        { id: "exclusions", label: "Exclusions" },
        { id: "definitions", label: "Definitions" },
      ]}>
      <DocSection id="covered" title="What this covers">
        <p>
          This SLA covers the production endpoints of the Optivian platform — the customer
          dashboard at <code>{SITE.appHost}</code>,
          the API at <code>{SITE.apiHost}</code>,
          and the deploy / build pipeline that turns a git push into a running service.
        </p>
        <p>
          It does not apply to the free trial, to features explicitly marked as Beta or
          Preview, or to the marketing site you&apos;re reading right now.
        </p>
      </DocSection>

      <DocSection id="targets" title="Uptime targets">
        <div>
          <table>
            <thead>
              <tr>
                <th>Plan</th>
                <th>Monthly target</th>
                <th>Allowed downtime</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Trial</td>
                <td>Best-effort</td>
                <td>No SLA</td>
              </tr>
              <tr>
                <td>Hobby</td>
                <td>99.9%</td>
                <td>~43 minutes / month</td>
              </tr>
              <tr>
                <td>Pro</td>
                <td>99.95%</td>
                <td>~21 minutes / month</td>
              </tr>
              <tr>
                <td>Business</td>
                <td>Up to 99.95%, customised</td>
                <td>Per signed SLA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection id="credits" title="Service credits">
        <p>If we miss the target in a given month, we credit the customer&apos;s next invoice:</p>
        <div>
          <table>
            <thead>
              <tr>
                <th>Monthly uptime</th>
                <th>Credit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>≥ target</td>
                <td>No credit</td>
              </tr>
              <tr>
                <td>99.0% – &lt; target</td>
                <td>10% of monthly fee</td>
              </tr>
              <tr>
                <td>95.0% – 98.99%</td>
                <td>25% of monthly fee</td>
              </tr>
              <tr>
                <td>&lt; 95.0%</td>
                <td>50% of monthly fee</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Credits are the sole and exclusive remedy for SLA breaches.
        </p>
      </DocSection>

      <DocSection id="claim" title="How to claim">
        <p>
          Email{" "}
          <a
            href={`mailto:${SITE.supportEmail}`}
           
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
        <ul>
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
          </DocLayout>
    </>
  );
}
