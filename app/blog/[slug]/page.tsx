import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, JsonLd, PageHero, Related, Section } from "@/components/ui";
import { POSTS, postBySlug } from "@/lib/content";
import { abs, meta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  return meta({ title: p.title, description: p.description, path: `/blog/${p.slug}/`, type: "article" });
}

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const others = POSTS.filter((o) => o.slug !== p.slug);

  return (
    <>
      <PageHero plain crumbs={[{ label: "Blog", href: "/blog/" }, { label: p.title }]} title={p.title} lede={p.description}>
        <div className="hero-meta">
          <time dateTime={p.date}>{fmtDate(p.date)}</time>
          <span>{p.minutes} min read</span>
          <span>The Optivian team</span>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <article className="prose" style={{ marginInline: "auto" }}>
            {p.blocks.map((b, i) => (
              <section key={b.h ?? i}>
                {b.h ? <h2>{b.h}</h2> : null}
                {b.p?.map((t) => <p key={t}>{t}</p>)}
                {b.list ? (
                  <ul>
                    {b.list.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                ) : null}
                {b.code ? (
                  <pre className="code">
                    <code>{b.code}</code>
                  </pre>
                ) : null}
              </section>
            ))}
            <section>
              <h2>Read next</h2>
              <ul>
                {p.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href}>{r.label}</Link>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 28 }}>
                <Cta />
              </div>
            </section>
          </article>
        </Section>
        <Related title="More from the blog" links={[...others.map((o) => ({ href: `/blog/${o.slug}/`, title: o.title, body: o.description })), { href: "/blog/", title: "All posts", body: "Everything we have written." }].slice(0, 3)} />
      </main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          mainEntityOfPage: abs(`/blog/${p.slug}/`),
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@id": abs("/#org") },
          image: abs("/og.png"),
        }}
      />
    </>
  );
}
