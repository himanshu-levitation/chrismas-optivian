import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { SITE, PRODUCTS, SOLUTION_STACKS, MIGRATIONS, COMPARES } from "@/lib/site";

export function Footer() {
  const realProducts = PRODUCTS.filter((p) => p.status === "available" && p.href);

  return (
    <footer
      className="pt-16 pb-0 mt-[60px] relative border-t border-white/[0.05]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, transparent, rgba(168,199,60,.25), transparent)",
        backgroundSize: "100% 1px",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container-wrap">
        {/* Top: brand + 6 columns */}
        <div className="grid gap-8 pb-12 grid-cols-[1.7fr_repeat(6,1fr)] max-[1400px]:grid-cols-[1.6fr_repeat(3,1fr)] max-[1100px]:grid-cols-[1fr_1fr_1fr] max-[680px]:grid-cols-[1fr_1fr] max-[1100px]:gap-y-9 [&>*:first-child]:max-[1100px]:col-span-full">
          {/* Brand col */}
          <div className="pr-5 max-[1100px]:pr-0">
            <Logo className="mb-4" />
            <p className="text-[13px] text-[var(--color-text-2)] max-w-[260px] leading-[1.55] mb-6">
              Push code from GitHub. Deploy globally. Built for modern teams, with India-first
              billing baked in.
            </p>

            <div className="flex gap-2 mb-2">
              <SocialLink href={SITE.github} label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1 .8-.2 1.6-.3 2.5-.3s1.7.1 2.5.3c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5C19.1 20.2 22 16.4 22 12c0-5.5-4.5-10-10-10z" />
                </svg>
              </SocialLink>
              <SocialLink href={`https://twitter.com/${SITE.twitter.replace(/^@/, "")}`} label="X / Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </SocialLink>
            </div>
          </div>

          <FooterCol title="Product">
            {realProducts.slice(0, 7).map((p) => (
              <li key={p.slug}>
                <FooterLink href={p.href!}>{p.name}</FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href="/products/">All products</FooterLink>
            </li>
            <li>
              <FooterLink href="/pricing/">Pricing</FooterLink>
            </li>
          </FooterCol>

          <FooterCol title="Solutions">
            {SOLUTION_STACKS.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <FooterLink href={`/solutions/${s.slug}/`}>{s.name}</FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href={`/solutions/migrate-from-${MIGRATIONS[0]!.slug}/`}>
                Migrate from {MIGRATIONS[0]!.name}
              </FooterLink>
            </li>
            <li>
              <FooterLink href={`/solutions/migrate-from-${MIGRATIONS[1]!.slug}/`}>
                Migrate from {MIGRATIONS[1]!.name}
              </FooterLink>
            </li>
            <li>
              <FooterLink href="/alternatives/heroku/">Heroku alternatives</FooterLink>
            </li>
            <li>
              <FooterLink href="/solutions/">All solutions</FooterLink>
            </li>
          </FooterCol>

          <FooterCol title="Compare">
            {COMPARES.map((c) => (
              <li key={c.slug}>
                <FooterLink href={`/compare/optivian-vs-${c.slug}/`}>
                  vs {c.name}
                </FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href="/compare/">All comparisons</FooterLink>
            </li>
          </FooterCol>

          <FooterCol title="Resources">
            <li>
              <FooterLink href="/docs/">Documentation</FooterLink>
            </li>
            <li>
              <FooterLink href="/blog/">Blog</FooterLink>
            </li>
            <li>
              <FooterLink href="/about/">About</FooterLink>
            </li>
            <li>
              <FooterLink href="/contact/">Contact</FooterLink>
            </li>
            <li>
              <FooterLink href={SITE.status} external>
                Status
              </FooterLink>
            </li>
          </FooterCol>

          <FooterCol title="Trust">
            <li>
              <FooterLink href="/trust/">Trust center</FooterLink>
            </li>
            <li>
              <FooterLink href="/trust/security/">Security</FooterLink>
            </li>
            <li>
              <FooterLink href="/trust/sub-processors/">Sub-processors</FooterLink>
            </li>
            <li>
              <FooterLink href="/trust/responsible-disclosure/">
                Responsible disclosure
              </FooterLink>
            </li>
            <li>
              <FooterLink href="/legal/dpa/">DPA</FooterLink>
            </li>
          </FooterCol>

          <FooterCol title="Legal">
            <li>
              <FooterLink href="/legal/terms/">Terms of Service</FooterLink>
            </li>
            <li>
              <FooterLink href="/legal/privacy/">Privacy Policy</FooterLink>
            </li>
            <li>
              <FooterLink href="/legal/cookie-policy/">Cookie Policy</FooterLink>
            </li>
            <li>
              <FooterLink href="/legal/cookie-preferences/">Cookie Preferences</FooterLink>
            </li>
            <li>
              <FooterLink href="/legal/acceptable-use/">Acceptable Use</FooterLink>
            </li>
            <li>
              <FooterLink href="/legal/sla/">SLA</FooterLink>
            </li>
          </FooterCol>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-white/[0.05] grid grid-cols-[1fr_auto_1fr] max-[1100px]:grid-cols-[1fr] max-[1100px]:text-center max-[1100px]:gap-3.5 gap-6 items-center text-[12px] text-[var(--color-text-3)]">
          <div className="flex items-center gap-[18px] flex-wrap max-[1100px]:justify-center">
            <span>© {new Date().getFullYear()} Optivian Technologies Pvt. Ltd.</span>
            <Link href="/legal/terms/" className="text-[var(--color-text-3)] hover:text-[var(--color-text-2)]">
              Terms
            </Link>
            <Link href="/legal/privacy/" className="text-[var(--color-text-3)] hover:text-[var(--color-text-2)]">
              Privacy
            </Link>
            <Link href="/legal/cookie-preferences/" className="text-[var(--color-text-3)] hover:text-[var(--color-text-2)]">
              Cookies
            </Link>
          </div>
          <div className="flex justify-center items-center">
            <a
              href={SITE.status}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11.5px] text-[var(--color-text-2)] px-2.5 py-1.5 rounded-md hover:text-[var(--color-text)]"
              style={{
                border: "1px solid rgba(168,199,60,.14)",
                background: "rgba(168,199,60,.03)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "var(--color-lime)",
                  boxShadow: "0 0 6px var(--color-lime)",
                  animation: "pinpulse 2s ease-in-out infinite",
                }}
                aria-hidden="true"
              />
              All systems operational
            </a>
          </div>
          <div className="flex justify-end items-center gap-[18px] max-[1100px]:justify-center">
            <span className="text-[var(--color-text-3)]">Made in India · Hosted globally</span>
          </div>
        </div>

        <div className="pb-8" />
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h5 className="text-[10.5px] tracking-[0.22em] uppercase text-[var(--color-text)] font-bold mb-4">
        {title}
      </h5>
      <ul className="list-none flex flex-col gap-[9px]">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const cls =
    "text-[12.5px] text-[var(--color-text-3)] hover:text-[var(--color-lime)] inline-flex items-center gap-1.5 tracking-[-0.005em] transition-colors duration-200";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="text-[9.5px] text-[var(--color-text-3)]">↗</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-[30px] h-[30px] rounded-md grid place-items-center bg-white/[0.03] border border-white/[0.06] text-[var(--color-text-3)] hover:text-[var(--color-lime)] hover:border-[rgba(168,199,60,0.3)] hover:bg-[rgba(168,199,60,0.08)] transition-colors duration-200"
    >
      {children}
    </a>
  );
}
