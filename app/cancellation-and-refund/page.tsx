import Link from "next/link";
import { DocHero, DocLayout, DocSection } from "@/components/page-parts";
import { meta } from "@/lib/seo";
import { LEGAL, SITE } from "@/lib/site";

export const metadata = meta({
  title: "Cancellation and Refund Policy",
  description: "How to cancel an Optivian subscription or payment mandate, when a cancellation takes effect, and when a refund is due.",
  path: "/cancellation-and-refund/",
});

/**
 * This page restates the cancellation and refund terms already published in
 * the Terms of Service (sections 3 and 9). It adds no new commitments. If the
 * Terms change, change this page with them.
 */
const UPDATED = "2026-11-16";

export default function Page() {
  return (
    <>
      <DocHero
        eyebrow="Legal"
        meta={[["Updated", UPDATED], ["Applies to", "All plans"]]}
        title={<>Cancellation and Refund Policy</>}
        lede="How to cancel, when a cancellation takes effect, and when a refund is due. This page summarises the Terms of Service; where the two differ, the Terms apply."
      />
      <DocLayout
        updated={UPDATED}
        toc={[
          { id: "cancel", label: "1. Cancelling a subscription" },
          { id: "mandate", label: "2. Cancelling automatic payments" },
          { id: "refunds", label: "3. Refunds" },
          { id: "request", label: "4. Asking for a refund" },
          { id: "failed", label: "5. Failed payments" },
          { id: "data", label: "6. Your data after cancellation" },
          { id: "contact", label: "7. Contact" },
        ]}
      >
        <DocSection id="cancel" title="1. Cancelling a subscription">
          <p>You may cancel your subscription at any time from the Billing page of the dashboard. There is no cancellation fee.</p>
          <p>Cancellation takes effect at the end of the current billing cycle. You keep full use of the Service until then. A downgrade to a smaller plan also takes effect at the end of the current cycle.</p>
        </DocSection>

        <DocSection id="mandate" title="2. Cancelling automatic payments">
          <p>
            Recurring charges are collected through a payment mandate that you authorise, including UPI AutoPay and card mandates. You set the maximum amount when you authorise it, and we send a notice with the amount before every debit.
          </p>
          <p>You may cancel a mandate at any time from the UPI app or bank through which you authorised it, or by writing to us at the address below. Cancelling a mandate stops future automatic debits. Amounts already due for the current billing cycle remain payable.</p>
        </DocSection>

        <DocSection id="refunds" title="3. Refunds">
          <ul>
            <li>
              <strong>Monthly subscriptions</strong> are not refunded part-way through a billing cycle. If you cancel, you are not charged for the next cycle.
            </li>
            <li>
              <strong>Prepaid annual plans</strong> are refunded in proportion to the unused part of the term, less any usage-based charges already incurred.
            </li>
            <li>
              <strong>Usage-based charges</strong> for resources already consumed are not refundable.
            </li>
            <li>
              <strong>Charges made in error</strong>, such as a duplicate debit or an amount above the ceiling you authorised, are refunded in full.
            </li>
          </ul>
          <p>
            Service credits for missed availability are described in the <Link href="/sla/">Service Level Agreement</Link>.
          </p>
        </DocSection>

        <DocSection id="request" title="4. Asking for a refund">
          <p>
            Email <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a> from the address on your account, with the name of your organisation and the invoice or payment you are asking about. We reply to every request.
          </p>
          <p>An approved refund is returned to the payment method that was charged. How long it takes to appear depends on your bank or payment provider.</p>
        </DocSection>

        <DocSection id="failed" title="5. Failed payments">
          <p>
            If a renewal payment fails, we retry it over the following days and tell you each time. The schedule, and what happens to an account that stays unpaid, is set out in section 3 of the <Link href="/terms/">Terms of Service</Link>.
          </p>
        </DocSection>

        <DocSection id="data" title="6. Your data after cancellation">
          <p>After your subscription ends, your data is kept in a frozen state for 90 days, during which you may ask for an export. After 90 days it is permanently deleted, as described in section 9 of the Terms of Service.</p>
        </DocSection>

        <DocSection id="contact" title="7. Contact">
          <p>
            Questions about a charge, a cancellation or a refund: <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>, or see <Link href="/contact/">Contact Us</Link>.
          </p>
          <p>
            Optivian is a brand name of {LEGAL.name}, {LEGAL.street}, {LEGAL.city}, {LEGAL.region} {LEGAL.postalCode}, {LEGAL.country}.
          </p>
        </DocSection>
      </DocLayout>
    </>
  );
}
