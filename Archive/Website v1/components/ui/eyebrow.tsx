export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`text-[11px] tracking-[0.22em] uppercase text-[var(--color-accent)] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}
