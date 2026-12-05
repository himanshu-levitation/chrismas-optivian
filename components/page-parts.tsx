import { Crumbs } from "@/components/ui";

/**
 * Reading-page building blocks. The legal pages (terms, privacy, acceptable
 * use, DPA, SLA) are written against this API, so their text is untouched by
 * the redesign: only these three components changed.
 */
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
    <header className="chapter chapter-mist page-hero page-hero-plain">
      <div className="wrap">
        <Crumbs items={[{ label: eyebrow }]} />
        <h1 className="h">{title}</h1>
        {lede ? <p className="sub">{lede}</p> : null}
        {children ? <div className="hero-ctas">{children}</div> : null}
        {meta ? (
          <div className="doc-meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}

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
    <main id="main">
      <section className="chapter chapter-plain">
        <div className="wrap doc">
          <nav className="toc" aria-label="On this page">
            <span className="toc-h">On this page</span>
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`}>
                {t.label}
              </a>
            ))}
            {updated ? <span className="toc-u">Updated {updated}</span> : null}
          </nav>
          <div className="prose">{children}</div>
        </div>
      </section>
    </main>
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
