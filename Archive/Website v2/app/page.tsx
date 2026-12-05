import Link from "next/link";
import Backdrop from "@/components/backdrop";
import Dither from "@/components/dither";
import { FinalCta } from "@/components/page-parts";
import { AgentConsole, CostTicker, DnsSteps, HeroRegions, HeroTerminal, Rack } from "@/components/home-live";
import { SITE } from "@/lib/site";

export default function Home() {
  return (
    <>
      <header className="hero">
        <Backdrop variant="fan" />
        <div className="grid-ov" aria-hidden="true" />
        <HeroRegions />
        <div className="wrap">
          <div className="hero-card rv">
            <div className="top mono"><span>Cloud platform · Agentic ops</span><span>v0.9</span></div>
            <h1><b>Optivian.</b><br />The cloud that<br />runs itself.</h1>
            <div className="ctas">
              <a href={SITE.signupUrl} className="btn btn-y">Start deploying <kbd>⏎</kbd></a>
              <Link href="/agents/" className="btn btn-o">Watch the agent <kbd>D</kbd></Link>
            </div>
            <div className="note mono">Compute · Databases · Networking · Storage · Agents</div>
            <div className="chips">
              {["Next.js", "Node", "Python", "Dockerfile", "Compose"].map((c) => <span key={c} className="chip">{c}</span>)}
            </div>
          </div>
          <HeroTerminal />
        </div>
      </header>

      <div className="ticker mono">
        <div className="wrap">
          <span>git push</span>
          <div className="steps"><span>Build</span><em /><span>Scan</span><em /><span>Deploy</span><em /><span>Scale</span><em /><span>Heal</span></div>
          <span>Optivian v0.9</span>
        </div>
      </div>

      <div className="facts">
        <div className="wrap">
          <div><b>COMPUTE</b><p>Containers on dedicated cores, scaled per service.</p></div>
          <div><b>DATABASES</b><p>Managed Postgres and Redis with backups and point-in-time restore.</p></div>
          <div><b>NETWORKING</b><p>Private networking, TLS everywhere, DDoS filtering at the edge.</p></div>
          <div><b>STORAGE</b><p>NVMe volumes and S3-compatible object storage.</p></div>
          <div><b>AGENT OPS</b><p>An operator on every project that watches, explains and fixes.</p></div>
        </div>
      </div>

      <main id="main">
        <section className="s" id="platform">
          <div className="wrap">
            <div className="shead rv">
              <div className="n mono"><span>01</span><span>Platform</span></div>
              <div>
                <h2>Deploys that watch themselves.</h2>
                <p>Every push is built, scanned and rolled out across our regions. Then an agent stays on it — reading logs, watching latency, acting before you get paged.</p>
              </div>
              <div className="aside mono"><Link href="/platform/">All features →</Link></div>
            </div>

            <div className="grid4 rv">
              <div className="tile">
                <div className="viz"><div className="v-push"><i /><i /><i /><i /><i /></div></div>
                <div className="body"><div className="k mono">01</div><h3>Git push deploys</h3><p>Connect a repo. Every push to main builds and ships; every PR gets a preview URL.</p><code>git push origin main</code></div>
              </div>
              <div className="tile yel">
                <div className="viz"><div className="v-rings"><span /><span /><span /><b /></div></div>
                <div className="body"><div className="k mono">02</div><h3>Self-healing</h3><p>Crash loops and failed health checks trigger a rollback to the last good release.</p><code>heal: auto</code></div>
              </div>
              <div className="tile">
                <div className="viz"><div className="v-shield" /></div>
                <div className="body"><div className="k mono">03</div><h3>Threat detection</h3><p>Images scanned for CVEs before promotion. Suspicious traffic flagged in real time.</p><code>scan: block-critical</code></div>
              </div>
              <div className="tile">
                <div className="corner"><span>A</span><span>CNAME</span><span>TXT</span></div>
                <div className="viz"><DnsSteps /></div>
                <div className="body"><div className="k mono">04</div><h3>Domains &amp; TLS</h3><p>Point a CNAME. Certificates are issued and renewed without a ticket.</p><code>domains.add(&quot;acme.com&quot;)</code></div>
              </div>
              <div className="tile">
                <div className="viz"><div className="v-scale"><i /><i /><i /><i /><i /><i /></div></div>
                <div className="body"><div className="k mono">05</div><h3>Autoscaling</h3><p>Replicas follow CPU and request rate, with floors and ceilings you set.</p><code>replicas: 1..8</code></div>
              </div>
              <div className="tile">
                <div className="viz"><div className="v-roll"><span style={{ left: 6 }} /><span style={{ left: 144 }} /><i /></div></div>
                <div className="body"><div className="k mono">06</div><h3>Instant rollback</h3><p>Every release is immutable. Go back to any one in a single click.</p><code>rollback --to v41</code></div>
              </div>
              <div className="tile yel">
                <div className="viz"><div className="v-logs"><i /><i /><i /><i /><i /></div></div>
                <div className="body"><div className="k mono">07</div><h3>Live logs &amp; metrics</h3><p>Build and runtime logs stream as they happen. Metrics kept per project.</p><code>logs --follow</code></div>
              </div>
              <div className="tile">
                <div className="viz"><div className="v-cost"><CostTicker /><small>RIGHT-SIZED · −18%</small></div></div>
                <div className="body"><div className="k mono">08</div><h3>Cost optimizer</h3><p>The agent spots idle capacity and proposes smaller instances, with the saving shown.</p><code>billing.forecast()</code></div>
              </div>
            </div>
            <div className="gridfoot mono">
              <span>Deploy from</span>
              <div className="fw"><span>GitHub</span><span>Dockerfile</span><span>Image</span><span>Compose</span></div>
              <a href="/docs/">Documentation →</a>
            </div>
          </div>
        </section>

        <section className="s" id="templates">
          <div className="wrap">
            <div className="shead rv">
              <div className="n mono"><span>02</span><span>Templates</span></div>
              <div><h2>Start from a stack<br />that already works.</h2><p>One-click templates with the database, env vars and health checks wired. Fork, push, done.</p></div>
              <div className="aside mono"><Link href="/templates/">Browse all templates →</Link></div>
            </div>
            <div className="tgrid rv">
              <Link className="tcard" href="/templates/">
                <div className="shot a"><pre><span className="d">$</span> optivian init <span className="y">next-postgres</span>{"\n"}<span className="ok">✓</span> repo created{"\n"}<span className="ok">✓</span> postgres attached{"\n"}<span className="ok">✓</span> https://acme.optivian.app<span className="caret" /></pre></div>
                <div className="meta"><span>Next.js + Postgres</span><span>TS</span></div>
              </Link>
              <Link className="tcard" href="/templates/">
                <div className="shot b"><span className="lg">Hello, world.</span></div>
                <div className="meta"><span>Static site</span><span>HTML</span></div>
              </Link>
              <Link className="tcard" href="/templates/">
                <div className="shot c"><pre>{"GET  /health     200  3ms\nPOST /v1/orders  201 41ms\nGET  /v1/orders  200 12ms"}<span className="caret" /></pre></div>
                <div className="meta"><span>FastAPI service</span><span>PY</span></div>
              </Link>
              <Link className="tcard" href="/templates/">
                <div className="shot d"><span className="lg">Worker</span></div>
                <div className="meta"><span>Queue worker + Redis</span><span>NODE</span></div>
              </Link>
              <Link className="tcard" href="/templates/">
                <div className="shot e"><pre><span className="d">services:</span>{"\n  web:   "}<span className="y">build: .</span>{"\n  db:    postgres:16\n  cache: redis:7"}</pre></div>
                <div className="meta"><span>Docker Compose app</span><span>YAML</span></div>
              </Link>
              <Link className="tcard" href="/templates/">
                <div className="shot f"><pre><span className="d">FROM</span>{" node:22-alpine\n"}<span className="d">COPY</span>{" . .\n"}<span className="d">RUN</span>{"  npm ci && npm run build\n"}<span className="d">CMD</span>{'  ["node","server.js"]'}</pre></div>
                <div className="meta"><span>Any Dockerfile</span><span>DOCKER</span></div>
              </Link>
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <div className="shead rv">
              <div className="n mono"><span>03</span><span>Documentation</span></div>
              <div><h2>Three ways in.<br />Same pipeline after.</h2><p>Whatever you ship, it lands on the same build, scan and deploy path.</p></div>
              <div className="aside mono"><a href="/docs/">Browse all docs →</a></div>
            </div>
            <div className="srcs rv">
              <a className="src" href="/docs/"><span className="ic mono">GH</span><b>From GitHub</b><em>→</em></a>
              <a className="src" href="/docs/"><span className="ic mono">DF</span><b>From a Dockerfile</b><em>→</em></a>
              <a className="src" href="/docs/"><span className="ic mono">IM</span><b>From an image</b><em>→</em></a>
            </div>
          </div>
        </section>

        <section className="s" id="agents">
          <div className="wrap">
            <div className="shead rv">
              <div className="n mono"><span>04</span><span>Agents</span></div>
              <div><h2>Agents that act,<br />not assistants that suggest.</h2><p>Each project gets an operator that reads the same logs and metrics you would — and has permission to fix what it finds.</p></div>
              <div />
            </div>
            <div className="agent rv">
              <div className="agent-top">
                <div>
                  <span className="mono muted">On-call agent</span>
                  <h3>Someone is watching prod at 3 a.m.</h3>
                  <p>Latency spikes, memory leaks and crash loops get investigated, explained and — within limits you set — fixed.</p>
                  <Link href="/agents/" className="btn btn-v">Meet the agent →</Link>
                </div>
                <div>
                  <span className="mono muted">Weekly brief</span>
                  <h3>A performance report you&apos;ll read.</h3>
                  <p>Every Monday: what changed, what got slower, what it cost, and what the agent already did about it.</p>
                  <Link href="/agents/#brief" className="btn btn-b">See a sample brief →</Link>
                </div>
              </div>
              <div className="agent-mid">
                <AgentConsole />
                <div className="next"><h4>Deploy what you have.<br /><span>Let the agent handle what breaks.</span></h4></div>
              </div>
              <div className="agent-strip">
                <div className="pair"><i>◢</i><i>✦</i></div>
                <div><h4>Infrastructure and operator in one place.</h4><p>No add-ons to wire up. Every project gets the agent from its first deploy.</p></div>
                <Link href="/infrastructure/" className="btn btn-g">See the infrastructure →</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="s" id="changelog">
          <div className="wrap">
            <div className="shead rv">
              <div className="n mono"><span>05</span><span>Updates</span></div>
              <div><h2>Shipped this month.</h2><p>Release notes from the platform team, every week.</p></div>
              <div />
            </div>
            <div className="cl rv">
              <div className="cl-list">
                <div className="head mono"><span>Changelog</span><span>RSS</span></div>
                <div className="rel"><div className="tags"><span className="tag">Latest</span><span className="tag o">Minor</span></div><div className="v">0.9.0</div><p>Compose deploys, per-service logs, and autoscaling limits in the dashboard.</p></div>
                <div className="rel"><div className="tags"><span className="tag o">Patch</span></div><div className="v">0.8.4</div><p>Faster cold builds with layer caching across branches.</p></div>
                <div className="rel"><div className="tags"><span className="tag r">Fix</span></div><div className="v">0.8.3</div><p>Custom-domain verification retries on slow DNS propagation.</p></div>
                <div className="cl-foot"><Link className="btn btn-o" href="/changelog/">Full changelog →</Link></div>
              </div>
              <div className="cl-post">
                <div className="head mono"><span>Blog</span><Link href="/blog/">All articles</Link></div>
                <div className="img"><Dither variant="post" id="dither2" /></div>
                <div className="txt"><span className="tag">Announcement</span><h3>Introducing the weekly performance brief</h3><p>The agent now writes a Monday report for every project: p95 changes, cost drift, incidents and what it fixed on its own.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="s" id="infra">
          <div className="wrap">
            <div className="shead rv">
              <div className="n mono"><span>06</span><span>Infrastructure</span></div>
              <div><h2>Our hardware.<br />Your region.</h2><p>We run the metal, the network and the control plane. You pick where your app lives; we keep it there.</p></div>
              <div className="aside mono"><a href={SITE.statusUrl}>Status page →</a></div>
            </div>
            <div className="infra rv">
              <div className="l">
                <dl>
                  <div><dt className="mono">Compute</dt><dd>Dedicated vCPU, no noisy neighbours</dd></div>
                  <div><dt className="mono">Storage</dt><dd>Local NVMe + replicated volumes</dd></div>
                  <div><dt className="mono">Network</dt><dd>Private mesh between services</dd></div>
                  <div><dt className="mono">Isolation</dt><dd>Per-tenant networks and secrets</dd></div>
                  <div><dt className="mono">Backups</dt><dd>Nightly snapshots to object storage</dd></div>
                  <div><dt className="mono">Edge</dt><dd>TLS termination + DDoS filtering</dd></div>
                </dl>
                <a href="/docs/" className="btn btn-y" style={{ alignSelf: "flex-start" }}>Read the architecture →</a>
              </div>
              <div className="rack">
                <div className="rack-head mono"><span>Region · eu-central</span><span className="ok">● Operational</span></div>
                <Rack />
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCta />
    </>
  );
}
