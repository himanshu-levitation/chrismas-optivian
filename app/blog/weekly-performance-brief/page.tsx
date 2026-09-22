import type { Metadata } from "next";
import Link from "next/link";
import Dither from "@/components/dither";
import { FinalCta } from "@/components/page-parts";

export const metadata: Metadata = {
  title: "Introducing the weekly performance brief",
  description: "The agent now writes a Monday report for every project: p95 changes, cost drift, incidents and what it fixed on its own.",
};

export default function PostPage() {
  return (
    <>
      <section className="s doc-wrap">
        <div className="wrap" style={{ maxWidth: 860 }}>
          <div className="mono muted" style={{ marginBottom: 18 }}>
            <Link href="/blog/">Blog</Link> / Announcement
          </div>
          <h1 className="post-title">Introducing the weekly performance brief</h1>
          <div className="post-hero-img"><Dither variant="post" id="dither2" /></div>
          <div className="doc-sec">
            <p>
              Dashboards are good at answering questions you already have. They are bad at telling you which question to
              ask. So the agent now writes you a brief every Monday, one page per project.
            </p>
            <h3>What is in it</h3>
            <ul>
              <li><strong>Performance:</strong> p95 latency and error-rate changes, by endpoint, against the previous week.</li>
              <li><strong>Releases:</strong> what shipped, and anything that was rolled back and why.</li>
              <li><strong>Cost:</strong> drift since last week, and instances the agent thinks are larger than they need to be.</li>
              <li><strong>Incidents:</strong> what happened, and what the agent fixed on its own under your policy.</li>
            </ul>
            <h3>What it is not</h3>
            <p>
              It is not a wall of charts. If nothing changed, the brief says so in one line. If something did, it links to
              the evidence: the release, the log lines, the query plan.
            </p>
            <h3>Turning it on</h3>
            <p>
              The brief is on for every project. You can change who receives it, or turn it off, in the project&apos;s
              notification settings. See the <Link href="/agents/#brief">agents page</Link> for a sample.
            </p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
