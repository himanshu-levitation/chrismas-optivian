import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn, Cta, Faq, JsonLd, PageHero, Related, SecHead, Section } from "@/components/ui";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { abs, meta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return meta({ title: g.metaTitle, description: g.metaDescription, path: `/deploy/${g.slug}/`, type: "article" });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const others = GUIDES.filter((o) => o.slug !== g.slug);

  return (
    <>
      <PageHero crumbs={[{ label: "Deploy guides", href: "/deploy/" }, { label: g.name }]} title={g.h1} lede={g.lede}>
        <div className="hero-meta">
          <span>You need:</span>
          {g.needs.map((n) => (
            <span key={n} className="pill pill-beta">
              {n}
            </span>
          ))}
        </div>
        <div className="hero-ctas">
          <Cta />
          <Btn href="/deploy/" variant="ghost">
            All guides
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <SecHead solo title={<><span className="q">The steps,</span> in order.</>} />
          <ol className="steps-light">
            {g.steps.map((s) => (
              <li key={s.title}>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.code ? (
                    <pre className="code">
                      <code>{s.code}</code>
                    </pre>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Related title="What to do next" links={g.next} />
        <Faq items={g.faqs} title={["Questions about", "this guide."]} />

        <Section tone="mist">
          <SecHead solo title={<><span className="q">Other</span> guides.</>} />
          <div className="grid-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/deploy/${o.slug}/`} className="tile-card">
                <span className="kind">{o.short}</span>
                <h3>{o.h1.join(" ")}</h3>
              </Link>
            ))}
          </div>
        </Section>
      </main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: g.metaTitle,
          description: g.metaDescription,
          url: abs(`/deploy/${g.slug}/`),
          step: g.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body })),
        }}
      />
    </>
  );
}
