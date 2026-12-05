import Link from "next/link";
import { Btn, PageHero, Related, Section } from "@/components/ui";
import { POSTS } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Blog: notes on building backends with fewer vendors",
  description: "Notes from the Optivian team on vendor sprawl, predictable billing and what it takes to run a whole backend on one platform.",
  path: "/blog/",
});

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Blog() {
  return (
    <>
      <PageHero crumbs={[{ label: "Blog" }]} title={["Notes on building", "with fewer vendors."]} lede="How we think about backends, billing and the joins between services.">
        <div className="hero-ctas">
          <Btn href="/blog/feed.xml" variant="ghost">
            Subscribe by RSS
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <div className="rows">
            {POSTS.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="row-link">
                <time dateTime={p.date}>{fmtDate(p.date)}</time>
                <div>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                </div>
                <span className="go">{p.minutes} min read</span>
              </Link>
            ))}
          </div>
        </Section>
        <Related
          links={[
            { href: "/changelog/", title: "Changelog", body: "What shipped, with dates." },
            { href: "/platform/", title: "The platform", body: "Six services in one project." },
            { href: "/about/", title: "About", body: "Why Optivian exists." },
          ]}
        />
      </main>
    </>
  );
}
