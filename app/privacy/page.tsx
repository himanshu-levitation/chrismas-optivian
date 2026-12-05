import type { Metadata } from "next";
import { DocHero, DocLayout, DocSection } from "@/components/page-parts";
import { LEGAL, SITE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy/" },
  title: "Privacy Policy",
  description: "How Optivian collects, uses, stores, and protects personal data. GDPR-compliant for EU customers, DPDPA-compliant for Indian customers.",
};

export default function Page() {
  return (
    <>
      <DocHero eyebrow="Legal" meta={[["Updated", "2026-11-16"], ["Questions", <a key="Questions" href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>]]} title={<>Privacy Policy</>} lede="What we collect, how we use it, who we share it with, and the rights you have over your personal data." />
      <DocLayout updated="2026-11-16" toc={[
        { id: "scope", label: "1. Scope" },
        { id: "what-we-collect", label: "2. What we collect" },
        { id: "how-we-use", label: "3. How we use it" },
        { id: "lawful-basis", label: "4. Lawful basis" },
        { id: "sharing", label: "5. Who we share it with" },
        { id: "transfers", label: "6. International transfers" },
        { id: "retention", label: "7. Retention" },
        { id: "rights", label: "8. Your rights" },
        { id: "security", label: "9. Security" },
        { id: "children", label: "10. Children" },
        { id: "changes", label: "11. Changes" },
        { id: "contact", label: "12. Contact" },
      ]}>
      <DocSection id="scope" title="1. Scope">
        <p>
          This Privacy Policy explains how Levitation Infotech LLP, which operates under the
          brand name Optivian (&ldquo;Optivian&rdquo;),
          handles personal data when you visit our website, sign up for an account, or use
          the Service. It applies globally and is designed to comply with the EU GDPR, the UK
          GDPR, and India&apos;s Digital Personal Data Protection Act 2023 (DPDPA).
        </p>
        <p>
          When we process personal data on behalf of customers running their own apps on
          Optivian, our role is that of a data <strong>processor</strong> and the customer is
          the data <strong>controller</strong>. That relationship is governed by our{" "}
          <a
            href="/dpa/"
           
          >
            Data Processing Agreement
          </a>
          .
        </p>
      </DocSection>

      <DocSection id="what-we-collect" title="2. What we collect">
        <p>We collect the following categories of personal data:</p>
        <ul>
          <li>
            <strong>Account data:</strong> name, email address, OAuth identity (GitHub, Google),
            organisation name, profile photo (if provided).
          </li>
          <li>
            <strong>Billing data:</strong> billing address, tax ID where applicable, payment
            method tokens (we never store full card numbers; our payment processor does, as a
            PCI-DSS Level 1 processor).
          </li>
          <li>
            <strong>Usage data:</strong> deployment events, build logs, error reports, feature
            interactions, IP address, browser/agent string.
          </li>
          <li>
            <strong>Support data:</strong> the contents of any support requests you send us,
            including any attachments.
          </li>
          <li>
            <strong>Cookies & similar:</strong> this website sets no tracking or advertising cookies and stores nothing in your browser. Our analytics tool keeps a visit identifier in page memory only, which disappears when you close the tab, and records how pages are used (including anonymised session recordings with every form field hidden) so we can improve the site. The dashboard uses essential cookies to keep you signed in, and stores a first-party analytics identifier in your browser so we can see how the product is used and fix what gets in your way. Form inputs, secrets, logs and terminal output are never recorded.
          </li>
        </ul>
      </DocSection>

      <DocSection id="how-we-use" title="3. How we use it">
        <p>We use personal data to:</p>
        <ul>
          <li>Provide and operate the Service (authenticate, deploy, bill, support)</li>
          <li>Send transactional email (account confirmation, billing notifications, security alerts)</li>
          <li>Detect, prevent, and respond to abuse, fraud, and security incidents</li>
          <li>Comply with legal and regulatory obligations (tax, audit, court orders)</li>
          <li>Improve the Service (debugging, capacity planning, research) using aggregated or pseudonymised data wherever feasible</li>
          <li>Send product updates and marketing — only with your consent and where you can opt out at any time</li>
        </ul>
      </DocSection>

      <DocSection id="lawful-basis" title="4. Lawful basis (GDPR / DPDPA)">
        <p>
          For EU/UK customers under GDPR, our lawful bases are: (a) contract performance for
          providing the Service; (b) legitimate interests for security, fraud prevention, and
          product improvement; (c) consent for marketing emails and non-essential cookies; and
          (d) legal obligation for tax and statutory record-keeping.
        </p>
        <p>
          For Indian customers under DPDPA, our processing is based on consent and contract
          performance. You can withdraw consent at any time, subject to the processing required
          to deliver the contracted Service.
        </p>
      </DocSection>

      <DocSection id="sharing" title="5. Who we share it with">
        <p>
          We share personal data only with the sub-processors on our current sub-processor list, available on request from{" "}
          <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>
          , and only to the extent necessary for them to perform their stated function. We do
          not sell personal data, ever.
        </p>
        <p>
          We may disclose data when legally compelled (a court order, lawful regulatory
          request) or to protect our rights, property, or safety. Where legally allowed, we
          notify the affected customer before disclosing.
        </p>
      </DocSection>

      <DocSection id="transfers" title="6. International transfers">
        <p>
          Personal data is processed in the European Union, India, and (for global routing) by
          our edge network provider. Transfers from the EU/UK to non-adequate
          jurisdictions are protected by Standard Contractual Clauses where required.
          DPDPA-relevant transfers respect the rules in force as the law&apos;s implementation
          rolls out.
        </p>
      </DocSection>

      <DocSection id="retention" title="7. Retention">
        <p>
          We retain personal data only as long as needed for the purpose for which it was
          collected. Account data is kept for the life of the account. After account deletion,
          data is retained in a frozen state for 90 days (to allow recovery), then permanently
          deleted from active systems. Backups are rotated within their retention windows (7
          days on Pro, 30 days on Business, custom on enterprise contracts).
        </p>
        <p>
          Tax and statutory records are retained for the longer of (a) 8 years from generation
          (applicable tax law) or (b) the period required by other applicable law.
        </p>
      </DocSection>

      <DocSection id="rights" title="8. Your rights">
        <p>
          Depending on your jurisdiction, you may have rights to: access your data, correct
          inaccuracies, delete your data, restrict processing, object to processing, port your
          data to another service, and withdraw consent. Contact{" "}
          <a
            href={`mailto:${SITE.privacyEmail}`}
           
          >
            {SITE.privacyEmail}
          </a>{" "}
          to exercise any of these rights. We will respond within 30 days.
        </p>
        <p>
          You also have the right to lodge a complaint with a supervisory authority — your
          local data-protection regulator in the EU/UK, or the Data Protection Board in India
          once it&apos;s constituted under the DPDPA.
        </p>
      </DocSection>

      <DocSection id="security" title="9. Security">
        <p>
          The technical and organisational measures we apply to protect personal data are
          described on our{" "}
          <a
            href="/security/"
           
          >
            Security architecture page
          </a>
          . They include encryption at rest, mTLS in transit, audit logging, and isolated
          customer-secret handling.
        </p>
      </DocSection>

      <DocSection id="children" title="10. Children">
        <p>
          The Service is not directed to children under 13 (or under 16 in jurisdictions where
          that is the consent age), and we do not knowingly collect personal data from
          children. If you believe a child has provided us with data, contact us and we will
          delete it.
        </p>
      </DocSection>

      <DocSection id="changes" title="11. Changes">
        <p>
          We may update this Policy. Material changes will be notified to your billing-contact
          email at least 30 days before they take effect.
        </p>
      </DocSection>

      <DocSection id="contact" title="12. Contact">
        <p>
          Privacy questions, complaints, or rights requests:{" "}
          <a
            href={`mailto:${SITE.privacyEmail}`}
           
          >
            {SITE.privacyEmail}
          </a>
          .
        </p>
        <p>
          Data Controller: {LEGAL.name}
          <br />
          LLPIN: {LEGAL.llpin}
          <br />
          GSTIN: {LEGAL.gstin}
          <br />
          Registered Address: {LEGAL.street}, {LEGAL.city}, {LEGAL.region}, {LEGAL.country} - {LEGAL.postalCode}
        </p>
      </DocSection>
          </DocLayout>
    </>
  );
}
