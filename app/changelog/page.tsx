import type { Metadata } from "next";
import { DocHero, FinalCta } from "@/components/page-parts";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release notes from the Optivian platform team.",
};

const RELEASES = [
  {
    v: "0.9.0", tags: [["Latest", ""], ["Minor", "o"]] as const,
    title: "Compose deploys, per-service logs and autoscaling limits",
    body: "Bring a docker-compose file and each service in it becomes a service in your project. Logs filter per service, and replica floors and ceilings are set from the dashboard.",
    items: ["Deploy a docker-compose file; each service becomes its own service", "Logs can be filtered per service inside a project", "Set replica floors and ceilings from the dashboard"],
  },
  {
    v: "0.8.4", tags: [["Patch", "o"]] as const,
    title: "Faster cold builds",
    body: "Build layers are now shared between branches of the same repository, so a preview build reuses what main already built.",
    items: ["Build layers are shared between branches of the same repository", "Preview builds reuse the cache from main"],
  },
  {
    v: "0.8.3", tags: [["Fix", "r"]] as const,
    title: "Custom-domain verification retries",
    body: "Verification keeps retrying while DNS propagates instead of failing once, and the domain page shows which record is still missing.",
    items: ["Verification keeps retrying while DNS propagates instead of failing once", "The domain page shows which record is still missing"],
  },
];

const anchor = (v: string) => `v${v.replaceAll(".", "-")}`;

export default function ChangelogPage() {
  return (
    <>
      <DocHero
        eyebrow="Changelog"
        title={<>Shipped <b>this month.</b></>}
        lede="Release notes from the platform team. Every release, in prose, with what changed for you."
        meta={[["Latest", RELEASES[0]?.v ?? ""], ["Cadence", "Weekly"], ["Releases", String(RELEASES.length)]]}
      />
      <main id="main">
        <section className="s doc-wrap after-doc-hero">
          <div className="wrap cl-page">
            <aside className="cl-rail mono" aria-label="Versions">
              <span className="h">Versions</span>
              {RELEASES.map((r) => <a key={r.v} href={`#${anchor(r.v)}`}><span>{r.v}</span><span>{r.tags[0]?.[0]}</span></a>)}
            </aside>
            <div className="releases rv" style={{ borderTop: 0 }}>
              {RELEASES.map((r) => (
                <article key={r.v} className="release" id={anchor(r.v)} style={{ paddingTop: 0 }}>
                  <div className="meta">
                    <div className="tags">{r.tags.map(([t, c]) => <span key={t} className={`tag ${c}`.trim()}>{t}</span>)}</div>
                    <div className="v">{r.v}</div>
                  </div>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                    <ul>{r.items.map((i) => <li key={i}>{i}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FinalCta />
    </>
  );
}
