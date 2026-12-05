import type { Metadata } from "next";
import Link from "next/link";
import { EnvPanel, ReleaseTimeline } from "@/components/page-live";
import { FinalCta, PageHero, SectionHead, TradeOff } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform",
  description: "Git push deploys, self-healing, threat detection, domains and TLS, autoscaling, rollbacks, live logs and a cost optimizer on one platform.",
};

const NOTES = [
  ["Build cache follows the repository", "Layers are shared between branches, so a preview build reuses what main already built."],
  ["Nothing critical gets promoted", "The image is scanned before it can take traffic. Critical findings block the release by default."],
  ["Traffic moves only after health checks pass", "New replicas start beside the old ones and take over once they answer. A failing check never goes live."],
  ["The agent is on it from the first second", "It reads the same logs and metrics you would, and rolls back on its own if your policy allows."],
  ["Every release is immutable", "The image that went live is the image that stays. Roll back to any earlier one without a rebuild."],
] as const;

const FEATURES = [
  ["deploys", "Git push deploys", "Every push", "Every push to main builds and ships. Every pull request gets its own preview URL, removed when the PR closes.", "git push origin main"],
  ["healing", "Self-healing", "Rollback on failure", "Crash loops and failed health checks roll back to the last good release. The agent tells you what happened and why.", "heal: auto"],
  ["threats", "Threat detection", "Before and after", "Images are scanned for known CVEs before promotion. Suspicious traffic patterns are flagged in real time.", "scan: block-critical"],
  ["domains", "Domains & TLS", "One DNS record", "Point a CNAME at your app. Ownership is verified, the certificate is issued and renewed, and traffic routes. No ticket.", "domains.add(\"acme.com\")"],
  ["autoscaling", "Autoscaling", "CPU and request rate", "Replicas follow load between a floor and a ceiling you set, so a traffic spike never becomes a billing spike.", "replicas: 1..8"],
  ["rollback", "Instant rollback", "Any release", "Pick any earlier release from the list. Nothing is rebuilt, so it is live as soon as the old release is healthy.", "rollback --to v41"],
  ["logs", "Live logs & metrics", "Per service", "Build and runtime logs stream as they happen, filterable per service. CPU, memory and request metrics are kept per project.", "logs --follow"],
  ["cost", "Cost optimizer", "Proposed, not applied", "The agent spots idle capacity and proposes smaller instances, with the saving shown before you accept.", "billing.forecast()"],
] as const;

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        variant="platform"
        backdrop="stack"
        title={<><b>Deploys</b> that watch themselves.</>}
        lede="Every push is built, scanned and rolled out across our regions. Then an agent stays on it, reading logs, watching latency, acting before you get paged."
        stage={<ReleaseTimeline />}
      >
        <a href={SITE.signupUrl} className="btn btn-y">Start deploying <kbd>⏎</kbd></a>
        <Link href="/docs/" className="btn btn-o">Read the docs</Link>
      </PageHero>

      <main id="main">
        <section className="s first">
          <div className="wrap">
            <SectionHead n="01" label="Anatomy" title="What one push sets in motion." lede="The same path for every app, whatever you deploy from. Read the transcript, then the notes." />
            <div className="anatomy rv">
              <div className="term" aria-label="Annotated deploy transcript">
                <div><span><span className="d">$</span> git push origin main</span></div>
                <div><span><span className="d">→</span> build    node:22 · cache hit 83%</span><span className="n">1</span></div>
                <div><span><span className="ok">✓</span> built    38s · image 142 MB</span></div>
                <div><span><span className="ok">✓</span> scan     0 critical · 0 high</span><span className="n">2</span></div>
                <div><span><span className="d">→</span> deploy   eu-central · 2 replicas</span></div>
                <div><span>  health   /healthz 200 · 200</span><span className="n">3</span></div>
                <div><span><span className="ok">✓</span> traffic  shifted · v42 live</span></div>
                <div><span><span className="y">✦</span> agent    watching p95 /api/checkout</span><span className="n">4</span></div>
                <div><span><span className="ok">✓</span> live     https://acme.optivian.app</span><span className="n">5</span></div>
                <div><span className="d">  v41 kept · rollback --to v41</span><span className="n">5</span></div>
              </div>
              <div className="notes">
                {NOTES.map(([h, p], i) => (
                  <div key={h}><span className="n">0{i + 1}</span><div><h4>{h}</h4><p>{p}</p></div></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="02" label="Spec sheet" title="Everything a service needs in production." lede="Built in, on every plan, from the first deploy. Each row is a feature; the last column is the knob you hold." />
            <table className="sheet rv">
              <thead><tr><th>Feature</th><th>What happens</th><th>Config</th></tr></thead>
              <tbody>
                {FEATURES.map(([id, name, k, text, code]) => (
                  <tr key={id} id={id}>
                    <td><b>{name}</b><span>{k}</span></td>
                    <td>{text}</td>
                    <td><code>{code}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <TradeOff>
              <b>You pick a region, not a provider.</b> There is no bring-your-own-cloud and no per-provider settings to learn. A project lives in one region, on hardware we run. If you need to choose the cloud underneath, this is the wrong platform.
            </TradeOff>
          </div>
        </section>

        <section className="s" id="databases">
          <div className="wrap">
            <SectionHead n="03" label="Databases" title="Add a database. The connection string is already there." lede="Postgres and Redis are created next to your app, on the private network, and land in your environment as variables." />
            <EnvPanel />
            <div className="dbs rv">
              <div><b>Postgres</b><p>Your primary database. Daily backups and point-in-time restore, reachable only from your services.</p><code>DATABASE_URL</code></div>
              <div><b>Redis</b><p>Cache, sessions, rate limits and background job queues. One instance per project.</p><code>REDIS_URL</code></div>
              <div><b>Volumes</b><p>NVMe-backed disk that survives deploys, for services that keep files.</p><code>/data</code></div>
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="04" label="Sources" title="Deploy from what you already have." lede="Four ways in. The same pipeline after." aside={<Link href="/docs/">Read the docs →</Link>} />
            <div className="srcgrid rv">
              <Link href="/docs/#github">
                <pre><span className="d">repo    </span>acme/api{"\n"}<span className="d">branch  </span><span className="y">main</span>{"\n"}<span className="d">preview </span>on{"\n"}<span className="d">detect  </span>node:22</pre>
                <div className="m"><b>GitHub<em>→</em></b><p>Connect a repository. Push to deploy; pull requests get previews.</p></div>
              </Link>
              <Link href="/docs/#dockerfile">
                <pre><span className="d">FROM</span> node:22-alpine{"\n"}<span className="d">COPY</span> . .{"\n"}<span className="d">RUN</span>  npm ci &amp;&amp; npm run build{"\n"}<span className="d">CMD</span>  [&quot;node&quot;,&quot;server.js&quot;]</pre>
                <div className="m"><b>Dockerfile<em>→</em></b><p>If there is a Dockerfile at the root, we build it exactly as written.</p></div>
              </Link>
              <Link href="/docs/#image">
                <pre><span className="d">image   </span>ghcr.io/acme/api{"\n"}<span className="d">tag     </span><span className="y">1.4.2</span>{"\n"}<span className="d">port    </span>8080{"\n"}<span className="d">pull    </span>private · encrypted creds</pre>
                <div className="m"><b>Image<em>→</em></b><p>Point at a container image in any registry you can reach.</p></div>
              </Link>
              <Link href="/docs/#compose">
                <pre><span className="d">services:</span>{"\n"}  web:   <span className="y">build: .</span>{"\n"}  db:    postgres:16{"\n"}  cache: redis:7</pre>
                <div className="m"><b>Compose<em>→</em></b><p>Bring a compose file. Each service in it becomes a service here.</p></div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FinalCta
        band="From git push to production in minutes"
        title="Push once. Watch it build, scan, ship and heal."
        body="Connect a repo, pick a region, push. Every release after that runs the same path, with the agent watching from the first second."
        specs={[["Pipeline", "6 STAGES"], ["Rollback", "ANY RELEASE"], ["Scan", "BLOCK CRITICAL"], ["Agent", "FROM 0:00"]]}
      />
    </>
  );
}
