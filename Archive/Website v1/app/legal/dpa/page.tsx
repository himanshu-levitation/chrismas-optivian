import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Data Processing Agreement",
  description:
    "Optivian's Data Processing Agreement, GDPR-compliant for EU customers, DPDPA-aligned for India. Sign electronically.",
  path: "/legal/dpa/",
});

export default function DpaPage() {
  return (
    <DocumentShell
      eyebrow="Legal"
      title="Data Processing Agreement"
      lead="The agreement that applies when Optivian processes personal data on your behalf as a data processor — GDPR-compliant, DPDPA-aligned."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Legal", path: "/legal/terms/" },
        { name: "DPA", path: "/legal/dpa/" },
      ]}
      toc={[
        { id: "scope", label: "1. Scope" },
        { id: "definitions", label: "2. Definitions" },
        { id: "subject", label: "3. Subject matter" },
        { id: "obligations", label: "4. Optivian obligations" },
        { id: "subprocessors", label: "5. Sub-processors" },
        { id: "security", label: "6. Security measures" },
        { id: "transfers", label: "7. International transfers" },
        { id: "rights", label: "8. Data-subject rights" },
        { id: "incidents", label: "9. Incident notification" },
        { id: "audits", label: "10. Audits" },
        { id: "deletion", label: "11. Return & deletion" },
        { id: "liability", label: "12. Liability" },
      ]}
    >
      <DocSection id="scope" title="1. Scope">
        <p>
          This Data Processing Agreement (&ldquo;DPA&rdquo;) supplements the{" "}
          <a
            href="/legal/terms/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Terms of Service
          </a>{" "}
          when, and to the extent that, Optivian processes Personal Data on the Customer&apos;s
          behalf in providing the Service. The Customer is the data <strong>controller</strong>
          {" "}and Optivian is the <strong>processor</strong>.
        </p>
        <p>
          Customers may execute this DPA by accepting it electronically through the Customer
          dashboard or by signing the PDF version available on request.
        </p>
      </DocSection>

      <DocSection id="definitions" title="2. Definitions">
        <p>
          Capitalised terms not defined here have the meaning given in the Terms of Service or
          in the GDPR / DPDPA, as applicable. &ldquo;Personal Data&rdquo;, &ldquo;Processing&rdquo;,
          &ldquo;Data Subject&rdquo;, &ldquo;Sub-processor&rdquo; and &ldquo;Supervisory
          Authority&rdquo; have the meanings given in the GDPR.
        </p>
      </DocSection>

      <DocSection id="subject" title="3. Subject matter, duration, and nature of processing">
        <p>
          <strong>Subject matter:</strong> Optivian provides a multi-tenant deployment
          platform. Personal Data is processed only as required to provide the Service.
        </p>
        <p>
          <strong>Duration:</strong> The DPA applies for the duration of the Customer&apos;s
          subscription, plus the post-termination retention period described in section 11.
        </p>
        <p>
          <strong>Nature and purpose:</strong> Hosting, transmission, storage, backup, logging,
          metering, billing, and support relating to the Service.
        </p>
        <p>
          <strong>Categories of data subjects:</strong> Customer&apos;s end-users, employees,
          contractors, and any other natural persons whose Personal Data the Customer
          processes through the Service.
        </p>
        <p>
          <strong>Categories of personal data:</strong> Determined by the Customer; typically
          includes identifiers (email, account ID), authentication data, and any business or
          technical data the Customer chooses to host.
        </p>
      </DocSection>

      <DocSection id="obligations" title="4. Optivian's obligations">
        <p>Optivian will:</p>
        <ul className="list-disc pl-6 flex flex-col gap-1.5">
          <li>Process Personal Data only on the Customer&apos;s documented instructions</li>
          <li>Ensure that personnel authorised to process Personal Data are bound by confidentiality</li>
          <li>Implement appropriate technical and organisational measures (section 6)</li>
          <li>Make available all information necessary to demonstrate compliance with this DPA</li>
          <li>Notify the Customer if an instruction infringes the GDPR or DPDPA</li>
        </ul>
      </DocSection>

      <DocSection id="subprocessors" title="5. Sub-processors">
        <p>
          The Customer authorises Optivian to engage the sub-processors listed at{" "}
          <a
            href="/trust/sub-processors/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            /trust/sub-processors/
          </a>
          . When Optivian engages a new sub-processor, it gives the Customer at least 30 days&apos;
          notice via the Customer&apos;s billing-contact email.
        </p>
        <p>
          The Customer may object on reasonable grounds within 14 days of notice. If
          Optivian cannot offer a path that meets the objection, the Customer may terminate the
          affected service with a pro-rated refund of unused fees.
        </p>
        <p>
          Optivian remains liable for the acts and omissions of its sub-processors as if they
          were its own.
        </p>
      </DocSection>

      <DocSection id="security" title="6. Security measures">
        <p>
          Optivian implements the technical and organisational measures described on the{" "}
          <a
            href="/trust/security/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Security architecture page
          </a>
          , including encryption at rest, mTLS in transit, key isolation for customer secrets,
          audit logging, and vulnerability management.
        </p>
      </DocSection>

      <DocSection id="transfers" title="7. International transfers">
        <p>
          Where Personal Data is transferred from the EU/UK to a country without an adequacy
          decision, the parties rely on the Standard Contractual Clauses (SCCs) adopted by the
          European Commission, which are incorporated into this DPA by reference. The
          UK Addendum applies to transfers from the United Kingdom.
        </p>
        <p>
          For transfers from India, the parties will comply with the DPDPA and any subordinate
          rules in force at the time of transfer.
        </p>
      </DocSection>

      <DocSection id="rights" title="8. Data-subject rights">
        <p>
          Optivian will, taking into account the nature of the processing, provide reasonable
          assistance to the Customer in fulfilling its obligation to respond to data-subject
          requests for access, rectification, erasure, restriction, portability, and objection.
        </p>
        <p>
          If a data subject contacts Optivian directly with a request, Optivian will redirect
          them to the Customer without responding substantively, unless legally required.
        </p>
      </DocSection>

      <DocSection id="incidents" title="9. Personal-data incident notification">
        <p>
          Optivian will notify the Customer of any confirmed Personal Data breach without undue
          delay, and in any event within 72 hours of becoming aware. Notifications include, to
          the extent then known, the nature of the breach, the categories of Personal Data
          affected, the likely consequences, and the measures taken or proposed.
        </p>
      </DocSection>

      <DocSection id="audits" title="10. Audits">
        <p>
          Optivian makes available the documentation reasonably necessary to demonstrate
          compliance with this DPA, including the Security architecture page, current
          sub-processor list, and (when available) third-party audit reports such as SOC 2.
        </p>
        <p>
          On reasonable notice, no more than once per year, the Customer may, at its own cost,
          conduct a documentation-based audit of Optivian&apos;s compliance with this DPA. On-site
          audits are permitted only on Business contracts and subject to confidentiality and
          scheduling constraints.
        </p>
      </DocSection>

      <DocSection id="deletion" title="11. Return & deletion">
        <p>
          On termination of the underlying Service, Optivian will, at the Customer&apos;s
          choice, return or delete all Personal Data within the post-termination retention
          period described in the Terms (90 days), subject to any retention required by
          applicable law (for example tax records).
        </p>
      </DocSection>

      <DocSection id="liability" title="12. Liability">
        <p>
          The liability provisions of the Terms of Service apply to this DPA, and any liability
          incurred under this DPA counts toward the aggregate cap in the Terms.
        </p>
      </DocSection>
    </DocumentShell>
  );
}
