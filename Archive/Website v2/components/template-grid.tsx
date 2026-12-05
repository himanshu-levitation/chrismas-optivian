"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

type Tpl = { name: string; lang: string; kind: "Web" | "API" | "Worker" | "Static" | "Docker"; shot: string; body: React.ReactNode; blurb: string; includes: readonly string[] };

export const TEMPLATES: readonly Tpl[] = [
  {
    name: "Next.js + Postgres", lang: "TS", kind: "Web", shot: "a",
    blurb: "App Router, a Postgres database and migrations wired to run on deploy.",
    includes: ["Postgres", "Migrations", "Preview URLs"],
    body: <pre><span className="d">$</span> optivian init <span className="y">next-postgres</span>{"\n"}<span className="ok">✓</span> repo created{"\n"}<span className="ok">✓</span> postgres attached{"\n"}<span className="ok">✓</span> https://acme.optivian.app<span className="caret" /></pre>,
  },
  { name: "Static site", lang: "HTML", kind: "Static", shot: "b", blurb: "Plain HTML, CSS and JS served with TLS and a custom domain.", includes: ["TLS", "Custom domain"], body: <span className="lg">Hello, world.</span> },
  {
    name: "FastAPI service", lang: "PY", kind: "API", shot: "c",
    blurb: "A typed Python API with a health check and a Postgres connection.",
    includes: ["Postgres", "Health check"],
    body: <pre>{"GET  /health     200  3ms\nPOST /v1/orders  201 41ms\nGET  /v1/orders  200 12ms"}<span className="caret" /></pre>,
  },
  { name: "Queue worker + Redis", lang: "NODE", kind: "Worker", shot: "d", blurb: "A background worker consuming jobs from a Redis queue.", includes: ["Redis", "No public port"], body: <span className="lg">Worker</span> },
  {
    name: "Docker Compose app", lang: "YAML", kind: "Docker", shot: "e",
    blurb: "Web, database and cache from one compose file.",
    includes: ["Per-service logs", "Private network"],
    body: <pre><span className="d">services:</span>{"\n  web:   "}<span className="y">build: .</span>{"\n  db:    postgres:16\n  cache: redis:7"}</pre>,
  },
  {
    name: "Any Dockerfile", lang: "DOCKER", kind: "Docker", shot: "f",
    blurb: "Bring your own Dockerfile. We build it as is.",
    includes: ["Built as written"],
    body: <pre><span className="d">FROM</span>{" node:22-alpine\n"}<span className="d">COPY</span>{" . .\n"}<span className="d">RUN</span>{"  npm ci && npm run build\n"}<span className="d">CMD</span>{'  ["node","server.js"]'}</pre>,
  },
];

const KINDS = ["All", "Web", "API", "Worker", "Static", "Docker"] as const;

export default function TemplateGrid() {
  const [kind, setKind] = useState<(typeof KINDS)[number]>("All");
  const shown = TEMPLATES.filter((t) => kind === "All" || t.kind === kind);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter templates">
        {KINDS.map((k) => (
          <button key={k} type="button" className={k === kind ? "on" : undefined} aria-pressed={k === kind} onClick={() => setKind(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="tgrid">
        {shown.map((t) => (
          <a key={t.name} className="tcard" href={SITE.signupUrl}>
            <div className={`shot ${t.shot}`}>{t.body}</div>
            <div className="meta"><span>{t.name}</span><span>{t.lang} <em>· deploy →</em></span></div>
            <p className="tblurb">{t.blurb}</p>
            <div className="inc">{t.includes.map((i) => <span key={i}>{i}</span>)}</div>
          </a>
        ))}
      </div>
    </>
  );
}
