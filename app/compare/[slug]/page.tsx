import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn, Cta, Faq, PageHero, Related, SecHead, Section } from "@/components/ui";
import { CHECKED, CHECKED_ISO, COMPETITORS, ROWS, competitorBySlug } from "@/lib/compare";
import { meta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => COMPETITORS.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = competitorBySlug((await params).slug);
  if (!c) return {};
  return meta({ title: c.metaTitle, description: c.metaDescription, path: `/compare/${c.slug}/` });
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = competitorBySlug((await params).slug);
  if (!c) notFound();
  const rows = ROWS.filter((r) => c.rows[r.key]);
  const others = COMPETITORS.filter((o) => o.slug !== c.slug);

  return (
    <>
      <PageHero crumbs={[{ label: "Compare", href: "/compare/" }, { label: c.name }]} title={["Optivian and", `${c.name}, compared.`]} lede={c.lede}>
        <div className="hero-ctas">
          <Cta />
          <Btn href="/compare/" variant="ghost">
            All comparisons
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section tone="mist">
          <SecHead solo title={<><span className="q">What each</span> includes.</>} lede={c.about} />
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">What you need</th>
                  <th scope="col">Optivian</th>
                  <th scope="col">{c.name}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const cell = c.rows[r.key];
                  return (
                    <tr key={r.key}>
                      <th scope="row">{r.label}</th>
                      <td className="us">{r.optivian}</td>
                      <td>
                        {cell?.value}
                        {cell ? (
                          <a className="src" href={cell.source} rel="noopener noreferrer nofollow" target="_blank" aria-label={`Source for ${c.name}: ${r.label}`}>
                            source
                          </a>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="tbl-note">
            Checked on <time dateTime={CHECKED_ISO}>{CHECKED}</time> against {c.name}&apos;s own pages, linked in each row. Platforms change: if a row is out of date, <Link href="/contact/" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>tell us</Link> and we will correct it. {c.name} is a trademark of its owner.
          </p>
        </Section>

        <Section>
          <div className="split">
            <div>
              <h2 className="h">
                <span className="q">Moving an app</span> from {c.name}.
              </h2>
              <p className="sub">There is no proprietary runtime on Optivian, so moving is mostly a Dockerfile and a database dump.</p>
              <div className="hero-ctas">
                <Btn href="/deploy/" variant="ghost">
                  Deploy guides
                </Btn>
              </div>
            </div>
            <ol className="steps-light">
              {c.moving.map((m) => (
                <li key={m}>
                  <div>
                    <p style={{ marginTop: 0, color: "var(--ink)", fontSize: 18 }}>{m}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Faq items={c.faqs} title={["Questions about", "moving."]} />
        <Related
          title="More comparisons"
          links={[
            ...others.slice(0, 2).map((o) => ({ href: `/compare/${o.slug}/`, title: `Optivian and ${o.name}`, body: o.about })),
            { href: "/pricing/", title: "Pricing", body: "Published rates, no per-seat charges, a ceiling you set." },
          ]}
        />
      </main>
    </>
  );
}
