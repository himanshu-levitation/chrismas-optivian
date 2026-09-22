import Link from "next/link";

export function ContentCard({
  icon,
  title,
  body,
  href,
  className = "",
  badge,
}: {
  icon?: React.ReactNode;
  title: string;
  body: string;
  href?: string;
  className?: string;
  badge?: string;
}) {
  const baseClasses =
    "relative overflow-hidden rounded-[14px] p-[24px_22px_28px] transition-all duration-300 [transition-timing-function:var(--ease-out-soft)] min-h-[200px] block bg-[var(--color-panel)] border border-[var(--color-line)]";

  const content = (
    <>
      {icon ? (
        <span
          className="w-[38px] h-[38px] grid place-items-center rounded-[10px] mb-[18px] text-[var(--color-accent)]"
          style={{
            background: "var(--color-accent-soft)",
            border: "1px solid var(--color-accent-chip)",
          }}
        >
          {icon}
        </span>
      ) : null}
      <h3 className="text-[15px] font-semibold tracking-[-0.01em] mb-2 text-[var(--color-text)]">
        {title}
        {badge ? (
          <span
            className="ml-2 inline-block text-[9.5px] font-bold tracking-[0.08em] uppercase px-1.5 py-0.5 rounded-[4px] align-middle"
            style={{
              background: "var(--color-accent-soft)",
              color: "var(--color-accent-deep)",
            }}
          >
            {badge}
          </span>
        ) : null}
      </h3>
      <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-2)]">{body}</p>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseClasses} hover:border-[var(--color-accent)] hover:shadow-[0_8px_24px_rgba(102,68,232,0.10)] hover:-translate-y-[2px] ${className}`}
      >
        {content}
      </Link>
    );
  }
  return (
    <div className={`${baseClasses} ${className}`}>{content}</div>
  );
}
