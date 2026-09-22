import Link from "next/link";
import Dither from "@/components/dither";
import { SITE } from "@/lib/site";

/** Compact page header in the homepage style: dark card over the dithered horizon. */
export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="hero page-hero">
      <Dither variant="hero" id="dither" />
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

/** The closing block from the homepage, shared by every page. */
export function FinalCta({
  band = "From git push to production in minutes",
  title = "Put an agent on call for your app tonight.",
  body = "Connect a repo, pick a region, push. Your app runs on our infrastructure, and the agent starts watching it the moment it's live.",
}: {
  band?: string;
  title?: string;
  body?: string;
}) {
  return (
    <section className="final">
      <div className="wrap">
        <div className="left">
          <Dither variant="cta" id="dither3" />
          <span className="mono">Optivian / on call</span>
        </div>
        <div className="right">
          <div className="band mono">{band}</div>
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="specs">
            <div><span className="mono muted">Setup</span><b>~2 MIN</b></div>
            <div><span className="mono muted">Regions</span><b>MULTI-REGION</b></div>
            <div><span className="mono muted">Isolation</span><b>PER TENANT</b></div>
            <div><span className="mono muted">Lock-in</span><b>NONE</b></div>
          </div>
          <div className="foot">
            <span className="mono muted">⏎ to start</span>
            <a href={SITE.signupUrl} className="btn btn-y">Start deploying →</a>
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
    <section className="s doc-wrap">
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
