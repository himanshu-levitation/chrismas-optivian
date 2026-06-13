import Link from "next/link";

type Variant = "primary" | "ghost";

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
  "group inline-flex items-center gap-2 px-5 py-3 rounded-[10px] font-semibold text-sm tracking-[-0.005em] whitespace-nowrap transition-all duration-[250ms] [transition-timing-function:var(--ease-out-soft)]";

const variantClasses: Record<Variant, string> = {
  primary:
    "text-[#0a0d05] [background:linear-gradient(180deg,#D7FF64,#A8C73C)] [box-shadow:0_0_0_1px_rgba(215,255,100,.35),0_10px_30px_-10px_rgba(168,199,60,.6),inset_0_1px_0_rgba(255,255,255,.4)] hover:-translate-y-px hover:[box-shadow:0_0_0_1px_rgba(215,255,100,.5),0_16px_40px_-10px_rgba(168,199,60,.8),inset_0_1px_0_rgba(255,255,255,.5)]",
  ghost:
    "bg-white/[0.03] text-[var(--color-text)] border border-white/[0.08] backdrop-blur-md hover:bg-white/[0.06] hover:border-white/[0.14]",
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
