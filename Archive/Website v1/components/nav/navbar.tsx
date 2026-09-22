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

const navLinkClass =
  "inline-flex items-center px-3.5 py-2 rounded-lg text-[14px] text-[var(--color-text-2)] font-medium transition-colors duration-150 hover:text-[var(--color-text)] hover:bg-[var(--color-hover-wash)]";

const megaLinkClass =
  "block px-2.5 py-1.5 -ml-2.5 rounded-md text-[13px] text-[var(--color-text-2)] font-medium hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-text)]";

export function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 border-b border-[var(--color-line)]"
      style={{
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        background: "rgba(250,249,246,0.92)",
      }}
    >
      <div className="container-wrap relative flex items-center justify-between h-[68px]">
        <Logo />

        <div className="flex items-center gap-0.5 max-[900px]:hidden">
          {/* PRODUCTS */}
          <NavItem label="Products" href="/products/">
            <Megamenu>
              <div className="grid grid-cols-[repeat(4,1fr)_1.2fr] gap-6">
                {(["compute", "data", "networking", "dx"] as const).map((group) => {
                  const items = productGroups[group] ?? [];
                  if (items.length === 0) return null;
                  return (
                    <MegaCol key={group} title={groupLabels[group]!}>
                      {items.map((p) => (
                        <li key={p.slug}>
                          <Link href={p.href ?? "/products/#coming-soon"} className={megaLinkClass}>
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
                    <Link
                      href="/products/"
                      className="text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                    >
                      View status →
                    </Link>
                  </>
                }
                right={
                  <>
                    <Link
                      href="/products/"
                      className="text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                    >
                      All products →
                    </Link>
                    <Link
                      href="/docs/"
                      className="text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                    >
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
              <div className="grid grid-cols-[repeat(3,1fr)_1.2fr] gap-6">
                <MegaCol title="By Stack">
                  {SOLUTION_STACKS.slice(0, 7).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/solutions/${s.slug}/`} className={megaLinkClass}>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </MegaCol>

                <MegaCol title="More Stacks">
                  {SOLUTION_STACKS.slice(7).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/solutions/${s.slug}/`} className={megaLinkClass}>
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </MegaCol>

                <MegaCol title="Migrate from">
                  {MIGRATIONS.map((m) => (
                    <li key={m.slug}>
                      <Link href={`/solutions/migrate-from-${m.slug}/`} className={megaLinkClass}>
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
                  <Link
                    href="/alternatives/heroku/"
                    className="text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                  >
                    Looking for a Heroku alternative? →
                  </Link>
                }
                right={
                  <>
                    <Link
                      href="/solutions/"
                      className="text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                    >
                      All solutions →
                    </Link>
                    <Link
                      href="/compare/"
                      className="text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                    >
                      Comparisons →
                    </Link>
                  </>
                }
              />
            </Megamenu>
          </NavItem>

          <Link href="/pricing/" className={navLinkClass}>
            Pricing
          </Link>
          <Link href="/docs/" className={navLinkClass}>
            Docs
          </Link>
          <Link href="/blog/" className={navLinkClass}>
            Blog
          </Link>

          {/* COMPANY dropdown */}
          <NavItem label="Company" href="/about/" panel="dropdown">
            <Dropdown align="right">
              <DropdownItem href="/about/" title="About" body="Mission and team" />
              <DropdownItem href="/contact/" title="Contact" body="Get in touch" />
              <DropdownItem href="/trust/" title="Trust" body="Security, compliance, sub-processors" />
              <DropdownItem href={SITE.status} title="Status" body="System health" external />
            </Dropdown>
          </NavItem>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={SITE.status}
            className="inline-flex items-center gap-2 text-[11.5px] text-[var(--color-ok)] font-semibold px-3 py-1.5 rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] max-[1100px]:hidden"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--color-ok-dot)]"
              style={{ animation: "pinpulse 2s ease-in-out infinite" }}
              aria-hidden="true"
            />
            All systems operational
          </Link>
          <Link
            href={SITE.loginUrl}
            className="text-[14px] text-[var(--color-text)] font-semibold px-3.5 py-2 rounded-lg whitespace-nowrap hover:bg-[var(--color-hover-wash)]"
          >
            Log in
          </Link>
          <Link
            href={SITE.signupUrl}
            className="inline-flex items-center px-5 py-2.5 rounded-full font-semibold text-[14px] whitespace-nowrap bg-[var(--color-text)] text-[var(--color-bg)] transition-all duration-200 hover:bg-[var(--color-accent)] hover:-translate-y-px hover:shadow-[0_8px_20px_rgba(102,68,232,0.28)] active:scale-[0.97]"
          >
            Start deploying
            {/* The design's fuller label, dropped where the bar gets tight. */}
            <span className="max-[1000px]:hidden">&nbsp;— it&apos;s fast</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function NavItem({
  label,
  href,
  panel = "mega",
  children,
}: {
  label: string;
  href: string;
  panel?: "mega" | "dropdown";
  children: React.ReactNode;
}) {
  // Mega panels anchor to the navbar row (the .container-wrap is the positioned
  // ancestor) so they stay centered; dropdowns anchor to their own trigger.
  return (
    <div className={panel === "dropdown" ? "relative group" : "group"}>
      <Link
        href={href}
        className={`${navLinkClass} gap-1.5`}
      >
        {label}
        <ChevronDown className="opacity-60 transition-transform duration-200 group-hover:rotate-180" />
      </Link>
      <div
        className={`absolute top-full opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 pt-3.5 z-[60] ${
          panel === "mega" ? "left-1/2 -translate-x-1/2" : "right-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Megamenu({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-[16px] p-7 bg-[var(--color-panel)] border border-[var(--color-line)]"
      style={{
        width: "min(1136px, calc(100vw - 64px))",
        boxShadow: "0 32px 80px -24px rgba(23,23,27,0.18), 0 4px 16px rgba(23,23,27,0.06)",
      }}
    >
      {children}
    </div>
  );
}

function MegaCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h6 className="text-[10.5px] tracking-[0.18em] uppercase text-[var(--color-accent)] font-bold mb-3.5 font-[family-name:var(--font-sans)]">
        {title}
      </h6>
      <ul className="list-none flex flex-col gap-px m-0 p-0">{children}</ul>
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
      className="relative overflow-hidden rounded-[12px] p-[18px] flex flex-col justify-between gap-3.5 min-h-[200px] bg-[var(--color-accent-soft)] border border-[var(--color-accent-chip)]"
    >
      <div>
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase font-bold text-[var(--color-accent)] mb-1.5">
          <span className="w-1 h-1 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
          {tag}
        </span>
        <h5 className="text-[16px] font-bold tracking-[-0.01em] leading-[1.25] mt-1 text-[var(--color-text)]">
          {title}
        </h5>
        <p className="text-[12px] text-[var(--color-text-2)] leading-[1.5] mt-1.5">{body}</p>
      </div>
      <span className="text-[12.5px] text-[var(--color-accent)] font-semibold inline-flex items-center gap-1.5">
        {cta} →
      </span>
    </Link>
  );
}

function MegaFooter({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="mt-[22px] pt-[18px] border-t border-[var(--color-line)] flex justify-between items-center gap-6 flex-wrap text-[12.5px]">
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
      className="rounded-[14px] p-2 min-w-[300px] bg-[var(--color-panel)] border border-[var(--color-line)]"
      style={{
        position: "absolute",
        top: 0,
        [align]: 0,
        boxShadow: "0 24px 56px -16px rgba(23,23,27,0.18), 0 4px 16px rgba(23,23,27,0.06)",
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
    "flex items-start gap-3 p-3 rounded-[9px] hover:bg-[var(--color-accent-soft)] transition-colors duration-150";
  const inner = (
    <span className="block">
      <span className="block text-[13px] font-semibold text-[var(--color-text)] tracking-[-0.01em]">
        {title}
      </span>
      <span className="block text-[11.5px] text-[var(--color-text-3)] leading-[1.4] mt-0.5">
        {body}
      </span>
    </span>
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
