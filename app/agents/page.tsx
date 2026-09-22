import type { Metadata } from "next";
import Link from "next/link";
import { AgentConsole } from "@/components/home-live";
import { FinalCta, PageHero, SectionHead } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agents",
  description: "Every project gets an operator that reads the same logs and metrics you would, and has permission to fix what it finds.",
};

export default function AgentsPage() {
  return (
    <>
      <PageHero eyebrow="Agents" title={<>Agents that act, <b>not assistants that suggest.</b></>} lede="Each project gets an operator that reads the same logs and metrics you would, and has permission to fix what it finds.">
        <a href={SITE.signupUrl} className="btn btn-y">Put an agent on call <kbd>⏎</kbd></a>
        <Link href="#brief" className="btn btn-o">See a sample brief</Link>
      </PageHero>

      <section className="s first">
        <div className="wrap">
          <SectionHead n="01" label="On call" title="Someone is watching prod at 3 a.m." lede="Latency spikes, memory leaks and crash loops get investigated, explained and, within limits you set, fixed." />
          <div className="agent rv">
            <div className="agent-mid" style={{ borderTop: 0 }}>
              <AgentConsole />
              <div className="next"><h4>Every step is logged.<br /><span>You see what it saw, and what it did.</span></h4></div>
            </div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="02" label="What it does" title="The same loop an on-call engineer runs." />
          <div className="cards four rv">
            <div className="card"><span className="mono k">01 · Detect</span><h3>Notice</h3><p>Watches latency, error rate, memory and restarts for every service, all the time.</p></div>
            <div className="card"><span className="mono k">02 · Correlate</span><h3>Explain</h3><p>Lines a spike up against releases, config changes and traffic, then names the likely cause.</p></div>
            <div className="card yel"><span className="mono k">03 · Act</span><h3>Fix</h3><p>Rolls back, restarts or scales, but only the actions your policy allows.</p></div>
            <div className="card"><span className="mono k">04 · Report</span><h3>Hand over</h3><p>Opens an issue with the evidence, so the real fix lands in code.</p></div>
          </div>
        </div>
      </section>

      <section className="s" id="policy">
        <div className="wrap">
          <SectionHead n="03" label="Policy" title="You decide how much it can do." lede="Set a policy per project. Change it any time. The agent never goes beyond it." />
          <div className="modes rv">
            <div><span className="mono muted">Mode 1</span><h3>Watch</h3><p>Investigates and explains. Takes no action. You get the diagnosis and a suggested fix.</p><code>policy: watch</code></div>
            <div><span className="mono muted">Mode 2</span><h3>Ask first</h3><p>Proposes an action and waits for your approval before it touches anything.</p><code>policy: ask</code></div>
            <div className="hl"><span className="mono">Mode 3</span><h3>Auto</h3><p>Rolls back, restarts or scales on its own within the limits you set, then tells you.</p><code>policy: auto</code></div>
          </div>
        </div>
      </section>

      <section className="s" id="brief">
        <div className="wrap">
          <SectionHead n="04" label="Weekly brief" title="A performance report you'll read." lede="Every Monday: what changed, what got slower, what it cost, and what the agent already did about it." />
          <div className="rows rv">
            <div className="row">
              <div className="txt">
                <span className="mono muted">Delivered Mondays</span>
                <h3>One page per project.</h3>
                <ul>
                  <li>p95 latency and error-rate changes, by endpoint</li>
                  <li>Releases shipped and any that were rolled back</li>
                  <li>Cost drift and right-sizing suggestions</li>
                  <li>Incidents, and what the agent fixed on its own</li>
                </ul>
              </div>
              <div className="viz" style={{ padding: 30 }}>
                <div className="brief">
                  <h4>acme-api · week 38</h4>
                  <div className="m">Sample brief</div>
                  <div className="kv">
                    <div><b>176ms</b><span>p95</span></div>
                    <div><b>0.2%</b><span>Errors</span></div>
                    <div><b>−18%</b><span>Cost</span></div>
                  </div>
                  <ul>
                    <li>Rolled back v42 after an N+1 query raised p95</li>
                    <li>Opened issue #318 with the query plan</li>
                    <li>Suggests a smaller instance for the worker</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <div className="agent rv">
            <div className="agent-strip" style={{ borderTop: 0 }}>
              <div className="pair"><i>◢</i><i>✦</i></div>
              <div><h4>Infrastructure and operator in one place.</h4><p>No add-ons to wire up. Every project gets the agent from its first deploy.</p></div>
              <Link href="/infrastructure/" className="btn btn-g">See the infrastructure →</Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
