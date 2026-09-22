import type { Metadata } from "next";
import Link from "next/link";
import { CostTicker, DnsSteps } from "@/components/home-live";
import { FinalCta, PageHero, SectionHead } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Platform",
  description: "Git push deploys, self-healing, threat detection, domains and TLS, autoscaling, rollbacks, live logs and a cost optimizer on one platform.",
};

const PIPELINE = [
  ["Push", "Every push to your branch starts a build. Pull requests get a preview URL."],
  ["Build", "Your Dockerfile, image or detected runtime is built into an immutable release."],
  ["Scan", "The image is scanned for known CVEs before it can be promoted."],
  ["Deploy", "New replicas start, pass health checks, then take traffic."],
  ["Scale", "Replicas follow CPU and request rate between the floor and ceiling you set."],
  ["Heal", "Crash loops and failing health checks roll back to the last good release."],
] as const;

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title={<><b>Deploys</b> that watch themselves.</>}
        lede="Every push is built, scanned and rolled out across our regions. Then an agent stays on it, reading logs, watching latency, acting before you get paged."
      >
        <a href={SITE.signupUrl} className="btn btn-y">Start deploying <kbd>⏎</kbd></a>
        <Link href="/docs/" className="btn btn-o">Read the docs</Link>
      </PageHero>

      <section className="s first">
        <div className="wrap">
          <SectionHead n="01" label="Pipeline" title="One path from push to production." lede="Six stages, the same for every app, whatever you deploy from." />
          <div className="pipeline rv">
            {PIPELINE.map(([name, text], i) => (
              <div key={name} className={i === 5 ? "hl" : undefined}>
                <b><span>0{i + 1}</span>{name}</b>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="02" label="Features" title="Everything a service needs in production." lede="Built in, on every plan, from the first deploy." />
          <div className="rows rv">
            <div className="row" id="deploys">
              <div className="txt">
                <span className="mono muted">Git push deploys</span>
                <h3>Connect a repo. Push. It ships.</h3>
                <p>Every push to main builds and ships; every pull request gets its own preview URL that goes away when the PR closes.</p>
                <code>git push origin main</code>
              </div>
              <div className="viz"><div className="v-push"><i /><i /><i /><i /><i /></div></div>
            </div>
            <div className="row flip" id="healing">
              <div className="txt">
                <span className="mono muted">Self-healing</span>
                <h3>Bad releases roll themselves back.</h3>
                <p>Crash loops and failed health checks trigger a rollback to the last good release, and the agent tells you what happened.</p>
                <code>heal: auto</code>
              </div>
              <div className="viz yel"><div className="v-rings"><span /><span /><span /><b /></div></div>
            </div>
            <div className="row" id="threats">
              <div className="txt">
                <span className="mono muted">Threat detection</span>
                <h3>Scanned before it ships. Watched after.</h3>
                <p>Images are scanned for CVEs before promotion, and suspicious traffic is flagged in real time.</p>
                <code>scan: block-critical</code>
              </div>
              <div className="viz"><div className="v-shield" /></div>
            </div>
            <div className="row flip" id="domains">
              <div className="txt">
                <span className="mono muted">Domains &amp; TLS</span>
                <h3>Point a CNAME. Get a certificate.</h3>
                <p>Add a custom domain, verify it with one DNS record, and certificates are issued and renewed without a ticket.</p>
                <code>domains.add(&quot;acme.com&quot;)</code>
              </div>
              <div className="viz"><div className="corner"><span>A</span><span>CNAME</span><span>TXT</span></div><DnsSteps /></div>
            </div>
            <div className="row" id="autoscaling">
              <div className="txt">
                <span className="mono muted">Autoscaling</span>
                <h3>Replicas that follow the load.</h3>
                <p>Scale on CPU and request rate, with floors and ceilings you set so a traffic spike never becomes a billing spike.</p>
                <code>replicas: 1..8</code>
              </div>
              <div className="viz"><div className="v-scale"><i /><i /><i /><i /><i /><i /></div></div>
            </div>
            <div className="row flip" id="rollback">
              <div className="txt">
                <span className="mono muted">Instant rollback</span>
                <h3>Every release is immutable.</h3>
                <p>Go back to any previous release in a single click or one command. Nothing is rebuilt.</p>
                <code>rollback --to v41</code>
              </div>
              <div className="viz"><div className="v-roll"><span style={{ left: 6 }} /><span style={{ left: 144 }} /><i /></div></div>
            </div>
            <div className="row" id="logs">
              <div className="txt">
                <span className="mono muted">Live logs &amp; metrics</span>
                <h3>See it as it happens.</h3>
                <p>Build and runtime logs stream as they happen. CPU, memory and request metrics are kept per project.</p>
                <code>logs --follow</code>
              </div>
              <div className="viz yel"><div className="v-logs"><i /><i /><i /><i /><i /></div></div>
            </div>
            <div className="row flip" id="cost">
              <div className="txt">
                <span className="mono muted">Cost optimizer</span>
                <h3>Pay for what you actually use.</h3>
                <p>The agent spots idle capacity and proposes smaller instances, with the saving shown before you accept.</p>
                <code>billing.forecast()</code>
              </div>
              <div className="viz"><div className="v-cost"><CostTicker /><small>RIGHT-SIZED · −18%</small></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="s" id="databases">
        <div className="wrap">
          <SectionHead n="03" label="Databases" title="Managed Postgres and Redis." lede="Created next to your app, with backups and point-in-time restore. The connection string lands in your environment variables." />
          <div className="cards rv">
            <div className="card yel">
              <span className="mono k">Postgres</span>
              <h3>Your primary database.</h3>
              <p>Daily backups and point-in-time restore, reachable from your services over the private network.</p>
              <code>DATABASE_URL</code>
            </div>
            <div className="card">
              <span className="mono k">Redis</span>
              <h3>Cache, sessions and queues.</h3>
              <p>A Redis instance per project for caching, rate limits and background job queues.</p>
              <code>REDIS_URL</code>
            </div>
            <div className="card">
              <span className="mono k">Volumes</span>
              <h3>Disk that survives deploys.</h3>
              <p>Attach NVMe-backed volumes to services that need persistent files.</p>
              <code>/data</code>
            </div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="04" label="Sources" title="Deploy from what you already have." lede="Four ways in. The same pipeline after." aside={<Link href="/docs/">Read the docs →</Link>} />
          <div className="cards four rv">
            {[
              ["GH", "GitHub", "Connect a repository. Push to deploy, PRs get previews."],
              ["DF", "Dockerfile", "If there is a Dockerfile at the root, we build it as is."],
              ["IM", "Image", "Point at a container image in any registry you can reach."],
              ["DC", "Compose", "Bring a docker-compose file; each service becomes a service."],
            ].map(([ic, name, text]) => (
              <Link key={name} className="card" href="/docs/">
                <span className="mono k">{ic}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
