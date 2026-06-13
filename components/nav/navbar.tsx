import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { SITE, PRODUCTS, SOLUTION_STACKS, MIGRATIONS } from "@/lib/site";

const ChevronDown = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    width="10"
    height="10"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
  >
    <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const Arrow = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2 6h8m0 0L7 3m3 3L7 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const groupLabels: Record<string, string> = {
  compute: "Compute",
  data: "Data & Storage",
  networking: "Networking",
  dx: "Developer Experience",
  security: "Security",
  ai: "AI",
  observability: "Observability",
};

const productGroups = (() => {
  const groups: Record<string, typeof PRODUCTS extends ReadonlyArray<infer T> ? T[] : never> = {};
  for (const p of PRODUCTS) {
    if (!groups[p.group]) groups[p.group] = [];
    groups[p.group]!.push(p);
  }
  return groups;
})();

export function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 border-b border-white/[0.04]"
      style={{
        backdropFilter: "saturate(140%) blur(14px)",
        WebkitBackdropFilter: "saturate(140%) blur(14px)",
        background: "rgba(5,5,5,.55)",
      }}
    >
      <div className="container-wrap flex items-center justify-between h-[68px]">
        <Logo />

        <div className="flex items-center gap-0.5 max-[900px]:hidden">
          {/* PRODUCTS */}
          <NavItem label="Products" href="/products/">
            <Megamenu>
              <div className="grid grid-cols-[repeat(4,1fr)_1.2fr] gap-6 relative z-[1]">
                {(["compute", "data", "networking", "dx"] as const).map((group) => {
                  const items = productGroups[group] ?? [];
                  if (items.length === 0) return null;
                  return (
                    <MegaCol key={group} title={groupLabels[group]!}>
                      {items.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={p.href ?? "/products/#coming-soon"}
                            className="block px-2.5 py-1.5 -ml-2.5 rounded-md text-[13px] text-[var(--color-text-2)] font-medium hover:bg-[rgba(168,199,60,0.06)] hover:text-[var(--color-text)]"
                          >
                            {p.name}
                            {p.status === "coming-soon" ? (
                              <span className="ml-2 text-[9px] tracking-[0.08em] uppercase text-[var(--color-text-3)]">
                                Soon
                              </span>
                            ) : null}
                            <small className="block text-[11px] text-[var(--color-text-3)] mt-0.5 font-normal">
                              {p.oneLiner}
                            </small>
                          </Link>
                        </li>
                      ))}
                    </MegaCol>
                  );
                })}

                <MegaFeatured
                  href="/products/"
                  tag="All primitives"
                  title="The full Optivian platform"
                  body="From web services to managed Postgres — everything you need to ship and scale, with India-first billing built in."
                  cta="Browse all products"
                />
              </div>

              <MegaFooter
                left={
                  <>
                    Available today: web services, static sites, workers, cron, Postgres, Redis,
                    git deploy ·{" "}
                    <Link href="/products/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
                      View status →
                    </Link>
                  </>
                }
                right={
                  <>
                    <Link href="/products/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
                      All products →
                    </Link>
                    <Link href="/docs/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
                      Read the docs →
                    </Link>
                  </>
                }
              />
            </Megamenu>
          </NavItem>

          {/* SOLUTIONS */}
          <NavItem label="Solutions" href="/solutions/">
            <Megamenu>
              <div className="grid grid-cols-[repeat(3,1fr)_1.2fr] gap-6 relative z-[1]">
                <MegaCol title="By Stack">
                  {SOLUTION_STACKS.slice(0, 7).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/solutions/${s.slug}/`}
                        className="block px-2.5 py-1.5 -ml-2.5 rounded-md text-[13px] text-[var(--color-text-2)] font-medium hover:bg-[rgba(168,199,60,0.06)] hover:text-[var(--color-text)]"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </MegaCol>

                <MegaCol title="More Stacks">
                  {SOLUTION_STACKS.slice(7).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/solutions/${s.slug}/`}
                        className="block px-2.5 py-1.5 -ml-2.5 rounded-md text-[13px] text-[var(--color-text-2)] font-medium hover:bg-[rgba(168,199,60,0.06)] hover:text-[var(--color-text)]"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </MegaCol>

                <MegaCol title="Migrate from">
                  {MIGRATIONS.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/solutions/migrate-from-${m.slug}/`}
                        className="block px-2.5 py-1.5 -ml-2.5 rounded-md text-[13px] text-[var(--color-text-2)] font-medium hover:bg-[rgba(168,199,60,0.06)] hover:text-[var(--color-text)]"
                      >
                        From {m.name}
                      </Link>
                    </li>
                  ))}
                </MegaCol>

                <MegaFeatured
                  href="/compare/"
                  tag="Switching?"
                  title="Compare Optivian to alternatives"
                  body="Side-by-side feature and pricing comparisons against Vercel, Render, Railway, Heroku, and AWS."
                  cta="See comparisons"
                />
              </div>

              <MegaFooter
                left={
                  <Link href="/alternatives/heroku/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
                    Looking for a Heroku alternative? →
                  </Link>
                }
                right={
                  <>
                    <Link href="/solutions/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
                      All solutions →
                    </Link>
                    <Link href="/compare/" className="text-[var(--color-text-2)] hover:text-[var(--color-lime)]">
                      Comparisons →
                    </Link>
                  </>
                }
              />
            </Megamenu>
          </NavItem>

          <Link
            href="/pricing/"
            className="inline-flex items-center px-3.5 py-2 rounded-md text-[13.5px] text-[var(--color-text-2)] font-medium transition-colors duration-200 hover:text-[var(--color-text)] hover:bg-white/[0.03]"
          >
            Pricing
          </Link>
          <Link
            href="/docs/"
            className="inline-flex items-center px-3.5 py-2 rounded-md text-[13.5px] text-[var(--color-text-2)] font-medium transition-colors duration-200 hover:text-[var(--color-text)] hover:bg-white/[0.03]"
          >
            Docs
          </Link>
          <Link
            href="/blog/"
            className="inline-flex items-center px-3.5 py-2 rounded-md text-[13.5px] text-[var(--color-text-2)] font-medium transition-colors duration-200 hover:text-[var(--color-text)] hover:bg-white/[0.03]"
          >
            Blog
          </Link>

          {/* COMPANY dropdown */}
          <NavItem label="Company" href="/about/">
            <Dropdown align="right">
              <DropdownItem href="/about/" title="About" body="Mission and team" />
              <DropdownItem href="/contact/" title="Contact" body="Get in touch" />
              <DropdownItem href="/trust/" title="Trust" body="Security, compliance, sub-processors" />
              <DropdownItem
                href={SITE.status}
                title="Status"
                body="System health"
                external
              />
            </Dropdown>
          </NavItem>
        </div>

        <div className="flex items-center gap-3.5">
          <Link
            href={SITE.status}
            className="inline-flex items-center gap-2 text-[11.5px] text-[var(--color-text-2)] font-medium px-3 py-1.5 rounded-md border max-[1100px]:hidden"
            style={{
              borderColor: "rgba(168,199,60,.14)",
              background: "rgba(168,199,60,.04)",
            }}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: "var(--color-lime)",
                boxShadow: "0 0 6px var(--color-lime), 0 0 12px rgba(168,199,60,.5)",
                animation: "pinpulse 2s ease-in-out infinite",
              }}
              aria-hidden="true"
            />
            All systems operational
          </Link>
          <Link
            href="/login/"
            className="text-[13.5px] text-[var(--color-text-2)] font-medium px-1.5 py-2 hover:text-[var(--color-text)]"
          >
            Log in
          </Link>
          <Link
            href="/signup/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] font-semibold text-[13px] text-[#0a0d05]"
            style={{
              background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
              boxShadow:
                "0 0 0 1px rgba(215,255,100,.35), 0 10px 30px -10px rgba(168,199,60,.6), inset 0 1px 0 rgba(255,255,255,.4)",
            }}
          >
            Start Deploying <Arrow />
          </Link>
        </div>
      </div>
    </nav>
  );
}

function NavItem({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative group">
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[13.5px] text-[var(--color-text-2)] font-medium transition-colors duration-200 hover:text-[var(--color-text)] hover:bg-white/[0.03]"
      >
        {label}
        <ChevronDown className="opacity-60 transition-transform duration-200 group-hover:rotate-180" />
      </Link>
      <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 pt-3.5 z-[60]">
        {children}
      </div>
    </div>
  );
}

function Megamenu({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-[16px] p-7"
      style={{
        width: "min(1180px, calc(100vw - 60px))",
        background: "linear-gradient(180deg, rgba(15,17,12,.98), rgba(10,11,8,.98))",
        border: "1px solid rgba(255,255,255,.07)",
        backdropFilter: "saturate(140%) blur(20px)",
        WebkitBackdropFilter: "saturate(140%) blur(20px)",
        boxShadow:
          "0 40px 100px -30px rgba(0,0,0,.85), 0 0 0 1px rgba(168,199,60,.04) inset",
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
      }}
    >
      {children}
    </div>
  );
}

function MegaCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h6 className="text-[10.5px] tracking-[0.18em] uppercase text-[var(--color-lime)] font-bold mb-3.5">
        {title}
      </h6>
      <ul className="list-none flex flex-col gap-px">{children}</ul>
    </div>
  );
}

function MegaFeatured({
  href,
  tag,
  title,
  body,
  cta,
}: {
  href: string;
  tag: string;
  title: string;
  body: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="relative overflow-hidden rounded-[12px] p-[18px] flex flex-col justify-between gap-3.5 min-h-[200px] no-underline"
      style={{
        background: "linear-gradient(160deg, rgba(168,199,60,.10), rgba(168,199,60,.02))",
        border: "1px solid rgba(168,199,60,.18)",
      }}
    >
      <span
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 60% at 100% 0%, rgba(215,255,100,.18), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <div className="relative z-[1]">
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase font-bold text-[var(--color-lime)] mb-1.5">
          <span
            className="w-1 h-1 rounded-full"
            style={{ background: "var(--color-lime)", boxShadow: "0 0 6px var(--color-lime)" }}
            aria-hidden="true"
          />
          {tag}
        </span>
        <h5 className="text-[16px] font-bold tracking-[-0.01em] leading-[1.2] mt-1 text-[var(--color-text)]">
          {title}
        </h5>
        <p className="text-[12px] text-[var(--color-text-3)] leading-[1.5] mt-1.5">{body}</p>
      </div>
      <span className="text-[12.5px] text-[var(--color-lime)] font-semibold inline-flex items-center gap-1.5 relative z-[1]">
        {cta} →
      </span>
    </Link>
  );
}

function MegaFooter({
  left,
  right,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
}) {
  return (
    <div className="mt-[22px] pt-[18px] border-t border-white/[0.06] flex justify-between items-center gap-6 flex-wrap text-[12.5px] relative z-[1]">
      <div className="text-[var(--color-text-3)]">{left}</div>
      <div className="flex gap-[18px] items-center">{right}</div>
    </div>
  );
}

function Dropdown({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "right";
}) {
  return (
    <div
      className="rounded-[14px] p-2 min-w-[300px]"
      style={{
        position: "absolute",
        top: 0,
        [align]: 0,
        background: "linear-gradient(180deg, rgba(15,17,12,.98), rgba(10,11,8,.98))",
        border: "1px solid rgba(255,255,255,.07)",
        backdropFilter: "saturate(140%) blur(20px)",
        WebkitBackdropFilter: "saturate(140%) blur(20px)",
        boxShadow: "0 30px 70px -20px rgba(0,0,0,.85)",
      }}
    >
      {children}
    </div>
  );
}

function DropdownItem({
  href,
  title,
  body,
  external = false,
}: {
  href: string;
  title: string;
  body: string;
  external?: boolean;
}) {
  const linkClass =
    "flex items-start gap-3 p-3 rounded-[9px] text-[var(--color-text-2)] hover:bg-[rgba(168,199,60,0.06)] hover:text-[var(--color-text)] transition-colors duration-150";
  const inner = (
    <>
      <span className="block">
        <span className="block text-[13px] font-semibold text-[var(--color-text)] tracking-[-0.01em]">
          {title}
        </span>
        <span className="block text-[11.5px] text-[var(--color-text-3)] leading-[1.4] mt-0.5">
          {body}
        </span>
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={linkClass}>
      {inner}
    </Link>
  );
}
