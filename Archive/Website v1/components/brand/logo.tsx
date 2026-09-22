import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 text-[var(--color-text)] ${className}`}
      aria-label="Optivian — home"
    >
      <span
        className="w-[30px] h-[30px] grid place-items-center rounded-lg bg-[var(--color-text)] text-[var(--color-bg)] font-[family-name:var(--font-display)] font-extrabold text-[15px]"
        aria-hidden="true"
      >
        O
      </span>
      <span className="font-[family-name:var(--font-display)] font-bold text-[18px] tracking-[-0.01em]">
        optivian
      </span>
    </Link>
  );
}
