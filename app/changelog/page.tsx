import { Btn, PageHero, Related, Section } from "@/components/ui";
import { CHANGELOG } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Changelog: what shipped, with dates",
  description: "Release notes for Optivian. Every entry is something that shipped, dated, in plain words.",
  path: "/changelog/",
});

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function Changelog() {
  return (
    <>
      <PageHero crumbs={[{ label: "Changelog" }]} title={["What shipped,", "with dates."]} lede="Each entry is something you can use today. Status badges on the platform pages change here first.">
        <div className="hero-ctas">
          <Btn href="/changelog/feed.xml" variant="ghost">
            Subscribe by RSS
          </Btn>
          <Btn href="/platform/" variant="ghost">
            Service status badges
          </Btn>
        </div>
      </PageHero>
      <main id="main">
        <Section>
          <div style={{ maxWidth: 980 }}>
            {CHANGELOG.map((r) => (
              <article key={r.date} className="release" id={r.date}>
                <time dateTime={r.date}>{fmt(r.date)}</time>
                <div>
                  <h2>{r.title}</h2>
                  <ul>
                    {r.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>
        <Related
          links={[
            { href: "/platform/", title: "The platform", body: "Six services and the status of each." },
            { href: "/blog/", title: "Blog", body: "Longer notes on how and why." },
            { href: "/docs/", title: "Docs", body: "How to use what shipped." },
          ]}
        />
      </main>
    </>
  );
}
