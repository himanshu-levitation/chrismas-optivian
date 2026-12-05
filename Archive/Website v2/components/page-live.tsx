"use client";

/**
 * Per-page live visuals. Each product page gets its own hero stage so the
 * pages stop looking like one template with a different headline. Every
 * piece renders a complete static state without JS and stays still under
 * prefers-reduced-motion.
 */
import { useEffect, useRef, useState } from "react";
import { useReplay } from "@/components/home-live";
import LogoMark from "@/components/logo-mark";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Platform: a release moving through the pipeline ---------- */
const STAGES = [
  ["Push", "main ← 9f3c2a1 · feat: retry on checkout", "0:00"],
  ["Build", "node:22 · cache hit 83% · image 142 MB", "0:38"],
  ["Scan", "0 critical · 0 high · promoted", "0:51"],
  ["Deploy", "2/2 replicas healthy · eu-central", "1:24"],
  ["Scale", "floor 1 · ceiling 8 · running 2", "1:24"],
  ["Heal", "agent watching p95 · rollback armed", "1:25"],
] as const;

export function ReleaseTimeline() {
  // n = number of completed stages; stage n is "running".
  const n = useReplay(STAGES.length + 1, 400, 1100, 12000);
  return (
    <div className="stage" aria-label="Simulated release timeline">
      <div className="bar"><span><i />release v42</span><span>acme-api · eu-central</span></div>
      <div className="tl">
        {STAGES.map(([name, detail, t], i) => {
          const state = i < n - 1 ? "done" : i === n - 1 ? "run" : "";
          return (
            <div key={name} className={`${state} ${i === 5 ? "agent" : ""}`.trim()}>
              <i />
              <b>{name}</b>
              <span>{state ? detail : "queued"}</span>
              <span className="t">{state === "done" ? t : ""}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Agents: p95 during an incident, with the rollback marker ---------- */
const P95: readonly number[] = [
  178, 182, 176, 184, 179, 181, 177, 183, 180, 178, 182, 179, 181, 176,
  240, 390, 560, 720, 860, 910, 925, 918, 930, 922, 915, 928,
  420, 210, 178, 176, 180, 177, 179, 176, 181, 178,
];
const W = 480, H = 200, PAD = { l: 34, r: 12, t: 14, b: 24 };
const X = (i: number) => PAD.l + (i / (P95.length - 1)) * (W - PAD.l - PAD.r);
const Y = (v: number) => PAD.t + (1 - v / 1000) * (H - PAD.t - PAD.b);
const LINE = P95.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
const AREA = `${LINE} L${X(P95.length - 1).toFixed(1)},${Y(0)} L${X(0).toFixed(1)},${Y(0)} Z`;

export function LatencyChart() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(!reduced()), []);
  const spikeAt = 14, backAt = 26;
  return (
    <div className="stage chart" aria-label="Simulated p95 latency chart during an incident">
      <div className="bar" style={{ padding: "0 0 10px", marginBottom: 6 }}><span><i />p95 · /api/checkout</span><span>09:05 – 09:20</span></div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img">
        <g className="grid">
          {[0, 250, 500, 750, 1000].map((v) => <line key={v} x1={PAD.l} x2={W - PAD.r} y1={Y(v)} y2={Y(v)} />)}
        </g>
        <g className="axis">
          {[0, 500, 1000].map((v) => <text key={v} x={PAD.l - 6} y={Y(v) + 3} textAnchor="end">{v}</text>)}
          <text x={X(0)} y={H - 6}>09:05</text>
          <text x={X(P95.length - 1)} y={H - 6} textAnchor="end">09:20</text>
        </g>
        <path className="area" d={AREA} />
        <path className={`line ${animate ? "draw" : ""}`} d={LINE} />
        <g className="mark bad">
          <line x1={X(spikeAt)} x2={X(spikeAt)} y1={PAD.t} y2={H - PAD.b} />
          <text x={X(spikeAt) + 5} y={PAD.t + 10}>v42 live 09:11</text>
        </g>
        <g className="mark">
          <line x1={X(backAt)} x2={X(backAt)} y1={PAD.t} y2={H - PAD.b} />
          <text x={X(backAt) + 5} y={PAD.t + 24}>rollback → v41</text>
          <circle className="dot" cx={X(backAt)} cy={Y(P95[backAt] ?? 0)} r={3.5} />
        </g>
      </svg>
      <div className="legend"><span>peak <b>930 ms</b></span><span>after rollback <b>176 ms</b></span><span>dropped <b>0</b></span></div>
    </div>
  );
}

/* ---------- Infrastructure: how a request travels ---------- */
export function Topology() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => setAnimate(!reduced()), []);
  const Box = ({ x, y, w, h, k, v, hot }: { x: number; y: number; w: number; h: number; k: string; v: string; hot?: boolean }) => (
    <g>
      <rect className={`box ${hot ? "hot" : ""}`} x={x} y={y} width={w} height={h} />
      <text className={hot ? "ink" : "k"} x={x + 10} y={y + 15}>{k}</text>
      <text className={hot ? "ink" : ""} x={x + 10} y={y + 30}>{v}</text>
    </g>
  );
  // Left to right: internet → edge → router → replicas; replicas → data (dashed = private mesh).
  const toEdge = "M22,64 L58,64";
  const edgeRouter = "M162,64 L184,64";
  const r1 = "M296,64 L322,64 L322,44 L352,44";
  const r2 = "M296,64 L322,64 L322,84 L352,84";
  const d1 = "M412,102 L412,120 L412,150 L448,150";
  const d2 = "M412,102 L412,192 L448,192";
  return (
    <div className="stage topo" aria-label="Diagram of a request reaching a service">
      <div className="bar" style={{ margin: "0 -12px 4px", padding: "9px 14px" }}><span><i />request path</span><span>eu-central</span></div>
      <svg viewBox="0 0 560 240" role="img">
        <rect className="zone" x={176} y={14} width={372} height={214} />
        <text className="k" x={186} y={222}>private network · one tenant</text>
        <text className="k" x={8} y={50}>Internet</text>
        <circle cx={16} cy={64} r={3} fill="var(--dim)" />
        <path className="wire" d={toEdge} />
        <path className="wire" d={edgeRouter} />
        <path className="wire" d={r1} />
        <path className="wire" d={r2} />
        <path className="wire priv" d={d1} />
        <path className="wire priv" d={d2} />
        <Box x={58} y={44} w={104} h={40} k="Edge" v="TLS · DDoS" />
        <Box x={184} y={44} w={112} h={40} k="Router" v="healthy only" />
        <Box x={352} y={26} w={124} h={36} k="Service" v="replica 1" hot />
        <Box x={352} y={66} w={124} h={36} k="Service" v="replica 2" />
        <Box x={448} y={132} w={96} h={36} k="Postgres" v="NVMe · PITR" />
        <Box x={448} y={174} w={96} h={36} k="Redis" v="cache · queue" />
        <text className="k" x={196} y={150}>Nightly snapshots</text>
        <text className="k" x={196} y={162}>→ object storage</text>
        <path className="wire priv" d="M448,150 L320,150" />
        {animate ? (
          <>
            <circle className="pkt in" r={3}><animateMotion dur="1.8s" repeatCount="indefinite" path={`M16,64 L162,64 L184,64 L296,64 L322,64 L322,44 L352,44`} /></circle>
            <circle className="pkt in" r={3}><animateMotion dur="1.8s" begin="0.9s" repeatCount="indefinite" path={`M16,64 L162,64 L184,64 L296,64 L322,64 L322,84 L352,84`} /></circle>
            <circle className="pkt" r={2.5}><animateMotion dur="1.4s" begin="0.4s" repeatCount="indefinite" path={d1} /></circle>
            <circle className="pkt" r={2.5}><animateMotion dur="1.4s" begin="1.1s" repeatCount="indefinite" path={d2} /></circle>
          </>
        ) : (
          <>
            <circle className="pkt in" r={3} cx={120} cy={64} />
            <circle className="pkt" r={2.5} cx={412} cy={130} />
          </>
        )}
      </svg>
    </div>
  );
}

/* ---------- Templates: a template being provisioned ---------- */
type Seg = readonly [string, string?];
const PROV: ReadonlyArray<readonly Seg[]> = [
  [["$", "d"], [" optivian init "], ["next-postgres", "y"]],
  [["✓", "ok"], [" fork      github.com/acme/next-postgres"]],
  [["✓", "ok"], [" postgres  attached · DATABASE_URL written"]],
  [["✓", "ok"], [" redis     attached · REDIS_URL written"]],
  [["→", "d"], [" build     node:22 · 41s"]],
  [["✓", "ok"], [" deploy    1/1 healthy · eu-central"]],
  [["✓", "ok"], [" live      https://acme.optivian.app"]],
];
export function ProvisionLog() {
  const n = useReplay(PROV.length, 500, 750, 10000);
  return (
    <div className="stage" aria-label="Simulated template provisioning log">
      <div className="bar"><span><i />optivian init</span><span>template · next-postgres</span></div>
      <div className="plog">
        {PROV.slice(0, n).map((line, i) => (
          <div key={i}>{line.map(([t, c], j) => (c ? <span key={j} className={c}>{t}</span> : t))}</div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Platform: a database appears in the environment ---------- */
const ENV_BASE = [["NODE_ENV", "production"], ["PORT", "3000"], ["SESSION_SECRET", "••••••••••••••••"]] as const;
const ENV_NEW = [["DATABASE_URL", "postgres://app:••••@pg.internal:5432/app"], ["REDIS_URL", "redis://cache.internal:6379"]] as const;
const ADD: ReadonlyArray<readonly Seg[]> = [
  [["$", "d"], [" optivian add postgres"]],
  [["✓", "ok"], [" postgres 16 · eu-central · backups nightly"]],
  [["✓", "ok"], [" DATABASE_URL written to acme-api"]],
  [["$", "d"], [" optivian add redis"]],
  [["✓", "ok"], [" redis 7 · same private network"]],
  [["✓", "ok"], [" REDIS_URL written to acme-api"]],
  [["→", "d"], [" redeploying acme-api with the new environment"]],
];
export function EnvPanel() {
  const n = useReplay(ADD.length, 400, 800, 11000);
  return (
    <div className="envblock rv">
      <div className="term" aria-label="Simulated CLI output">
        {ADD.slice(0, n).map((line, i) => (
          <div key={i}>{line.map(([t, c], j) => (c ? <span key={j} className={c}>{t}</span> : t))}</div>
        ))}
      </div>
      <div className="env mono">
        <div className="h"><span>acme-api · environment</span><span>encrypted at rest</span></div>
        {ENV_BASE.map(([k, v]) => <div key={k} className="on"><b>{k}</b><span>{v}</span></div>)}
        {ENV_NEW.map(([k, v], i) => {
          const on = n >= (i === 0 ? 3 : 6);
          return <div key={k} className={`${on ? "on new" : ""}`}><b>{k}</b><span>{on ? v : "—"}</span></div>;
        })}
      </div>
    </div>
  );
}

/* ---------- Docs: code block with a copy button ---------- */
export function CopyPre({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLPreElement>(null);
  const [done, setDone] = useState(false);
  const copy = async () => {
    const text = ref.current?.innerText.replace(/^\$ /gm, "") ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch {
      /* clipboard unavailable: nothing to do */
    }
  };
  return (
    <div className="copyable">
      <pre ref={ref}><code>{children}</code></pre>
      <button type="button" onClick={copy} aria-label="Copy to clipboard">{done ? "Copied" : "Copy"}</button>
    </div>
  );
}

/* ---------- Closing block: the Iris mark, on call ---------- */
const OC = ["watching  acme-api · eu-central", "p95       176 ms · errors 0.2%", "policy    auto · rollback armed"] as const;
export function OnCallMark() {
  const n = useReplay(OC.length, 600, 900, 8000);
  return (
    <>
      <div className="oncall"><LogoMark size={168} /></div>
      <div className="oclog" aria-hidden="true">
        {OC.slice(0, n).map((l) => <div key={l}><b>✦</b> {l}</div>)}
      </div>
    </>
  );
}
