const STATS = [
  {
    tag: "Median deploy time",
    value: "<60s",
    label: "From git push to live URL, measured across all builds.",
  },
  {
    tag: "Uptime SLA",
    value: "99.9%",
    label: "Backed by health checks and automatic restarts.",
  },
  {
    tag: "Starting price",
    value: "₹500",
    label: "Per month, as usage credit — not a per-seat tax.",
  },
];

export function StatsCards() {
  return (
    <section className="max-w-[1200px] mx-auto px-8 max-[680px]:px-[18px] pt-16 pb-20">
      <h2 className="font-extrabold text-[40px] max-[680px]:text-[30px] tracking-[-0.02em] text-center m-0 leading-[1.15]">
        <span className="text-[var(--color-muted)] font-semibold">
          Built for the team that ships.
        </span>
        <br />
        Whatever stage you&apos;re at.
      </h2>
      <div className="grid grid-cols-3 max-[900px]:grid-cols-1 gap-4 mt-11">
        {STATS.map((s) => (
          <div
            key={s.tag}
            className="bg-[var(--color-panel)] border border-[var(--color-line)] rounded-2xl py-[30px] px-7"
          >
            <div className="text-[13px] font-semibold text-[var(--color-text-2)]">{s.tag}</div>
            <div className="font-[family-name:var(--font-display)] font-extrabold text-[44px] tracking-[-0.03em] mt-3">
              {s.value}
            </div>
            <div className="text-[14px] leading-[1.55] text-[var(--color-text-2)] mt-2">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
