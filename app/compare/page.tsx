import Link from "next/link";
import { Btn, Cta, PageHero, Related, SecHead, Section } from "@/components/ui";
import { CHECKED, COMPETITORS } from "@/lib/compare";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Compare Optivian with Vercel, Railway, Render and Heroku",
  description:
    "Factual, dated comparisons of what Optivian and other platforms each include: containers, databases, storage, alerts, seat charges, bandwidth and spending limits.",
  path: "/compare/",
});

const SIGNS = [
  "You have more API keys than engineers.",
  "Your infrastructure doc is a list of logins.",
  "During an outage you check four status pages before you check your own code.",
  "Adding a queue means a new signup, a new SDK, new keys and a new dashboard.",
];

export default function CompareIndex() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Compare" }]}
        title={["What each platform", "includes."]}
        lede="These pages state what is present on each side, with a link to the other platform's own page for every row. They do not hand out verdicts."
      >
        <div className="hero-ctas">
          <Cta />
          <Btn href="/platform/" variant="ghost">
            See the platform
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <SecHead solo title={<><span className="q">Side by side,</span> row by row.</>} lede={`Last checked ${CHECKED}.`} />
          <div className="grid-2">
            {COMPETITORS.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}/`} className="tile-card">
                <span className="kind">Comparison</span>
                <h2 style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-.035em", lineHeight: 1.15 }}>Optivian and {c.name}</h2>
                <p>{c.about}</p>
                <span className="go">Open the comparison</span>
              </Link>
            ))}
          </div>
        </Section>
        <Section tone="dark">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">The real comparison is</span> the bolt-on stack.
              </h2>
              <p className="sub">Most teams are not choosing between two platforms. They are running five to ten vendors at once. You can tell when:</p>
            </div>
            <ul className="signs" style={{ marginTop: 0, gridTemplateColumns: "minmax(0,1fr)" }}>
              {SIGNS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </Section>
        <Related
          links={[
            { href: "/blog/your-backend-breaks-at-the-seams/", title: "Why seams matter", body: "Where outages actually start in a multi-vendor backend." },
            { href: "/pricing/", title: "Pricing", body: "Published rates, no per-seat charges, a ceiling you set." },
            { href: "/deploy/", title: "Deploy guides", body: "Move an existing app across in an afternoon." },
          ]}
        />
      </main>
    </>
  );
}
