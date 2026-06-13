export function MetricStat({
  icon,
  value,
  accent,
  label,
}: {
  icon?: React.ReactNode;
  value: string;
  accent?: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {icon ? (
        <div
          className="w-8 h-8 rounded-lg grid place-items-center text-[var(--color-lime)]"
          style={{
            background: "linear-gradient(160deg, rgba(168,199,60,.18), rgba(168,199,60,.04))",
            border: "1px solid rgba(168,199,60,.18)",
          }}
        >
          {icon}
        </div>
      ) : null}
      <div>
        <div className="text-[18px] font-bold tracking-[-0.02em] text-[var(--color-text)]">
          {value}
          {accent ? <span className="text-[var(--color-lime)]">{accent}</span> : null}
        </div>
        <div className="text-[11px] text-[var(--color-text-3)] tracking-[0.04em] mt-0.5">
          {label}
        </div>
      </div>
    </div>
  );
}
