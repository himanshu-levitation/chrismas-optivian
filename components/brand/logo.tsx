import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-bold text-[17px] tracking-[-0.02em] text-[var(--color-text)] ${className}`}
      aria-label="Optivian — home"
    >
      <span
        className="w-[30px] h-[30px] grid place-items-center rounded-lg border"
        style={{
          background: "linear-gradient(160deg, rgba(168,199,60,.15), rgba(168,199,60,.04))",
          borderColor: "rgba(168,199,60,.25)",
          boxShadow: "0 0 14px rgba(168,199,60,.18) inset",
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            stroke="#A8C73C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 7L16.33 9.5V14.5L12 17L7.66 14.5V9.5L12 7Z"
            stroke="#D7FF64"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      Optivian
    </Link>
  );
}
