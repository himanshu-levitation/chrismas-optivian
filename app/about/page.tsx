import { Btn, Cta, PageHero, Related, Section } from "@/components/ui";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "About: why Optivian exists",
  description: "Optivian exists to collapse the five to ten vendors behind a modern backend into one platform, one bill and one timeline.",
  path: "/about/",
});

const SIGNS = [
  "You have more API keys than engineers.",
  "Your infrastructure doc is a list of logins.",
  "During an outage you check four status pages before you check your own code.",
  "Adding a queue means a new signup, a new SDK, new keys and a new dashboard.",
];

const HOLD = [
  { title: "No invented facts", body: "No made-up customers, numbers or benchmarks. If we cannot check a claim, we do not publish it." },
  { title: "Status in the open", body: "Every service carries a GA, Beta or Coming badge. A badge changes only when the service does, and the changelog records the date." },
  { title: "No surprise on the bill", body: "Published rates, no per-seat charges, a ceiling you set and a notice before every debit." },
  { title: "The exit stays open", body: "No proprietary runtime. Your Dockerfile and your Postgres dump work anywhere." },
];

export default function About() {
  return (
    <>
      <PageHero crumbs={[{ label: "About" }]} title={["The enemy is", "vendor sprawl."]} lede="Optivian is one platform for your whole backend: compute, database, cache, queue, storage and monitoring, deployed with one git push.">
        <div className="hero-ctas">
          <Cta />
          <Btn href="/contact/" variant="ghost">
            Contact us
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">Why</span> we exist.
              </h2>
            </div>
            <div className="prose">
              <p>
                The default modern backend is assembled from five to ten specialist vendors: hosting, a database, a cache, a queue, object storage, error tracking, metrics. Each one is good. Together they are a part-time job nobody was hired for.
              </p>
              <p>We call that assembly the bolt-on stack. You can tell you are running one when:</p>
              <ul>
                {SIGNS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p>
                Your stack does not break inside a service. It breaks at the seams between them: the key that expired, the webhook that failed quietly, the variable that existed in one dashboard and not another.
              </p>
              <p>Optivian exists to collapse that into one platform, one bill and one timeline.</p>
            </div>
          </div>
        </Section>
        <Section tone="dark">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">Where this</span> is going.
              </h2>
            </div>
            <p className="h" style={{ fontSize: "clamp(28px,3.4vw,48px)", lineHeight: 1.08, maxWidth: "18em" }}>
              Starting a backend will mean one import, not seven signups.
            </p>
          </div>
        </Section>
        <Section tone="mist">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">What we</span> hold ourselves to.
              </h2>
            </div>
            <ul className="points">
              {HOLD.map((h) => (
                <li key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
        <Related
          tone="plain"
          links={[
            { href: "/platform/", title: "The platform", body: "Six services in one project." },
            { href: "/blog/your-backend-breaks-at-the-seams/", title: "Your backend breaks at the seams", body: "The longer version of the argument." },
            { href: "/changelog/", title: "Changelog", body: "What shipped, with dates." },
          ]}
        />
      </main>
    </>
  );
}
