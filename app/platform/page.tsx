import Link from "next/link";
import { Glyph } from "@/components/mark";
import { Btn, Code, Cta, Faq, PageHero, Pill, Related, SecHead, Section } from "@/components/ui";
import { SECURITY_OUTCOMES } from "@/lib/content";
import { meta } from "@/lib/seo";
import { SERVICES } from "@/lib/services";

export const metadata = meta({
  title: "Platform: six backend services in one project",
  description:
    "Compute, database, cache, queue, storage and monitoring in one Optivian project, on one bill, with one timeline. See what each service does and its current status.",
  path: "/platform/",
});

const HOW = [
  { title: "You push", body: "Connect a GitHub repository, or deploy the folder you are in from the CLI. A Dockerfile, a Compose file, an image or a static site." },
  { title: "We build and run it", body: "The build runs, the service starts, and traffic reaches it over TLS on a URL you can share." },
  { title: "You add what it needs", body: "Postgres, Redis and object storage are added to the same project, not signed up for somewhere else." },
  { title: "You are told when it breaks", body: "Logs, metrics and alerts are already on, because the platform is already underneath the app." },
];

const FAQS = [
  { q: "What does GA, Beta and Coming mean?", a: "GA is generally available. Beta is available and in use while it is still being extended. Coming is being built and cannot be used yet. A badge changes only when the service does." },
  { q: "Do I have to use all six services?", a: "No. Start with Compute and add the others when the app needs them." },
  { q: "Is there a proprietary runtime or SDK?", a: "No. Apps run as standard containers and databases are standard engines, so what runs here runs elsewhere." },
  { q: "Can a team share a project?", a: "Yes. Team members are not charged per seat, and organization roles decide who can change what." },
];

export default function Platform() {
  return (
    <>
      <PageHero crumbs={[{ label: "Platform" }]} title={["Six services.", "One project."]} lede="Everything a backend needs, in one place: where it runs, where its data lives, and how you find out something is wrong.">
        <div className="hero-ctas">
          <Cta />
          <Btn href="/pricing/" variant="ghost">
            See pricing
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <SecHead title={<><span className="q">What is in</span> the project.</>} lede="Each service replaces a vendor you would otherwise sign up for separately. The badge is its status today." />
          <div className="grid-3">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/platform/${s.slug}/`} className="tile-card">
                <div className="row">
                  <Glyph name={s.slug} className="glyph-static glyph-ink" />
                  <Pill status={s.status} />
                </div>
                <h3>{s.name}</h3>
                <p>{s.job}</p>
                <span className="go">More on {s.name}</span>
              </Link>
            ))}
          </div>
        </Section>

        <Section tone="dark">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">How it works,</span> start to finish.
              </h2>
              <div style={{ marginTop: 32 }}>
                <Code label="Deploy the folder you are in">{"$ npm install -g @optivian/cli\n$ optivian login\n$ optivian up --wait"}</Code>
              </div>
            </div>
            <ol className="steps">
              {HOW.map((h) => (
                <li key={h.title}>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section tone="mist">
          <div className="split">
            <div>
              <h2 className="h">Hardened before you configure anything.</h2>
              <div className="hero-ctas">
                <Btn href="/security/" variant="ghost">
                  Security in full
                </Btn>
              </div>
            </div>
            <ul className="points">
              {SECURITY_OUTCOMES.map((s) => (
                <li key={s}>
                  <p style={{ color: "var(--ink)", fontSize: 19 }}>{s}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Faq items={FAQS} title={["About", "the platform."]} />
        <Related
          links={[
            { href: "/deploy/", title: "Deploy guides", body: "Next.js, Node.js, Python, Compose, any Dockerfile." },
            { href: "/pricing/", title: "Pricing", body: "Published rates, no per-seat charges, a ceiling you set." },
            { href: "/compare/", title: "Compare", body: "What Optivian and other platforms each include." },
          ]}
        />
      </main>
    </>
  );
}
