import Link from "next/link";
import { Btn, Cta, PageHero, Related, SecHead, Section } from "@/components/ui";
import { STACKS } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Starter stacks: common backends, each with a deploy guide",
  description:
    "Next.js with Postgres, a Node.js API with Redis, FastAPI or Django, a Docker Compose app, any Dockerfile, or a static site. Pick a stack and follow its guide.",
  path: "/templates/",
});

export default function Templates() {
  return (
    <>
      <PageHero crumbs={[{ label: "Starter stacks" }]} title={["Start from a stack", "you already know."]} lede="Six common shapes for a backend. Each one lists the services it uses and links to the guide that deploys it.">
        <div className="hero-ctas">
          <Cta />
          <Btn href="/deploy/" variant="ghost">
            All deploy guides
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <SecHead solo title={<><span className="q">Pick the one</span> closest to yours.</>} />
          <div className="grid-3">
            {STACKS.map((s) => (
              <Link key={s.name} href={s.href} className="tile-card">
                <span className="kind">{s.kind}</span>
                <h2 style={{ fontSize: 24, fontWeight: 500, letterSpacing: "-.03em", lineHeight: 1.2 }}>{s.name}</h2>
                <p>{s.blurb}</p>
                <div className="chips">
                  {s.includes.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
                <span className="go">Open the guide</span>
              </Link>
            ))}
          </div>
        </Section>
        <Related
          links={[
            { href: "/platform/", title: "The platform", body: "What each service in a stack does." },
            { href: "/docs/", title: "Docs", body: "Quickstart, environment variables, domains and the CLI." },
            { href: "/pricing/", title: "Pricing", body: "Published rates, no per-seat charges, a ceiling you set." },
          ]}
        />
      </main>
    </>
  );
}
