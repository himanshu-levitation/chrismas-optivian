import Image from "next/image";
import Link from "next/link";
import { Land } from "@/components/land";
import { Mark } from "@/components/mark";
import { MiniSanta } from "@/components/mini-santa";
import { abs } from "@/lib/seo";
import type { Status } from "@/lib/services";
import { SITE } from "@/lib/site";

const isInternal = (href: string) => href.startsWith("/") && !href.startsWith("//");

/** Internal links go through next/link; everything else is a plain anchor. */
export function A({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const cls = className ? { className } : {};
  return isInternal(href) ? (
    <Link href={href} {...cls}>
      {children}
    </Link>
  ) : (
    <a href={href} {...cls}>
      {children}
    </a>
  );
}

export function Btn({
  href,
  children,
  variant = "ink",
  small = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "light" | "ghost";
  small?: boolean;
}) {
  const cls = ["btn", variant === "light" ? "btn-light" : "", variant === "ghost" ? "btn-ghost" : "", small ? "btn-sm" : ""].filter(Boolean).join(" ");
  return (
    <A href={href} className={cls}>
      {variant === "ghost" ? null : (
        <span className="mark" aria-hidden="true">
          <Mark />
        </span>
      )}
      {children}
      {/* Santa climbs up from the left; his sleigh lands on the right. */}
      <span className="btn-santa" aria-hidden="true">
        <MiniSanta />
      </span>
      <span className="btn-sleigh" aria-hidden="true">
        <Image src="/Santa Moving.svg" alt="" width={542} height={220} unoptimized />
      </span>
    </A>
  );
}

/** The one primary action, everywhere. */
export function Cta({ variant = "ink", small = false }: { variant?: "ink" | "light"; small?: boolean }) {
  return (
    <Btn href={SITE.signupUrl} variant={variant} small={small}>
      {SITE.cta}
    </Btn>
  );
}

export function Pill({ status }: { status: Status }) {
  return <span className={`pill pill-${status === "GA" ? "ga" : status === "Beta" ? "beta" : "coming"}`}>{status}</span>;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export type Crumb = { label: string; href?: string };

export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {all.map((c, i) => (
          <span key={c.label} style={{ display: "contents" }}>
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: abs(c.href) } : {}) })),
        }}
      />
    </>
  );
}

/** Inner-page hero: breadcrumbs, a two-tone headline and a strip of pixel ground along the bottom. */
export function PageHero({
  crumbs,
  title,
  lede,
  children,
  plain = false,
}: {
  crumbs: Crumb[];
  title: [string, string] | string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  /** Reading pages skip the landscape strip. */
  plain?: boolean;
}) {
  return (
    <header className={`chapter chapter-mist page-hero${plain ? " page-hero-plain" : ""}`}>
      {plain ? null : <Land variant="band" />}
      <div className="wrap">
        <Crumbs items={crumbs} />
        <h1 className="h">
          {typeof title === "string" ? (
            title
          ) : (
            <>
              <span className="q">{title[0]}</span>
              <span>{title[1]}</span>
            </>
          )}
        </h1>
        {lede ? <p className="sub">{lede}</p> : null}
        {children}
      </div>
    </header>
  );
}

export function Section({
  tone = "plain",
  id,
  children,
  className = "",
}: {
  tone?: "plain" | "mist" | "dark";
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const cls = ["chapter", tone === "plain" ? "chapter-plain" : tone === "mist" ? "chapter-mist" : "dark", className].filter(Boolean).join(" ");
  return (
    <section className={cls} id={id}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SecHead({ title, lede, solo = false }: { title: React.ReactNode; lede?: React.ReactNode; solo?: boolean }) {
  return (
    <div className={`sec-head${solo ? " sec-head-solo" : ""}`}>
      <h2 className="h">{title}</h2>
      {lede ? <p className="sub">{lede}</p> : null}
    </div>
  );
}

export function Code({ children, label }: { children: string; label?: string }) {
  return (
    <div>
      {label ? <span className="code-label">{label}</span> : null}
      <pre className="code">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export type QA = { q: string; a: string };

/** Objections, answered. Renders the accordion and the matching FAQPage structured data. */
export function Faq({ items, title = ["The questions", "you should be asking."] }: { items: readonly QA[]; title?: [string, string] }) {
  return (
    <Section id="faq">
      <div className="faq">
        <h2 className="h">
          <span className="q">{title[0]}</span> {title[1]}
        </h2>
        <div className="faq-list">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </Section>
  );
}

export type RelatedLink = { href: string; title: string; body: string };

/** Three onward links at the foot of a page, so no page is a dead end. */
export function Related({ title = "Keep going", links, tone = "mist" }: { title?: string; links: readonly RelatedLink[]; tone?: "plain" | "mist" }) {
  return (
    <Section tone={tone}>
      <SecHead solo title={title} />
      <div className="related">
        {links.map((l) => (
          <A key={l.href} href={l.href} className="tile-card">
            <h3>{l.title}</h3>
            <p>{l.body}</p>
            <span className="go">Open</span>
          </A>
        ))}
      </div>
    </Section>
  );
}

/** A fact the founder still has to supply (content-guidelines §0 rule 1). `pnpm audit:facts` lists every one. */
export function NeedsFact({ children }: { children: React.ReactNode }) {
  return (
    <span className="needs-fact" data-needs-fact>
      [NEEDS FACT: {children}]
    </span>
  );
}
