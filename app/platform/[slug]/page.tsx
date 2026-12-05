import Link from "next/link";
import { notFound } from "next/navigation";
import { Glyph } from "@/components/mark";
import { Btn, Code, Cta, Faq, JsonLd, PageHero, Pill, SecHead, Section } from "@/components/ui";
import { guideBySlug } from "@/lib/guides";
import { abs, meta } from "@/lib/seo";
import { SERVICES, serviceBySlug } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  return meta({ title: s.metaTitle, description: s.metaDescription, path: `/platform/${s.slug}/` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  const guides = s.guides.map(guideBySlug).filter((g) => g !== undefined);

  return (
    <>
      <PageHero crumbs={[{ label: "Platform", href: "/platform/" }, { label: s.name }]} title={s.h1} lede={s.lede}>
        <div className="hero-meta">
          <Pill status={s.status} />
          <span>Instead of {s.instead}</span>
        </div>
        <div className="hero-ctas">
          <Cta />
          <Btn href="/docs/" variant="ghost">
            Read the docs
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">What you get</span> with {s.name}.
              </h2>
              {s.snippet ? (
                <div style={{ marginTop: 32 }}>
                  <Code label={s.snippet.label}>{s.snippet.code}</Code>
                </div>
              ) : null}
            </div>
            <ul className="points">
              {s.points.map((p) => (
                <li key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {guides.length > 0 ? (
          <Section tone="mist">
            <SecHead solo title={<><span className="q">Guides that use</span> {s.name}.</>} />
            <div className="grid-3">
              {guides.map((g) => (
                <Link key={g.slug} href={`/deploy/${g.slug}/`} className="tile-card">
                  <span className="kind">Deploy guide</span>
                  <h3>{g.name}</h3>
                  <p>{g.lede}</p>
                  <span className="go">Open the guide</span>
                </Link>
              ))}
            </div>
          </Section>
        ) : null}

        <Faq items={s.faqs} title={["Questions about", `${s.name}.`]} />

        <Section tone="mist">
          <SecHead solo title={<><span className="q">The rest of</span> the project.</>} lede="Every service lives in the same project, on the same bill." />
          <div className="grid-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/platform/${o.slug}/`} className="tile-card">
                <div className="row">
                  <Glyph name={o.slug} className="glyph-static glyph-ink" />
                  <Pill status={o.status} />
                </div>
                <h3>{o.name}</h3>
                <p>{o.job}</p>
              </Link>
            ))}
            <Link href="/pricing/" className="tile-card">
              <span className="kind">Billing</span>
              <h3>Pricing</h3>
              <p>Published rates, no per-seat charges, a ceiling you set.</p>
            </Link>
          </div>
        </Section>
      </main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: s.metaTitle,
          description: s.metaDescription,
          url: abs(`/platform/${s.slug}/`),
          isPartOf: { "@id": abs("/#site") },
        }}
      />
    </>
  );
}
