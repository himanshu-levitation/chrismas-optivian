import { Icon, type IconName } from "@/components/home/icons";

const DASH_ROWS = [
  { name: "acme-web", kind: "Web service", region: "mumbai-1", status: "Live" },
  { name: "acme-api", kind: "Web service", region: "mumbai-1", status: "Live" },
  { name: "acme-worker", kind: "Background worker", region: "singapore-1", status: "Live" },
  { name: "acme-db", kind: "PostgreSQL 16", region: "mumbai-1", status: "Healthy" },
];

const TRIO: { icon: IconName; name: string; desc: string }[] = [
  {
    icon: "spark",
    name: "Installation takes minutes",
    desc: "Connect GitHub, pick a repo, and your first deploy goes live before your coffee cools.",
  },
  {
    icon: "swap",
    name: "Switching is easy",
    desc: "Procfile-style mental model. Migrating from Heroku, Vercel, or Render takes an afternoon.",
  },
  {
    icon: "grid",
    name: "Everything in one place",
    desc: "Apps, databases, workers, cron, logs, and billing — one dashboard, one CLI, one invoice.",
  },
];

const SIDEBAR = ["Databases", "Cron jobs", "Logs", "Env vars", "Billing"];

export function DxSection() {
  return (
    <section id="dx" className="max-w-[1200px] mx-auto px-8 max-[680px]:px-[18px]">
      <div className="bg-[var(--color-cobalt)] rounded-3xl pt-[72px] px-16 pb-16 max-[900px]:px-6 max-[900px]:pt-12 max-[900px]:pb-10 text-center">
        <h2 className="font-extrabold text-[44px] max-[680px]:text-[32px] tracking-[-0.02em] text-white m-0 leading-[1.12] [text-wrap:balance]">
          Push to a branch.
          <br />
          Get a URL.
        </h2>
        <p className="text-[16.5px] leading-[1.65] text-[var(--color-on-cobalt-2)] max-w-[560px] mx-auto mt-[18px] [text-wrap:pretty]">
          Connect a GitHub repo and every push gets a build, every PR gets its own preview URL.
          Same flow whether it&apos;s a Next.js app, a Django service, or a background worker.
        </p>
        <div className="inline-flex gap-1.5 bg-white/[0.14] rounded-full p-[5px] mt-7 text-[13px] font-semibold">
          <span className="bg-white text-[var(--color-cobalt)] py-[7px] px-[18px] rounded-full">
            Deploy
          </span>
          <span className="text-[var(--color-on-cobalt-2)] py-[7px] px-[18px]">Logs</span>
          <span className="text-[var(--color-on-cobalt-2)] py-[7px] px-[18px]">Env</span>
          <span className="text-[var(--color-on-cobalt-2)] py-[7px] px-[18px] max-[560px]:hidden">Rollback</span>
        </div>

        {/* Dashboard mockup */}
        <div className="max-w-[920px] mx-auto mt-9 bg-[var(--color-panel)] rounded-2xl shadow-[0_32px_80px_rgba(10,20,80,0.35)] overflow-hidden text-left">
          <div className="flex items-center gap-2.5 py-3 px-[18px] border-b border-[var(--color-line-2)] bg-[var(--color-panel-2)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-line-3)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-line-3)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-line-3)]" />
            <span className="ml-2.5 bg-[var(--color-panel-3)] rounded-[7px] py-1 px-3.5 text-[12px] text-[var(--color-text-2)] font-[family-name:var(--font-mono)]">
              app.optivian.cloud/acme-web
            </span>
          </div>
          <div className="grid grid-cols-[170px_1fr] max-[680px]:grid-cols-1">
            <div className="border-r border-[var(--color-line-2)] max-[680px]:hidden py-[18px] px-3.5 flex flex-col gap-1 text-[13.5px] font-medium text-[var(--color-text-2)]">
              <div className="bg-[var(--color-accent-soft)] text-[var(--color-accent)] rounded-lg py-2 px-3 font-semibold">
                Services
              </div>
              {SIDEBAR.map((s) => (
                <div key={s} className="py-2 px-3">
                  {s}
                </div>
              ))}
            </div>
            <div className="py-5 px-6 pb-[26px]">
              <div className="flex items-center justify-between mb-4">
                <div className="font-[family-name:var(--font-display)] font-bold text-[16px]">
                  Services
                </div>
                <div className="bg-[var(--color-text)] text-[var(--color-bg)] text-[12.5px] font-semibold py-[7px] px-4 rounded-full">
                  New service
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                {DASH_ROWS.map((r) => (
                  <div
                    key={r.name}
                    className="grid grid-cols-[1.4fr_1fr_1fr_auto] max-[560px]:grid-cols-[1.4fr_1fr_auto] items-center gap-3 border border-[var(--color-line-2)] rounded-[10px] py-3 px-4 text-[13px]"
                  >
                    <div className="font-semibold font-[family-name:var(--font-mono)] text-[12.5px]">
                      {r.name}
                    </div>
                    <div className="text-[var(--color-text-2)]">{r.kind}</div>
                    <div className="text-[var(--color-text-2)] max-[560px]:hidden">{r.region}</div>
                    <div className="flex items-center gap-1.5 text-[var(--color-ok)] font-semibold">
                      <span className="w-[7px] h-[7px] rounded-full bg-[var(--color-ok-dot)]" />
                      {r.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trio under the blue block */}
      <div className="grid grid-cols-3 max-[900px]:grid-cols-1 gap-10 max-w-[1060px] mx-auto mt-12 px-5 max-[900px]:px-0">
        {TRIO.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <div className="text-[var(--color-accent)] h-6">
              <Icon name={f.icon} />
            </div>
            <div className="font-[family-name:var(--font-display)] font-bold text-[15.5px]">
              {f.name}
            </div>
            <div className="text-[14px] leading-[1.6] text-[var(--color-text-2)]">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
