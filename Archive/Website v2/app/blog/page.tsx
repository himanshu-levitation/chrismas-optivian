import type { Metadata } from "next";
import Link from "next/link";
import Dither from "@/components/dither";
import { DocHero, FinalCta } from "@/components/page-parts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Announcements and engineering notes from the Optivian team.",
};

export default function BlogPage() {
  return (
    <>
      <DocHero eyebrow="Blog" title={<>Notes from <b>the platform team.</b></>} lede="Announcements, engineering write-ups and what we learned running it." meta={[["Posts", "1"], ["Latest", "Weekly brief"]]} />
      <main id="main"><section className="s doc-wrap after-doc-hero">
        <div className="wrap">
          <Link href="/blog/weekly-performance-brief/" className="post-card rv">
            <div className="img"><Dither variant="post" id="dither2" /></div>
            <div className="txt">
              <span className="tag" style={{ alignSelf: "flex-start" }}>Announcement</span>
              <h3>Introducing the weekly performance brief</h3>
              <p>The agent now writes a Monday report for every project: p95 changes, cost drift, incidents and what it fixed on its own.</p>
              <span className="mono muted">Read the post →</span>
            </div>
          </Link>
        </div>
      </section></main>
      <FinalCta />
    </>
  );
}
