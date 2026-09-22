import type { Metadata } from "next";
import { FinalCta, PageHero } from "@/components/page-parts";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release notes from the Optivian platform team.",
};

const RELEASES = [
  {
    v: "0.9.0", tags: [["Latest", ""], ["Minor", "o"]] as const,
    title: "Compose deploys, per-service logs and autoscaling limits",
    body: "Compose deploys, per-service logs, and autoscaling limits in the dashboard.",
    items: ["Deploy a docker-compose file; each service becomes its own service", "Logs can be filtered per service inside a project", "Set replica floors and ceilings from the dashboard"],
  },
  {
    v: "0.8.4", tags: [["Patch", "o"]] as const,
    title: "Faster cold builds",
    body: "Faster cold builds with layer caching across branches.",
    items: ["Build layers are shared between branches of the same repository", "Preview builds reuse the cache from main"],
  },
  {
    v: "0.8.3", tags: [["Fix", "r"]] as const,
    title: "Custom-domain verification retries",
    body: "Custom-domain verification retries on slow DNS propagation.",
    items: ["Verification keeps retrying while DNS propagates instead of failing once", "The domain page shows which record is still missing"],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <PageHero eyebrow="Changelog" title={<>Shipped <b>this month.</b></>} lede="Release notes from the platform team, every week." />
      <section className="s first">
        <div className="wrap">
          <div className="releases rv">
            {RELEASES.map((r) => (
              <article key={r.v} className="release" id={`v${r.v.replaceAll(".", "-")}`}>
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
      <FinalCta />
    </>
  );
}
