import type { Metadata } from "next";
import Link from "next/link";
import { Topology } from "@/components/page-live";
import { FinalCta, PageHero, SectionHead, TradeOff } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Infrastructure",
  description: "We run the metal, the network and the control plane. You pick where your app lives; we keep it there.",
};

const REGIONS = [
  ["EU-CENTRAL", "Central Europe"],
  ["EU-WEST", "Western Europe"],
  ["US-EAST", "Eastern United States"],
  ["AP-SOUTH", "South Asia"],
] as const;

const SPEC = [
  ["Compute", "Dedicated cores per container", "CPU and memory limits on every service. No noisy neighbours, no oversubscription."],
  ["Storage", "Local NVMe, replicated volumes", "Databases and volumes sit on NVMe in the same region as the app."],
  ["Network", "Private mesh between services", "Services, databases and caches talk over a private network, never the public internet."],
  ["Isolation", "Per-tenant networks and secrets", "Your network is yours. Secrets are encrypted at rest and decrypted only at deploy time."],
  ["Backups", "Nightly snapshots to object storage", "Databases also keep point-in-time restore. A bad day is a restore, not a rebuild."],
  ["Edge", "TLS termination and DDoS filtering", "Bad traffic is dropped at the edge before it reaches a server."],
] as const;

const PATH = [
  ["Edge", "TLS terminates at the edge, where DDoS filtering drops bad traffic before it reaches a server."],
  ["Router", "Each region's router sends the request to a healthy replica of your service, and only a healthy one."],
  ["Service", "Your container runs with its own CPU and memory limits on dedicated cores."],
  ["Private mesh", "Services, databases and caches talk over a private network. Nothing on it is reachable from outside your tenant."],
  ["Data", "Postgres and Redis sit next to your app, on NVMe, in the same region."],
  ["Backups", "Nightly snapshots go to object storage. Databases keep point-in-time restore on top."],
] as const;

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        variant="infra"
        backdrop="layers"
        title={<>Our hardware. <b>Your region.</b></>}
        lede="We run the metal, the network and the control plane. You pick where your app lives; we keep it there."
        stage={<Topology />}
      >
        <a href={SITE.statusUrl} className="btn btn-y">Status page</a>
        <Link href="/security/" className="btn btn-o">Security</Link>
      </PageHero>

      <main id="main">
        <section className="s first">
          <div className="wrap">
            <SectionHead n="01" label="Stack" title="Bare metal, all the way down." lede="No reseller layer between your app and the hardware it runs on. This is what a region is made of." />
            <div className="datasheet rv">
              <div className="relev mono" aria-label="Rack elevation">
                <div className="h"><span>Region · eu-central</span><span className="ok">● Operational</span></div>
                <div><span className="k">Edge</span><div className="stripes" /><div className="led"><i /><i /><i /></div></div>
                <div><span className="k">Router</span><div className="stripes" /><div className="led"><i /><i /><i /></div></div>
                <div className="u2"><span className="k">Compute</span><div className="stripes y" /><div className="led"><i /><i /><i /></div></div>
                <div className="u2"><span className="k">Compute</span><div className="stripes y" /><div className="led"><i /><i /><i /></div></div>
                <div className="u2"><span className="k">Compute</span><div className="stripes y" /><div className="led"><i /><i /><i /></div></div>
                <div><span className="k">Storage</span><div className="stripes" /><div className="led"><i /><i /><i /></div></div>
                <div><span className="k">Backup</span><div className="stripes" /><div className="led"><i /><i /><i /></div></div>
              </div>
              <table className="spec">
                <tbody>
                  {SPEC.map(([k, v, d]) => <tr key={k}><td>{k}</td><td><b>{v}</b><span>{d}</span></td></tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="s" id="regions">
          <div className="wrap">
            <SectionHead n="02" label="Regions" title="Pick where your app lives." lede="Choose a region per project. Your services, databases and backups stay in it." aside={<a href={SITE.statusUrl}>Status page →</a>} />
            <div className="board rv">
              {REGIONS.map(([code, name]) => (
                <div key={code}>
                  <span className="code"><i />{code}</span>
                  <span className="loc">{name}</span>
                  <span className="keeps">Services, databases and backups stay in region</span>
                  <span className="st mono">● Live</span>
                </div>
              ))}
            </div>
            <TradeOff>
              <b>A project lives in one region.</b> We do not spread a single project across regions today. If you need the same app running in two places, that is two projects.
            </TradeOff>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="03" label="Architecture" title="How a request reaches your app." lede="The diagram at the top, step by step." />
            <div className="path rv">
              {PATH.map(([h, p], i) => (
                <div key={h}><span className="n">0{i + 1}</span><div><h4>{h}</h4><p>{p}</p></div></div>
              ))}
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="04" label="Isolation" title="Your tenant is yours." lede="Two tenants on the same region, and what sits between them." />
            <div className="boundary rv">
              <div className="tenant">
                <div className="h mono"><b>acme</b><span>your tenant</span></div>
                <div><span>Network</span><span><b>Private, per tenant.</b> Other customers&apos; services cannot reach yours.</span></div>
                <div><span>Secrets</span><span><b>Encrypted at rest.</b> Decrypted only at deploy time, for that one deploy.</span></div>
                <div><span>Limits</span><span><b>CPU and memory on every container.</b> Never root without them.</span></div>
                <div><span>Data</span><span><b>In your region.</b> Databases, volumes and backups do not leave it.</span></div>
              </div>
              <div className="wall" aria-hidden="true"><span className="mono">nothing crosses</span></div>
              <div className="tenant other">
                <div className="h mono"><b>another tenant</b><span>same region</span></div>
                <div><span>Network</span><span>Its own private network.</span></div>
                <div><span>Secrets</span><span>Its own keys.</span></div>
                <div><span>Limits</span><span>Its own CPU and memory.</span></div>
                <div><span>Data</span><span>Its own databases and backups.</span></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCta
        band="Our metal, your region"
        title="Pick a region. We keep your app there."
        body="Connect a repo, choose where it lives, push. The network, the hardware and the control plane are ours to run, so you never have to."
        specs={[["Regions", "4"], ["Compute", "DEDICATED CORES"], ["Storage", "NVME"], ["Network", "PRIVATE MESH"]]}
      />
    </>
  );
}
