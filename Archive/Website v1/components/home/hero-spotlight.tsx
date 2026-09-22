"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Icon, type IconName } from "@/components/home/icons";

type StatusRow = { k: string; v: string; dot: "ok" | "accent" };
type ServiceRow = { name: string; kind: string; status: string };

type Spot = {
  title: string;
  panel: string;
  bullets: string[];
  href: string;
  terminal?: boolean;
  rows?: ServiceRow[];
  status?: StatusRow[];
};

const CHIPS: { icon: IconName; name: string; desc: string }[] = [
  { icon: "monitor", name: "Web Services", desc: "Long-running apps in any language, auto-deployed." },
  { icon: "db", name: "PostgreSQL", desc: "Managed Postgres 16 with daily encrypted backups." },
  { icon: "cpu", name: "Workers", desc: "Always-on workers and queue consumers." },
  { icon: "clock", name: "Cron Jobs", desc: "Scheduled jobs with retries and run history." },
  { icon: "branch", name: "Git Deploy", desc: "Push to GitHub → live in minutes, previews on PRs." },
];

const SPOTS: Record<string, Spot> = {
  "Web Services": {
    title: "Web Services",
    panel: "Services",
    href: "/products/web-services/",
    bullets: [
      "Run apps in any language or framework — Node, Python, Go, Rails",
      "Autoscaling within plan limits, health checks, automatic restarts",
      "Custom domains with auto-renewing TLS",
    ],
    rows: [
      { name: "acme-web", kind: "Web service", status: "Live" },
      { name: "acme-api", kind: "Web service", status: "Live" },
      { name: "acme-admin", kind: "Web service", status: "Live" },
    ],
    status: [
      { k: "Connection", v: "Online", dot: "ok" },
      { k: "Region", v: "mumbai-1", dot: "accent" },
      { k: "Instances", v: "2 / 2 healthy", dot: "ok" },
      { k: "Uptime", v: "36d 12h", dot: "ok" },
    ],
  },
  PostgreSQL: {
    title: "Managed PostgreSQL",
    panel: "Databases",
    href: "/products/postgresql/",
    bullets: [
      "Postgres 16 with daily encrypted backups",
      "WAL archiving for point-in-time recovery",
      "Private networking to your services — no public exposure",
    ],
    rows: [
      { name: "acme-db", kind: "Postgres 16", status: "Healthy" },
      { name: "acme-analytics", kind: "Postgres 16", status: "Healthy" },
      { name: "acme-cache", kind: "Redis 7", status: "Healthy" },
    ],
    status: [
      { k: "Connection", v: "Online", dot: "ok" },
      { k: "Version", v: "PG 16.3", dot: "accent" },
      { k: "Last backup", v: "2h ago", dot: "ok" },
      { k: "Storage", v: "12.4 GB", dot: "accent" },
    ],
  },
  Workers: {
    title: "Background Workers",
    panel: "Workers",
    href: "/products/background-workers/",
    bullets: [
      "Always-on workers and queue consumers",
      "Same deploy pipeline as your web services",
      "Live logs with search — never tail into the void",
    ],
    rows: [
      { name: "acme-worker", kind: "Worker", status: "Live" },
      { name: "email-consumer", kind: "Worker", status: "Live" },
      { name: "pdf-renderer", kind: "Worker", status: "Live" },
    ],
    status: [
      { k: "Connection", v: "Online", dot: "ok" },
      { k: "Queue depth", v: "14 jobs", dot: "accent" },
      { k: "Throughput", v: "212 / min", dot: "ok" },
      { k: "Restarts (24h)", v: "0", dot: "ok" },
    ],
  },
  "Cron Jobs": {
    title: "Cron Jobs",
    panel: "Cron jobs",
    href: "/products/cron-jobs/",
    bullets: [
      "Cron syntax with timezone support",
      "Automatic retries and full run history",
      "Alerts when a run fails",
    ],
    rows: [
      { name: "nightly-report", kind: "0 2 * * *", status: "Passed" },
      { name: "invoice-sync", kind: "*/30 * * * *", status: "Passed" },
      { name: "db-vacuum", kind: "0 4 * * 0", status: "Passed" },
    ],
    status: [
      { k: "Last run", v: "Passed", dot: "ok" },
      { k: "Duration", v: "42s", dot: "accent" },
      { k: "Next run", v: "in 3h 12m", dot: "accent" },
      { k: "Failures (7d)", v: "0", dot: "ok" },
    ],
  },
  "Git Deploy": {
    title: "Git-native deploys",
    panel: "Deploys",
    href: "/products/git-deploy/",
    terminal: true,
    bullets: [
      "Every push gets a build, every PR gets its own preview URL",
      "Same pipeline for web services, workers, and cron jobs",
      "Instant rollback to any previous deploy",
    ],
  },
};

export function HeroSpotlight() {
  const [active, setActive] = useState<string>("Git Deploy");
  const spot = SPOTS[active] ?? SPOTS["Git Deploy"]!;

  return (
    <header className="max-w-[1200px] mx-auto px-8 max-[680px]:px-[18px] pt-[84px] pb-14 text-center">
      <h1 className="font-extrabold text-[62px] max-[900px]:text-[46px] max-[560px]:text-[36px] tracking-[-0.03em] leading-[1.08] mx-auto max-w-[840px] [text-wrap:balance] m-0">
        The fastest way to deploy for modern teams
      </h1>
      <p className="text-[18px] leading-[1.65] text-[var(--color-text-2)] max-w-[640px] mx-auto mt-[22px] [text-wrap:pretty]">
        Push code from GitHub and go live in minutes. One platform for your apps, databases,
        workers, and cron jobs — with India-first billing on global bare-metal infrastructure.
      </p>
      <div className="flex justify-center items-center gap-[18px] mt-[34px]">
        <Link
          href={SITE.signupUrl}
          className="bg-[var(--color-text)] text-[var(--color-bg)] text-[15.5px] font-semibold py-[13px] px-[26px] rounded-full transition-all duration-200 hover:bg-[var(--color-accent)] hover:-translate-y-px hover:shadow-[0_10px_24px_rgba(102,68,232,0.30)] active:scale-[0.97]"
        >
          Start deploying
        </Link>
        <Link
          href="/contact/"
          className="text-[var(--color-text)] text-[15px] font-semibold underline underline-offset-4 hover:text-[var(--color-accent)]"
        >
          Contact sales
        </Link>
      </div>

      {/* Feature chip tabs (click to switch spotlight) */}
      <div
        className="grid grid-cols-5 max-[1000px]:grid-cols-3 max-[560px]:grid-cols-2 gap-3.5 max-w-[1120px] mx-auto mt-[60px] text-left"
        role="tablist"
        aria-label="Platform primitives"
      >
        {CHIPS.map((c) => {
          const on = c.name === active;
          return (
            <button
              key={c.name}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(c.name)}
              className={`cursor-pointer text-left rounded-[14px] border py-5 px-[18px] min-h-[118px] flex flex-col gap-[9px] transition-all duration-150 hover:-translate-y-0.5 ${
                on
                  ? "bg-[var(--color-accent)] border-[var(--color-accent)] shadow-[0_16px_40px_rgba(102,68,232,0.30)]"
                  : "bg-[var(--color-panel)] border-[var(--color-line)] hover:shadow-[0_10px_28px_rgba(23,23,27,0.10)]"
              }`}
            >
              <span className={`h-6 ${on ? "text-white" : "text-[var(--color-text)]"}`}>
                <Icon name={c.icon} />
              </span>
              <span
                className={`font-[family-name:var(--font-display)] font-bold text-[14px] ${
                  on ? "text-white" : "text-[var(--color-text)]"
                }`}
              >
                {c.name}
              </span>
              <span
                className={`text-[12.5px] leading-[1.5] ${
                  on ? "text-[var(--color-on-accent-2)]" : "text-[var(--color-text-2)]"
                }`}
              >
                {c.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product spotlight card (switches with tabs) */}
      <div className="max-w-[1120px] mx-auto mt-5 bg-[var(--color-panel)] border border-[var(--color-line)] rounded-[20px] py-14 px-12 max-[900px]:py-9 max-[900px]:px-6 grid grid-cols-[0.85fr_1.15fr] max-[900px]:grid-cols-1 gap-14 max-[900px]:gap-9 items-center text-left">
        <div>
          <div className="text-[12px] font-bold tracking-[0.14em] uppercase text-[var(--color-accent)] mb-3.5">
            Product
          </div>
          <h2 className="font-extrabold text-[34px] max-[560px]:text-[28px] tracking-[-0.02em] leading-[1.12] m-0">
            {spot.title}
          </h2>
          <div className="flex flex-col gap-3 mt-[22px]">
            {spot.bullets.map((b) => (
              <div
                key={b}
                className="flex gap-2.5 text-[14.5px] leading-[1.55] text-[var(--color-text-2)]"
              >
                <span className="text-[var(--color-accent)] shrink-0" aria-hidden="true">
                  ◆
                </span>
                <span>{b}</span>
              </div>
            ))}
          </div>
          <Link
            href={spot.href}
            className="inline-block mt-[26px] bg-[var(--color-text)] text-[var(--color-bg)] text-[14px] font-semibold py-[11px] px-[22px] rounded-full transition-colors duration-200 hover:bg-[var(--color-accent)]"
          >
            Learn more
          </Link>
        </div>

        {spot.terminal ? <SpotTerminal /> : <SpotDashboard spot={spot} />}
      </div>
    </header>
  );
}

function SpotTerminal() {
  return (
    <div className="bg-[var(--color-term)] border border-[var(--color-term-line)] rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(102,68,232,0.18)]">
      <div className="flex items-center gap-2 py-[13px] px-[18px] border-b border-[var(--color-term-line)]">
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-term-dot)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-term-dot)]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-term-dot)]" />
        <span className="ml-auto font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--color-term-muted)]">
          optivian — zsh
        </span>
      </div>
      <div className="py-5 px-6 pb-6 font-[family-name:var(--font-mono)] text-[13px] leading-[2.05] text-[var(--color-term-text)] text-left">
        <div>
          <span className="text-[var(--color-accent-lav)]">$</span> optivian deploy --prod
        </div>
        <div className="text-[var(--color-term-dim)]">
          › Building application <span className="text-[var(--color-accent-lav)]">✓</span> 38.2s
        </div>
        <div className="text-[var(--color-term-dim)]">
          › Provisioning database <span className="text-[var(--color-accent-lav)]">✓</span>
        </div>
        <div className="text-[var(--color-term-dim)]">
          › Deploying to mumbai-1, singapore-1{" "}
          <span className="text-[var(--color-accent-lav)]">✓</span>
        </div>
        <div className="text-[var(--color-term-dim)]">
          › Health checks passed <span className="text-[var(--color-accent-lav)]">✓</span>
        </div>
        <div className="mt-1.5 text-[var(--color-accent-lav)] font-bold">
          ✓ Live at https://acme-web.optivian.app
        </div>
        <div>
          <span className="text-[var(--color-accent-lav)]">$</span>{" "}
          <span
            className="inline-block w-2 h-4 bg-[var(--color-accent-lav)] align-text-bottom"
            style={{ animation: "blink 1.1s infinite" }}
          />
        </div>
      </div>
    </div>
  );
}

function SpotDashboard({ spot }: { spot: Spot }) {
  return (
    <div className="relative pr-6 pb-[18px] max-[900px]:pr-0">
      {/* Laptop dashboard */}
      <div className="bg-[var(--color-term)] rounded-t-[18px] rounded-b-lg pt-3 px-3 shadow-[0_24px_60px_rgba(23,22,29,0.22)]">
        <div className="bg-[var(--color-bg)] rounded-t-lg overflow-hidden">
          <div className="flex items-center gap-2 py-2.5 px-3.5 border-b border-[var(--color-line-2)] bg-[var(--color-panel)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-line-3)]" />
            <span className="w-2 h-2 rounded-full bg-[var(--color-line-3)]" />
            <span className="w-2 h-2 rounded-full bg-[var(--color-line-3)]" />
            <span className="ml-2 bg-[var(--color-panel-3)] rounded-md py-[3px] px-3 text-[10.5px] text-[var(--color-text-2)] font-[family-name:var(--font-mono)]">
              app.optivian.cloud/acme-web
            </span>
          </div>
          <div className="py-4 px-[18px] pb-[22px] bg-[var(--color-panel)]">
            <div className="flex items-center justify-between mb-3">
              <div className="font-[family-name:var(--font-display)] font-bold text-[13.5px]">
                {spot.panel}
              </div>
              <div className="bg-[var(--color-text)] text-[var(--color-bg)] text-[10.5px] font-semibold py-[5px] px-3 rounded-full">
                New service
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {(spot.rows ?? []).map((r) => (
                <div
                  key={r.name}
                  className="grid grid-cols-[1.3fr_1fr_auto] items-center gap-2.5 border border-[var(--color-line-2)] rounded-lg py-[9px] px-3 text-[11px]"
                >
                  <div className="font-semibold font-[family-name:var(--font-mono)] text-[10.5px]">
                    {r.name}
                  </div>
                  <div className="text-[var(--color-text-2)]">{r.kind}</div>
                  <div className="flex items-center gap-[5px] text-[var(--color-ok)] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-ok-dot)]" />
                    {r.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Floating status card */}
      <div className="absolute top-[26px] -right-1.5 w-60 bg-[var(--color-panel)] border border-[var(--color-line)] rounded-[14px] shadow-[0_20px_48px_rgba(23,23,27,0.16)] py-4 px-[18px] text-left max-[900px]:hidden">
        <div className="flex items-center gap-2 mb-3">
          <span className="grid place-items-center w-[22px] h-[22px] rounded-md bg-[var(--color-text)] text-[var(--color-bg)] font-[family-name:var(--font-display)] font-extrabold text-[11px]">
            O
          </span>
          <span className="font-[family-name:var(--font-display)] font-bold text-[13px]">
            Optivian Status
          </span>
        </div>
        <div className="flex flex-col">
          {(spot.status ?? []).map((s) => (
            <div
              key={s.k}
              className="flex items-center justify-between py-[7px] border-t border-[var(--color-panel-3)] text-[12px]"
            >
              <span className="text-[var(--color-text-2)]">{s.k}</span>
              <span className="flex items-center gap-1.5 font-semibold">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    s.dot === "ok" ? "bg-[var(--color-ok-dot)]" : "bg-[var(--color-accent)]"
                  }`}
                />
                {s.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
