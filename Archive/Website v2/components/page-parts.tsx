import Link from "next/link";
import Backdrop, { type BackdropVariant } from "@/components/backdrop";
import Dither from "@/components/dither";
import { OnCallMark } from "@/components/page-live";
import { SITE } from "@/lib/site";

type DitherVariant = "hero" | "platform" | "agents" | "infra" | "templates";

/**
 * Product-page header: the dark card over a dithered field, with a page-specific
 * live visual ("stage") on the right so each page opens on its own showpiece.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  variant = "hero",
  backdrop,
  stage,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  variant?: DitherVariant;
  backdrop?: BackdropVariant;
  stage?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="hero page-hero">
      {backdrop ? <Backdrop variant={backdrop} /> : <Dither variant={variant} id="dither" />}
      <div className="grid-ov" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-card rv">
          <div className="top mono">
            <span>
              <Link href="/">Optivian</Link> / {eyebrow}
            </span>
          </div>
          <h1>{title}</h1>
          {lede ? <p className="lede">{lede}</p> : null}
          {children ? <div className="ctas">{children}</div> : null}
        </div>
        {stage ? <div className="hero-stage rv">{stage}</div> : null}
      </div>
    </header>
  );
}

/** Typographic header for docs, security and legal pages. No canvas: these pages are for reading. */
export function DocHero({
  eyebrow,
  title,
  lede,
  meta,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  meta?: ReadonlyArray<readonly [string, React.ReactNode]>;
  children?: React.ReactNode;
}) {
  return (
    <header className="doc-hero">
      <div className="wrap">
        <div>
          <div className="crumb mono"><Link href="/">Optivian</Link> / {eyebrow}</div>
          <h1>{title}</h1>
          {lede ? <p className="lede">{lede}</p> : null}
          {children ? <div className="ctas">{children}</div> : null}
        </div>
        {meta ? (
          <div className="meta mono">
            {meta.map(([k, v]) => <div key={k}><span>{k}</span><span>{v}</span></div>)}
          </div>
        ) : null}
      </div>
    </header>
  );
}

/** Numbered section header: label column, heading + lede, optional aside. */
export function SectionHead({
  n,
  label,
  title,
  lede,
  aside,
}: {
  n: string;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <div className="shead rv">
      <div className="n mono"><span>{n}</span><span>{label}</span></div>
      <div>
        <h2>{title}</h2>
        {lede ? <p>{lede}</p> : null}
      </div>
      {aside ? <div className="aside mono">{aside}</div> : <div />}
    </div>
  );
}

/** One honest limitation per page. Hangs off the bottom of a bordered block. */
export function TradeOff({ children }: { children: React.ReactNode }) {
  return (
    <div className="tradeoff rv">
      <span className="k mono">Trade-off</span>
      <p>{children}</p>
    </div>
  );
}

const DEFAULT_SPECS = [["Setup", "~2 MIN"], ["Regions", "MULTI-REGION"], ["Isolation", "PER TENANT"], ["Lock-in", "NONE"]] as const;

/** The closing block, shared by every page but tuned per page. */
export function FinalCta({
  band = "From git push to production in minutes",
  title = "Put an agent on call for your app tonight.",
  body = "Connect a repo, pick a region, push. Your app runs on our infrastructure, and the agent starts watching it the moment it's live.",
  specs = DEFAULT_SPECS,
  cta = "Start deploying →",
  href = SITE.signupUrl,
}: {
  band?: string;
  title?: string;
  body?: string;
  specs?: ReadonlyArray<readonly [string, string]>;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="final">
      <div className="wrap">
        <div className="left">
          <OnCallMark />
          <span className="mono">Optivian / on call</span>
        </div>
        <div className="right">
          <div className="band mono">{band}</div>
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="specs">
            {specs.map(([k, v]) => <div key={k}><span className="mono muted">{k}</span><b>{v}</b></div>)}
          </div>
          <div className="foot">
            <span className="mono muted">⏎ to start</span>
            <a href={href} className="btn btn-y">{cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Long-form reading layout for docs, legal and security pages. */
export function DocLayout({
  toc,
  updated,
  children,
}: {
  toc: ReadonlyArray<{ id: string; label: string }>;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="s doc-wrap after-doc-hero">
      <div className="wrap doc">
        <aside className="toc mono" aria-label="On this page">
          <span className="toc-h">On this page</span>
          {toc.map((t) => (
            <a key={t.id} href={`#${t.id}`}>{t.label}</a>
          ))}
          {updated ? <span className="toc-u">Updated {updated}</span> : null}
        </aside>
        <div className="doc-body">{children}</div>
      </div>
    </section>
  );
}

export function DocSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="doc-sec">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
