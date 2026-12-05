import { Btn, Faq, PageHero, Related, Section } from "@/components/ui";
import { meta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = meta({
  title: "Security: isolated apps, scoped secrets, secure defaults",
  description:
    "What Optivian guarantees about your apps and data: isolation from other customers, encrypted and scoped secrets, enforced TLS, non-root containers, and how to report a vulnerability.",
  path: "/security/",
});

/** Outcomes only: no mechanisms, no topology, nothing that has not shipped (ADR 0062 §4). */
const GUARANTEES = [
  { title: "Your app is isolated", body: "Your app runs isolated from every other customer's. Another customer's service cannot reach yours." },
  { title: "Your secrets are yours alone", body: "Secrets are encrypted at rest and scoped to your own app. They never appear in logs." },
  { title: "TLS is not optional", body: "Traffic to your app is served over TLS. Certificates for your domains are issued and renewed for you." },
  { title: "Nothing is public by accident", body: "A service or database is reachable from outside only when you publish it." },
  { title: "Containers run without root", body: "Every container runs as a non-root user, with CPU and memory limits." },
  { title: "Access is scoped", body: "Tokens for scripts, CI and AI agents can deploy and read logs without being able to delete things or read secret values." },
  { title: "Changes are attributed", body: "Organization roles decide who can change projects and services, and changes are recorded against who made them." },
  { title: "You can leave", body: "No proprietary runtime. Your Dockerfile and your Postgres dump work anywhere." },
];

const FAQS = [
  { q: "Isn't putting everything on one vendor riskier?", a: "Not when you can leave. There is no proprietary runtime and no custom framework: your Dockerfile and your Postgres dump work anywhere. While you stay, your app runs isolated from every other customer's, and your secrets are encrypted and scoped to your app alone." },
  { q: "How do I report a vulnerability?", a: `Email ${SITE.securityEmail} with the details and steps to reproduce. We acknowledge reports and keep you updated. Please give us reasonable time to fix an issue before disclosing it.` },
  { q: "Do you have a data processing agreement?", a: "Yes. The DPA is published on this site, alongside the privacy policy and the terms." },
];

export default function Security() {
  return (
    <>
      <PageHero crumbs={[{ label: "Security" }]} title={["Hardened before you", "configure anything."]} lede="Every app arrives with the same defaults. These are the outcomes we stand behind today.">
        <div className="hero-ctas">
          <Btn href={`mailto:${SITE.securityEmail}`}>Report a vulnerability</Btn>
          <Btn href="/dpa/" variant="ghost">
            Read the DPA
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">What you can</span> rely on.
              </h2>
              <p className="sub">No configuration is needed to get any of these. They are how the platform behaves for every app.</p>
            </div>
            <ul className="points">
              {GUARANTEES.map((g) => (
                <li key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
        <Section tone="dark" id="disclosure">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">Found something?</span> Tell us.
              </h2>
            </div>
            <div>
              <p className="sub" style={{ maxWidth: "38em" }}>
                Email <a href={`mailto:${SITE.securityEmail}`} style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 4 }}>{SITE.securityEmail}</a> with the details and the steps to reproduce. We acknowledge every report and keep you updated while we work on it. Please give us reasonable time to fix an issue before you disclose it publicly.
              </p>
            </div>
          </div>
        </Section>
        <Faq items={FAQS} title={["Questions about", "security."]} />
        <Related
          links={[
            { href: "/privacy/", title: "Privacy policy", body: "What we collect and why." },
            { href: "/dpa/", title: "Data processing agreement", body: "The terms for processing your data." },
            { href: "/platform/", title: "The platform", body: "What these defaults apply to." },
          ]}
        />
      </main>
    </>
  );
}
