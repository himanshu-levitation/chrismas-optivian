import type { Metadata } from "next";
import Link from "next/link";
import { Rack } from "@/components/home-live";
import { FinalCta, PageHero, SectionHead } from "@/components/page-parts";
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

export default function InfrastructurePage() {
  return (
    <>
      <PageHero eyebrow="Infrastructure" title={<>Our hardware. <b>Your region.</b></>} lede="We run the metal, the network and the control plane. You pick where your app lives; we keep it there.">
        <a href={SITE.statusUrl} className="btn btn-y">Status page</a>
        <Link href="/security/" className="btn btn-o">Security</Link>
      </PageHero>

      <section className="s first">
        <div className="wrap">
          <SectionHead n="01" label="Stack" title="Bare metal, all the way down." lede="No reseller layer between your app and the hardware it runs on." />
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
            </div>
            <div className="rack">
              <div className="rack-head mono"><span>Region · eu-central</span><span className="ok">● Operational</span></div>
              <Rack />
            </div>
          </div>
        </div>
      </section>

      <section className="s" id="regions">
        <div className="wrap">
          <SectionHead n="02" label="Regions" title="Pick where your app lives." lede="Choose a region per project. Your services, databases and backups stay in it." />
          <div className="regions-list rv">
            {REGIONS.map(([code, name]) => (
              <div key={code}><b><i />{code}</b><span>{name}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="03" label="Architecture" title="How a request reaches your app." />
          <div className="pipeline rv">
            <div><b><span>01</span>Edge</b><p>TLS terminates at the edge, where DDoS filtering drops bad traffic before it reaches a server.</p></div>
            <div><b><span>02</span>Router</b><p>Each region&apos;s router sends the request to a healthy replica of your service.</p></div>
            <div><b><span>03</span>Service</b><p>Your container runs with its own CPU and memory limits on dedicated cores.</p></div>
            <div><b><span>04</span>Private mesh</b><p>Services, databases and caches talk over a private network, never the public internet.</p></div>
            <div><b><span>05</span>Data</b><p>Postgres and Redis sit next to your app, on NVMe, in the same region.</p></div>
            <div className="hl"><b><span>06</span>Backups</b><p>Nightly snapshots go to object storage, so a bad day is a restore, not a rebuild.</p></div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="04" label="Isolation" title="Your tenant is yours." />
          <div className="cards rv">
            <div className="card"><span className="mono k">Network</span><h3>Separate networks</h3><p>Each tenant gets its own network. Other customers&apos; services cannot reach yours.</p></div>
            <div className="card"><span className="mono k">Secrets</span><h3>Encrypted at rest</h3><p>Environment variables are encrypted at rest and only decrypted at deploy time.</p></div>
            <div className="card"><span className="mono k">Limits</span><h3>No noisy neighbours</h3><p>Every container runs with CPU and memory limits, never as root without them.</p></div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
