import { DocumentShell, DocSection } from "@/components/layouts/document-shell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms governing your use of the Optivian deployment platform. Indian governing law, balanced commercial terms.",
  path: "/legal/terms/",
});

export default function TermsPage() {
  return (
    <DocumentShell
      eyebrow="Legal"
      title="Terms of Service"
      lead="These terms describe what we promise to you and what we ask of you. They apply when you use Optivian, whether on a free trial or a paid plan."
      lastUpdated="2026-05-09"
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Legal", path: "/legal/terms/" },
        { name: "Terms", path: "/legal/terms/" },
      ]}
      toc={[
        { id: "agreement", label: "1. The agreement" },
        { id: "account", label: "2. Your account" },
        { id: "subscription", label: "3. Subscriptions & payment" },
        { id: "your-content", label: "4. Your content" },
        { id: "use", label: "5. Acceptable use" },
        { id: "uptime", label: "6. Service availability" },
        { id: "data", label: "7. Data protection" },
        { id: "ip", label: "8. Intellectual property" },
        { id: "termination", label: "9. Suspension & termination" },
        { id: "warranty", label: "10. Disclaimers" },
        { id: "liability", label: "11. Limitation of liability" },
        { id: "indemnity", label: "12. Indemnity" },
        { id: "law", label: "13. Governing law" },
        { id: "changes", label: "14. Changes" },
        { id: "contact", label: "15. Contact" },
      ]}
    >
      <DocSection id="agreement" title="1. The agreement">
        <p>
          These Terms of Service (the &ldquo;Terms&rdquo;) form a binding agreement between you
          (&ldquo;Customer&rdquo;) and Optivian Technologies Pvt. Ltd. (&ldquo;Optivian&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;) for your use of the Optivian platform (the
          &ldquo;Service&rdquo;). By creating an account, deploying a project, or otherwise
          using the Service, you agree to these Terms.
        </p>
        <p>
          If you&apos;re using the Service on behalf of an organisation, you represent that you
          have authority to bind that organisation, and &ldquo;you&rdquo; in these Terms refers
          to both you and the organisation.
        </p>
      </DocSection>

      <DocSection id="account" title="2. Your account">
        <p>
          You must register for an account to use most features. You agree to provide accurate
          information, keep your credentials secure, and notify us promptly of any unauthorised
          use. You are responsible for activity carried out from your account.
        </p>
        <p>
          You must be at least 18 years old (or the age of majority in your jurisdiction) to
          enter this agreement. The Service is not directed at children under 13.
        </p>
      </DocSection>

      <DocSection id="subscription" title="3. Subscriptions & payment">
        <p>
          Paid plans are billed in advance, monthly or annually as selected. For Indian
          customers, prices are in INR with 18% GST applied as a separate line item; Optivian
          Technologies Pvt. Ltd.&apos;s GSTIN is shown on every invoice. International
          customers are billed in USD.
        </p>
        <p>
          Failed renewals trigger our dunning sequence (described in your billing settings):
          retry windows on day 0, day +1, day +3, day +7, then a read-only state on day +14, a
          suspension on day +30, and final deletion at day +90 if no payment is made.
        </p>
        <p>
          Usage above plan limits (CPU, memory, build minutes, egress) is metered per-second
          and added to the next invoice. Hard caps can be set in the dashboard to prevent
          surprise overages.
        </p>
        <p>
          Refunds for prepaid annual plans are pro-rated to the unused term, less any
          usage-based charges already incurred. Monthly subscriptions are non-refundable
          mid-cycle but downgrades take effect at the end of the cycle.
        </p>
      </DocSection>

      <DocSection id="your-content" title="4. Your content">
        <p>
          You retain ownership of all source code, configuration, environment variables, data,
          and any other material you upload, deploy, or generate using the Service
          (collectively, &ldquo;Customer Content&rdquo;). You grant Optivian a limited licence
          to host, run, transmit, and process Customer Content solely as necessary to provide
          the Service.
        </p>
        <p>
          You are responsible for backing up Customer Content. We perform daily encrypted
          backups of managed databases on Pro and Business plans (7-day and 30-day retention
          respectively) but you remain responsible for content stored elsewhere.
        </p>
      </DocSection>

      <DocSection id="use" title="5. Acceptable use">
        <p>
          Your use of the Service must comply with our{" "}
          <a
            href="/legal/acceptable-use/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Acceptable Use Policy
          </a>{" "}
          (&ldquo;AUP&rdquo;), which is incorporated into these Terms. We may suspend or
          terminate accounts that violate the AUP.
        </p>
      </DocSection>

      <DocSection id="uptime" title="6. Service availability">
        <p>
          We commit to the availability and credit terms set out in the{" "}
          <a
            href="/legal/sla/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Service Level Agreement
          </a>
          . Beyond those credits, we provide no warranty as to uninterrupted availability.
        </p>
      </DocSection>

      <DocSection id="data" title="7. Data protection">
        <p>
          Our handling of personal data is described in the{" "}
          <a
            href="/legal/privacy/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Privacy Policy
          </a>
          . Customers acting as data controllers and processors are subject to the{" "}
          <a
            href="/legal/dpa/"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Data Processing Agreement
          </a>
          , which forms part of these Terms.
        </p>
      </DocSection>

      <DocSection id="ip" title="8. Intellectual property">
        <p>
          Optivian and its licensors retain all right, title, and interest in the Service,
          including software, documentation, and brand. We grant you a non-exclusive,
          non-transferable licence to use the Service during your subscription term.
        </p>
        <p>
          Feedback you give us about the Service is non-confidential, and we may use it without
          obligation to you.
        </p>
      </DocSection>

      <DocSection id="termination" title="9. Suspension & termination">
        <p>
          You may cancel your subscription at any time from the dashboard; cancellation takes
          effect at the end of the current billing cycle.
        </p>
        <p>
          We may suspend or terminate your access for: (a) breach of these Terms or the AUP,
          (b) non-payment beyond the dunning timeline, (c) activity that materially threatens
          the integrity, security, or availability of the Service, or (d) where required by
          law. Where practical, we will give notice and an opportunity to cure.
        </p>
        <p>
          On termination, your data is retained in a frozen state for 90 days, during which you
          may request export. After 90 days, data is permanently deleted from our active
          systems and from backups within the next backup-rotation cycle.
        </p>
      </DocSection>

      <DocSection id="warranty" title="10. Disclaimers">
        <p>
          The Service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the
          maximum extent permitted by law, Optivian disclaims all warranties (express, implied,
          or statutory) including merchantability, fitness for a particular purpose, and
          non-infringement.
        </p>
      </DocSection>

      <DocSection id="liability" title="11. Limitation of liability">
        <p>
          To the maximum extent permitted by law, neither party will be liable for indirect,
          incidental, special, consequential or punitive damages, or for lost profits, revenue,
          or data.
        </p>
        <p>
          Each party&apos;s total aggregate liability arising out of or related to these Terms
          will not exceed the amounts paid by the Customer to Optivian under these Terms in the
          twelve months preceding the event giving rise to the claim. This limitation does not
          apply to: (a) breaches of the AUP causing harm to other customers, (b) infringement
          of intellectual-property rights, (c) confidentiality breaches, (d) indemnification
          obligations, or (e) liability that cannot be limited by law.
        </p>
      </DocSection>

      <DocSection id="indemnity" title="12. Indemnity">
        <p>
          You agree to defend, indemnify, and hold Optivian harmless from any claim by a third
          party arising out of (a) your Customer Content, (b) your violation of these Terms or
          the AUP, or (c) your violation of applicable law. Optivian will indemnify you against
          third-party claims that the Service, used in accordance with these Terms, infringes
          their intellectual-property rights.
        </p>
      </DocSection>

      <DocSection id="law" title="13. Governing law">
        <p>
          These Terms are governed by the laws of India. Any dispute will be resolved by the
          courts of Bengaluru, Karnataka, India, except that either party may seek injunctive
          relief in any court of competent jurisdiction to protect its intellectual property.
        </p>
        <p>
          Customers domiciled in the EU, UK, or other jurisdictions whose mandatory consumer
          protections cannot be waived retain the protections of those laws to the extent
          required.
        </p>
      </DocSection>

      <DocSection id="changes" title="14. Changes">
        <p>
          We may update these Terms from time to time. Material changes will be notified at
          least 30 days in advance to your billing-contact email and posted on this page. Your
          continued use of the Service after the effective date constitutes acceptance.
        </p>
      </DocSection>

      <DocSection id="contact" title="15. Contact">
        <p>
          Questions about these Terms? Email{" "}
          <a
            href={`mailto:${SITE.legalEmail}`}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            {SITE.legalEmail}
          </a>
          .
        </p>
      </DocSection>
    </DocumentShell>
  );
}
