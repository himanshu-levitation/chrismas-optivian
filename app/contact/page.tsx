import Link from "next/link";
import { Cta, PageHero, Related, Section } from "@/components/ui";
import { meta } from "@/lib/seo";
import { LEGAL, SITE } from "@/lib/site";

export const metadata = meta({
  title: "Contact Us",
  description: "Talk to the Optivian team: sales and general questions, support, security reports, billing, privacy and abuse reports.",
  path: "/contact/",
});

const WAYS = [
  { title: "General and sales", body: "Questions about the platform, plans, or moving an existing app across.", email: SITE.contactEmail },
  { title: "Support", body: "Help with an account, a deploy or a bill.", email: SITE.supportEmail },
  { title: "Security", body: "Report a vulnerability. We acknowledge every report.", email: SITE.securityEmail },
  { title: "Privacy", body: "Questions or requests about your personal data.", email: SITE.privacyEmail },
  { title: "Legal", body: "Contracts, the DPA and legal notices.", email: SITE.legalEmail },
  { title: "Abuse", body: "Report content or behaviour that breaks the acceptable use policy.", email: SITE.abuseEmail },
];

export default function Contact() {
  return (
    <>
      <PageHero crumbs={[{ label: "Contact Us" }]} title={["Talk to", "a person."]} lede="Pick the address that fits. Each one reaches the people who handle that kind of question.">
        <div className="hero-ctas">
          <Cta />
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <div className="contact-grid">
            {WAYS.map((w) => (
              <div key={w.email} className="tile-card">
                <h2 style={{ fontSize: 22, fontWeight: 500, letterSpacing: "-.03em" }}>{w.title}</h2>
                <p>{w.body}</p>
                <a className="mail" href={`mailto:${w.email}`} style={{ marginTop: "auto" }}>
                  {w.email}
                </a>
              </div>
            ))}
          </div>
        </Section>
        <Section tone="mist">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">Who</span> you are dealing with.
              </h2>
            </div>
            <div className="prose">
              <p>
                Optivian is a brand name of <strong>{LEGAL.name}</strong>, the company named in the <Link href="/terms/">Terms and Conditions</Link>.
              </p>
              <p>
                {LEGAL.name}
                <br />
                {LEGAL.street}
                <br />
                {LEGAL.city}, {LEGAL.region} {LEGAL.postalCode}
                <br />
                {LEGAL.country}
              </p>
              <p>
                LLPIN: {LEGAL.llpin}
                <br />
                GSTIN: {LEGAL.gstin}
              </p>
              <p>
                Policies: <Link href="/terms/">Terms and Conditions</Link>, <Link href="/privacy/">Privacy Policy</Link>, <Link href="/cancellation-and-refund/">Cancellation and Refund</Link>, <Link href="/shipping-and-exchange/">Shipping and Exchange</Link>.
              </p>
            </div>
          </div>
        </Section>
        <Related
          tone="plain"
          links={[
            { href: "/docs/", title: "Docs", body: "The answer may already be written down." },
            { href: SITE.statusUrl, title: "Status", body: "Current state of the platform." },
            { href: "/security/", title: "Security", body: "What we guarantee, and how to report an issue." },
          ]}
        />
      </main>
    </>
  );
}
