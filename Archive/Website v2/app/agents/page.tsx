import type { Metadata } from "next";
import Link from "next/link";
import { AgentConsole } from "@/components/home-live";
import { LatencyChart } from "@/components/page-live";
import { FinalCta, PageHero, SectionHead, TradeOff } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Agents",
  description: "Every project gets an operator that reads the same logs and metrics you would, and has permission to fix what it finds.",
};

const TRAIL = [
  ["Detect", "Notice", "Watches latency, error rate, memory and restarts for every service, all the time. Not on a schedule: continuously.", "", ["09:14:02 · alert", "p95 /api/checkout  180ms → 920ms", "error rate         0.2% → 4.1%", "window             5m · 2/2 replicas"]],
  ["Correlate", "Explain", "Lines the spike up against releases, config changes and traffic, then names the likely cause with the evidence attached.", "", ["09:14:09 · cause", "release v42 · 09:11 · 3 min before spike", "diff  orders.list()  +1 query per row", "traffic  flat · config  unchanged"]],
  ["Act", "Fix", "Rolls back, restarts or scales. Only the actions your policy allows, only within the limits you set.", "y", ["09:14:12 · action", "policy    auto", "rollback  v42 → v41", "result    p95 176ms · 0 dropped requests"]],
  ["Report", "Hand over", "Opens an issue with the evidence so the real fix lands in code. The agent never edits your code itself.", "", ["09:14:41 · hand-over", "issue #318 opened", "attached  query plan · diff · timeline", "assigned  release author"]],
] as const;

const MATRIX = [
  ["Investigate and explain", "on", "on", "on"],
  ["Propose a fix", "on", "on", "on"],
  ["Roll back a release", "off", "ask", "on"],
  ["Restart a service", "off", "ask", "on"],
  ["Scale within your limits", "off", "ask", "on"],
  ["Open an issue with evidence", "on", "on", "on"],
] as const;
const MARK = { on: "●", ask: "asks", off: "○" } as const;

export default function AgentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Agents"
        variant="agents"
        backdrop="ribbon"
        title={<>Agents that act, <b>not assistants that suggest.</b></>}
        lede="Each project gets an operator that reads the same logs and metrics you would, and has permission to fix what it finds."
        stage={<LatencyChart />}
      >
        <a href={SITE.signupUrl} className="btn btn-y">Put an agent on call <kbd>⏎</kbd></a>
        <Link href="#brief" className="btn btn-o">See a sample brief</Link>
      </PageHero>

      <main id="main">
        <section className="s first">
          <div className="wrap">
            <SectionHead n="01" label="On call" title="Someone is watching prod at 3 a.m." lede="The chart above is the incident. This is what the agent did during it, and what it left behind." />
            <div className="incident rv">
              <AgentConsole />
              <div className="issue">
                <div className="h mono"><span><i />Issue #318 · open</span><span>acme/api</span></div>
                <h4>p95 regression on /api/checkout after v42</h4>
                <div className="labels"><span className="tag">agent</span><span className="tag o">performance</span><span className="tag r">rolled back</span></div>
                <p>v42 added one query per order in <code style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--fg)" }}>orders.list()</code>. p95 went from 180 ms to 920 ms within three minutes of the release. Rolled back to v41 under policy <em style={{ fontStyle: "normal", color: "var(--fg)" }}>auto</em>. Query plan and diff attached.</p>
                <pre>
                  <span className="del">- items = [Item.get(id) for id in order.item_ids]</span>{"\n"}
                  <span className="add">+ items = Item.get_many(order.item_ids)</span>
                </pre>
                <div className="by mono"><span>opened by optivian-agent</span><span>09:14:41</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="02" label="The loop" title="The same loop an on-call engineer runs." lede="Four steps. Each one leaves an artifact you can read afterwards." />
            <div className="trail rv">
              {TRAIL.map(([k, h, p, y, art]) => (
                <div key={k}>
                  <div className="rail"><i className={y || undefined} /></div>
                  <div className="txt"><span className="k mono">{k}</span><h3>{h}</h3><p>{p}</p></div>
                  <div className="art">
                    <div className="stamp">{art[0]}</div>
                    {art.slice(1).map((l) => <div key={l}>{l}</div>)}
                  </div>
                </div>
              ))}
            </div>
            <TradeOff>
              <b>The agent never edits your code.</b> It can roll back, restart, scale and open an issue with the evidence. The fix itself is written by a person and lands through your normal review.
            </TradeOff>
          </div>
        </section>

        <section className="s" id="policy">
          <div className="wrap">
            <SectionHead n="03" label="Policy" title="You decide how much it can do." lede="One policy per project. Change it any time. The agent never goes beyond it." />
            <div className="policy rv">
              <pre>
                <span className="d"># agent policy · acme-api</span>{"\n"}
                policy: <span className="y">auto</span>        <span className="d"># watch | ask | auto</span>{"\n\n"}
                <span className="d"># what auto may do on its own</span>{"\n"}
                rollback: true{"\n"}
                restart:  true{"\n"}
                scale:{"\n"}
                {"  "}floor: 1{"\n"}
                {"  "}ceiling: 8{"\n\n"}
                <span className="d"># never, in any mode</span>{"\n"}
                edit_code: <span className="r">false</span>
              </pre>
              <table className="matrix">
                <thead><tr><th>Action</th><th>Watch</th><th>Ask</th><th className="hl">Auto</th></tr></thead>
                <tbody>
                  {MATRIX.map(([a, w, k, u]) => (
                    <tr key={a}><td>{a}</td><td className={w}>{MARK[w]}</td><td className={k}>{MARK[k]}</td><td className={u}>{MARK[u]}</td></tr>
                  ))}
                  <tr className="nev"><td>Edit your code</td><td className="never">never</td><td className="never">never</td><td className="never">never</td></tr>
                </tbody>
              </table>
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
                  <h3>One page per project. If nothing changed, one line.</h3>
                  <ul>
                    <li>p95 latency and error-rate changes, by endpoint</li>
                    <li>Releases shipped, and any that were rolled back</li>
                    <li>Cost drift and right-sizing suggestions</li>
                    <li>Incidents, and what the agent fixed on its own</li>
                  </ul>
                  <Link href="/blog/weekly-performance-brief/" className="mono" style={{ color: "var(--yellow)", marginTop: 8 }}>Read the announcement →</Link>
                </div>
                <div className="viz" style={{ padding: 30, minHeight: 360 }}>
                  <div className="brief">
                    <h4>acme-api · week 38</h4>
                    <div className="m">Sample brief · Monday 09:00</div>
                    <div className="kv">
                      <div><b>176ms</b><span>p95</span></div>
                      <div><b>0.2%</b><span>Errors</span></div>
                      <div><b>−18%</b><span>Cost</span></div>
                    </div>
                    <ul>
                      <li>Rolled back v42 after an N+1 query raised p95</li>
                      <li>Opened issue #318 with the query plan</li>
                      <li>Suggests a smaller instance for the worker</li>
                      <li>No other change worth your time this week</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCta
        band="Policy: watch, ask or auto"
        title="Put an agent on call for your app tonight."
        body="Every project gets the agent from its first deploy. Start it in watch mode, read what it finds for a week, then hand it the keys."
        specs={[["Modes", "3"], ["Actions", "ROLLBACK · RESTART · SCALE"], ["Code edits", "NEVER"], ["Report", "MONDAYS"]]}
      />
    </>
  );
}
