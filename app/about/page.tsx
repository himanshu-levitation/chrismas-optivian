import type { Metadata } from "next";
import Link from "next/link";
import { NeedsFact } from "@/components/confirm";
import { FinalCta, SectionHead } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Why Optivian exists: a cloud on our own bare metal, operated by agents.",
};

const PRINCIPLES = [
  ["Own the metal", "We run our own bare-metal capacity. No reseller layer, no cloud account underneath that we are marking up. When something is slow, we can walk to the rack.", ["Dedicated cores per container", "NVMe in the same region as the app", "One status page, ours"]],
  ["Agents that act", "An operator that can fix things beats an assistant that files tickets. The agent rolls back, restarts and scales within limits you set, then shows you every step it took.", ["Policy per project: watch, ask or auto", "Every action logged with its evidence", "Never edits your code"]],
  ["No lock-in", "Your app is a standard container. Your database is Postgres. Take your Dockerfile and your dump and leave in an afternoon. We would rather you stayed because it is better.", ["Standard images, standard ports", "Plain Postgres and Redis", "No proprietary SDK required"]],
] as const;

export default function AboutPage() {
  return (
    <>
      <header className="about-open">
        <div className="wrap">
          <div>
            <div className="mono muted" style={{ marginBottom: 22 }}><Link href="/">Optivian</Link> / About</div>
            <h1>Deploying got easy. <b>Running didn&apos;t.</b></h1>
          </div>
          <div>
            <p className="lede">A git push can put an app on the internet in minutes. Keeping it healthy is still a person watching dashboards at 3 a.m. We built Optivian so that work happens where the app runs.</p>
            <div className="ctas" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={SITE.signupUrl} className="btn btn-y">Start deploying <kbd>⏎</kbd></a>
              <Link href="/infrastructure/" className="btn btn-o">Our infrastructure</Link>
            </div>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="s first">
          <div className="wrap">
            <div className="essay rv">
              <div className="n mono"><span>01</span><span>Why</span></div>
              <div className="body">
                <p>The platforms that made deploying easy stopped at the deploy. What happens after the URL goes green is still your problem, and it is the expensive part.</p>
                <p>A release ships. Three minutes later p95 doubles. Someone notices an hour later, opens four tabs, finds the query, rolls back, writes it up. That loop runs the same way every time, in every team, and it runs on people.</p>
                <p>We built Optivian so the loop runs on the platform instead. <b>The platform deploys your app. An agent watches it,</b> explains what changed, and fixes what your policy allows. You get the write-up on Monday, not the page at 3 a.m.</p>
                <p>That only works if we control the whole stack, so we run the hardware, the network and the control plane ourselves. No reseller layer. No cloud account underneath. When the agent says a node is unhealthy, it is our node.</p>
              </div>
              <div className="side mono">
                <div><span>Founded</span><b><NeedsFact>year</NeedsFact></b></div>
                <div><span>Based in</span><b><NeedsFact>city</NeedsFact></b></div>
                <div><span>Runs on</span><b>Our own bare metal</b></div>
                <div><span>Regions</span><b>4</b></div>
                <div><span>Contact</span><b><a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></b></div>
              </div>
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="02" label="Principles" title="How we build it." lede="Three rules we check every feature against. If a feature breaks one, it does not ship." />
            <div className="principles rv">
              {PRINCIPLES.map(([h, p, prac], i) => (
                <div key={h}>
                  <div className="n mono">0{i + 1}</div>
                  <div><h3>{h}</h3><p>{p}</p></div>
                  <div className="prac mono"><b>In practice</b>{prac.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="03" label="Team" title="Who is behind it." aside={<a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>} />
            <div className="team rv">
              <div>
                <h3><NeedsFact>founder name</NeedsFact></h3>
                <p><NeedsFact>a short first-person note on why you started Optivian, and what you did before</NeedsFact></p>
              </div>
              <div>
                <h3>We are small on purpose.</h3>
                <p>A platform that runs itself should not need a large team to run it. We would rather put the effort into the agent and the hardware than into headcount. If you want to talk to the people who built it, the email above reaches them.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCta
        band="Our metal, your app, an agent on call"
        title="See it run before you decide."
        body="Connect a repo and push. The first deploy shows you the pipeline; the first week shows you the agent."
        specs={[["Hardware", "OURS"], ["Agent", "EVERY PROJECT"], ["Exit", "DOCKERFILE + DUMP"], ["Regions", "4"]]}
      />
    </>
  );
}
