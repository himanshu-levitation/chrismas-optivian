"use client";

/**
 * Small animated pieces of the homepage, ported from the HTML preview's inline
 * scripts. Every one of them renders a complete static state without JS and
 * stays still under prefers-reduced-motion.
 */
import { useEffect, useState } from "react";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Region markers along the hero horizon (desktop only). */
const REGIONS = [["EU-CENTRAL", 0.6, 0.44], ["US-EAST", 0.74, 0.3], ["AP-SOUTH", 0.9, 0.36], ["EU-WEST", 0.52, 0.62]] as const;
export function HeroRegions() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(innerWidth > 980), []);
  return (
    <div className="regions mono" aria-hidden="true">
      {show &&
        REGIONS.map(([name, x, y]) => (
          <span key={name} style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
            <i />
            {name}
          </span>
        ))}
    </div>
  );
}

type Seg = readonly [string, string?];
const TERM: ReadonlyArray<readonly Seg[]> = [
  [["$", "d"], [" git push origin main"]],
  [["→", "d"], [" build   node:22 · cache hit 83%"]],
  [["✓", "ok"], [" built in 38s · image 142 MB"]],
  [["✓", "ok"], [" scan    0 critical · 0 high"]],
  [["✓", "ok"], [" deploy  2/2 healthy · eu-central"]],
  [["✦", "y"], [" agent   watching p95 on /api/checkout"]],
  [["✓", "ok"], [" live    https://acme.optivian.app"]],
];

/** Replays `count` items on an interval: 0..count revealed over time. */
export function useReplay(count: number, firstMs: number, stepMs: number, loopMs: number) {
  const [n, setN] = useState(count);
  useEffect(() => {
    if (reduced()) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const play = () => {
      setN(0);
      for (let i = 0; i < count; i++) timers.push(setTimeout(() => setN(i + 1), firstMs + i * stepMs));
    };
    play();
    const loop = setInterval(play, loopMs);
    return () => {
      clearInterval(loop);
      timers.forEach(clearTimeout);
    };
  }, [count, firstMs, stepMs, loopMs]);
  return n;
}

export function HeroTerminal() {
  const n = useReplay(TERM.length, 500, 700, 9000);
  return (
    <div className="hero-term" aria-label="Simulated deploy log">
      <div className="bar"><span /><span /><span /></div>
      <div id="tlog">
        {TERM.slice(0, n).map((line, i) => (
          <div key={i}>
            {line.map(([text, cls], j) => (cls ? <span key={j} className={cls}>{text}</span> : text))}
          </div>
        ))}
      </div>
    </div>
  );
}

const AGENT: ReadonlyArray<readonly Seg[]> = [
  [["09:14:02", "d"], [" "], ["✦", "y"], [" p95 /api/checkout 180ms → 920ms"]],
  [["09:14:05", "d"], [" "], ["✦", "y"], [" correlates with release v42 (09:11)"]],
  [["09:14:09", "d"], [" "], ["✦", "y"], [" diff: N+1 query in orders.list()"]],
  [["09:14:11", "d"], [" "], ["!", "r"], [" error rate 0.2% → 4.1%"]],
  [["09:14:12", "d"], [" "], ["✦", "y"], [" rolling back to v41 (policy: auto)"]],
  [["09:14:40", "d"], [" "], ["✓", "ok"], [" p95 back to 176ms · 0 dropped requests"]],
  [["09:14:41", "d"], [" "], ["✦", "y"], [" opened issue #318 with the query plan"]],
];

export function AgentConsole() {
  const n = useReplay(AGENT.length, 300, 900, 11000);
  return (
    <div className="console">
      <div className="dots"><i /><i /><i /></div>
      <div id="alog">
        {AGENT.map((line, i) => (
          <div key={i} className={i < n ? "in" : undefined}>
            {line.map(([text, cls], j) => (cls ? <span key={j} className={cls}>{text}</span> : text))}
          </div>
        ))}
      </div>
    </div>
  );
}

const DNS = ["api.acme.com", "verify ownership", "issue certificate", "route traffic"] as const;
export function DnsSteps() {
  const [step, setStep] = useState<number>(DNS.length);
  useEffect(() => {
    if (reduced()) return;
    let i = 0;
    const tick = () => {
      setStep(i);
      i = (i + 1) % (DNS.length + 2);
    };
    tick();
    const id = setInterval(tick, 800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="v-dns">
      {DNS.map((d, i) => (
        <div key={d} className={i < step ? "on" : undefined}>
          <i />
          {d}
        </div>
      ))}
    </div>
  );
}

export function CostTicker() {
  const [v, setV] = useState(2340);
  useEffect(() => {
    if (reduced()) return;
    let cv = 2860;
    const id = setInterval(() => {
      cv = cv <= 2340 ? 2860 : cv - 26;
      setV(cv);
    }, 90);
    return () => clearInterval(id);
  }, []);
  return <span id="cost">${v.toLocaleString("en-US")}</span>;
}

const NODE_COUNT = 48;
export function Rack() {
  const [nodes, setNodes] = useState<string[]>(() => Array.from({ length: NODE_COUNT }, () => ""));
  const [bars, setBars] = useState<number[]>([0.5, 0.5, 0.5, 0.5]);
  useEffect(() => {
    const tick = () => {
      setNodes(Array.from({ length: NODE_COUNT }, () => {
        const r = Math.random();
        return r < 0.28 ? "a" : r < 0.55 ? "b" : r < 0.8 ? "c" : "";
      }));
      setBars(Array.from({ length: 4 }, () => 0.25 + Math.random() * 0.6));
    };
    tick();
    if (reduced()) return;
    const id = setInterval(tick, 1600);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <div className="nodes">{nodes.map((c, i) => <i key={i} className={c || undefined} />)}</div>
      <div className="rack-foot mono"><span>Nodes</span><span>CPU</span><span>Mem</span><span>Net</span></div>
      <div className="rack-bars">
        {bars.map((w, i) => <i key={i} style={{ ["--w" as string]: w.toFixed(2) }} />)}
      </div>
    </>
  );
}
