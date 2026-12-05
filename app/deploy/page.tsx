import Link from "next/link";
import { Btn, Code, Cta, PageHero, Related, SecHead, Section } from "@/components/ui";
import { GUIDES } from "@/lib/guides";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Deploy guides: Next.js, Node.js, Python, Docker Compose and more",
  description:
    "Step-by-step guides for deploying to Optivian: Next.js, Node.js, Python, any Dockerfile, Docker Compose, static sites, and deploying from an AI agent.",
  path: "/deploy/",
});

export default function DeployIndex() {
  return (
    <>
      <PageHero crumbs={[{ label: "Deploy guides" }]} title={["Pick your stack.", "Ship it today."]} lede="Each guide has a working Dockerfile and the exact commands. Most take three steps.">
        <div className="hero-ctas">
          <Cta />
          <Btn href="/docs/" variant="ghost">
            Read the docs
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <SecHead solo title={<><span className="q">A guide for</span> each way in.</>} />
          <div className="grid-3">
            {GUIDES.map((g) => (
              <Link key={g.slug} href={`/deploy/${g.slug}/`} className="tile-card">
                <span className="kind">{g.short}</span>
                <h2 style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-.035em", lineHeight: 1.15 }}>{g.h1.join(" ")}</h2>
                <p>{g.lede}</p>
                <span className="go">Open the guide</span>
              </Link>
            ))}
          </div>
        </Section>
        <Section tone="dark">
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">Every guide ends</span> the same way.
              </h2>
              <p className="sub">Three commands from a folder on your machine to a live URL with TLS.</p>
            </div>
            <Code>{"$ npm install -g @optivian/cli\n$ optivian login\n$ optivian up --wait"}</Code>
          </div>
        </Section>
        <Related
          links={[
            { href: "/templates/", title: "Starter stacks", body: "Common combinations of services, each with a guide." },
            { href: "/platform/", title: "The platform", body: "What a project can hold: six services, one bill." },
            { href: "/docs/#cli", title: "CLI reference", body: "Every command, with its flags." },
          ]}
        />
      </main>
    </>
  );
}
