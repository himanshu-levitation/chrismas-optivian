import Link from "next/link";
import { DocHero, DocLayout, DocSection } from "@/components/page-parts";
import { meta } from "@/lib/seo";
import { LEGAL, SITE } from "@/lib/site";

export const metadata = meta({
  title: "Shipping and Exchange Policy",
  description: "Optivian is a software service delivered online. Nothing is shipped, and there are no physical goods to return or exchange.",
  path: "/shipping-and-exchange/",
});

const UPDATED = "2026-11-16";

export default function Page() {
  return (
    <>
      <DocHero
        eyebrow="Legal"
        meta={[["Updated", UPDATED], ["Applies to", "All plans"]]}
        title={<>Shipping and Exchange Policy</>}
        lede="Optivian is a software service delivered over the internet. We do not sell or ship physical goods."
      />
      <DocLayout
        updated={UPDATED}
        toc={[
          { id: "delivery", label: "1. How the service is delivered" },
          { id: "shipping", label: "2. Shipping" },
          { id: "exchange", label: "3. Returns and exchanges" },
          { id: "changes", label: "4. Changing your plan" },
          { id: "contact", label: "5. Contact" },
        ]}
      >
        <DocSection id="delivery" title="1. How the service is delivered">
          <p>
            Optivian is a hosted platform for deploying and running applications. It is delivered entirely online: you use it through the dashboard at <a href={`https://${SITE.appHost}`}>{SITE.appHost}</a>, the command-line tool and the API.
          </p>
          <p>Access to a paid plan is provided through your account once your subscription is active. Nothing is sent to a postal address.</p>
        </DocSection>

        <DocSection id="shipping" title="2. Shipping">
          <p>There is no shipping. We do not sell physical products, so there are no shipping charges, delivery times or delivery areas.</p>
        </DocSection>

        <DocSection id="exchange" title="3. Returns and exchanges">
          <p>
            Because nothing physical is supplied, there is nothing to return or exchange. If the Service is not what you expected, you can cancel at any time. See the <Link href="/cancellation-and-refund/">Cancellation and Refund Policy</Link> for when a cancellation takes effect and when a refund is due.
          </p>
        </DocSection>

        <DocSection id="changes" title="4. Changing your plan">
          <p>You can move to a different plan from the Billing page of the dashboard. A downgrade takes effect at the end of the current billing cycle.</p>
        </DocSection>

        <DocSection id="contact" title="5. Contact">
          <p>
            Questions about access to your account or your plan: <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>, or see <Link href="/contact/">Contact Us</Link>.
          </p>
          <p>
            Optivian is a brand name of {LEGAL.name}, {LEGAL.street}, {LEGAL.city}, {LEGAL.region} {LEGAL.postalCode}, {LEGAL.country}.
          </p>
        </DocSection>
      </DocLayout>
    </>
  );
}
