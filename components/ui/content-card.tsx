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
    "relative overflow-hidden rounded-[14px] p-[24px_22px_28px] transition-all duration-300 [transition-timing-function:var(--ease-out-soft)] min-h-[200px] block";
  const styleProps: React.CSSProperties = {
    background: "linear-gradient(180deg, rgba(15,17,12,.85), rgba(10,11,8,.85))",
    border: "1px solid rgba(255,255,255,.05)",
  };

  const content = (
    <>
      {icon ? (
        <span
          className="w-[38px] h-[38px] grid place-items-center rounded-[10px] mb-[18px] text-[var(--color-lime)]"
          style={{
            background: "linear-gradient(160deg, rgba(168,199,60,.12), rgba(168,199,60,.02))",
            border: "1px solid rgba(168,199,60,.18)",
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
              background: "rgba(168,199,60,.15)",
              color: "var(--color-lime)",
            }}
          >
            {badge}
          </span>
        ) : null}
      </h3>
      <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-3)]">{body}</p>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} hover:border-[rgba(168,199,60,0.22)] hover:-translate-y-[2px] ${className}`} style={styleProps}>
        {content}
      </Link>
    );
  }
  return (
    <div className={`${baseClasses} ${className}`} style={styleProps}>
      {content}
    </div>
  );
}
