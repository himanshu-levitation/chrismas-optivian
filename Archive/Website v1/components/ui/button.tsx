import Link from "next/link";

/**
 * `inverted` / `inverted-ghost` are the variants for dark surfaces (the carbon
 * CTA panels). The default primary is ink-on-paper, which disappears there.
 */
type Variant = "primary" | "ghost" | "inverted" | "inverted-ghost";

type ButtonAsLink = {
  href: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
  children: React.ReactNode;
  ariaLabel?: string;
  href$?: never;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = {
  href?: undefined;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  external?: never;
};

const baseClasses =
  "group inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm tracking-[-0.005em] whitespace-nowrap transition-colors duration-[250ms] [transition-timing-function:var(--ease-out-soft)]";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] [box-shadow:0_10px_24px_-12px_rgba(23,23,27,0.18)]",
  ghost:
    "bg-white text-[var(--color-text)] border border-[var(--color-line-3)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
  inverted:
    "bg-[var(--color-bg)] text-[var(--color-text)] hover:bg-[var(--color-accent-lav)]",
  "inverted-ghost":
    "text-[var(--color-bg)] border border-[#44424d] hover:border-[var(--color-accent-lav)] hover:text-[var(--color-accent-lav)]",
};

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", className = "", children, ariaLabel } = props;
  const cls = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={cls}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export function ButtonArrow() {
  return (
    <span className="inline-block transition-transform duration-[250ms] group-hover:translate-x-[3px]">
      →
    </span>
  );
}
