import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";

/**
 * Long-form document shell — used by Legal, Trust, Docs.
 * Provides a consistent reading frame: eyebrow, title, last-updated meta,
 * left TOC (sticky), right body, and breadcrumb JSON-LD.
 */
export function DocumentShell({
  eyebrow,
  title,
  lead,
  lastUpdated,
  breadcrumbs,
  toc,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  lastUpdated?: string;
  breadcrumbs: ReadonlyArray<{ name: string; path: string }>;
  toc?: ReadonlyArray<{ id: string; label: string }>;
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd id="doc-breadcrumbs" data={breadcrumbLd(breadcrumbs)} />

      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-[var(--color-text-2)]">
            {breadcrumbs.map((b, i) => (
              <span key={b.path}>
                {i > 0 ? <span className="mx-1.5 text-[var(--color-line-3)]">/</span> : null}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-[var(--color-text)]">{b.name}</span>
                ) : (
                  <Link
                    href={b.path}
                    className="hover:text-[var(--color-accent)] transition-colors"
                  >
                    {b.name}
                  </Link>
                )}
              </span>
            ))}
          </nav>

          <div className="max-w-[820px] mb-12">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="text-[clamp(36px,5vw,56px)] leading-[1.05] font-extrabold tracking-[-0.03em] mt-4 mb-5">
              {title}
            </h1>
            {lead ? (
              <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[680px]">
                {lead}
              </p>
            ) : null}
            {lastUpdated ? (
              <p className="text-[12px] text-[var(--color-text-2)] mt-5">
                Last updated: {lastUpdated}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-[220px_1fr] gap-12 max-[1100px]:grid-cols-1 max-[1100px]:gap-6">
            {toc && toc.length > 0 ? (
              <aside className="max-[1100px]:order-2">
                <div className="sticky top-[88px]">
                  <h2 className="text-[10.5px] tracking-[0.2em] uppercase text-[var(--color-text-2)] font-semibold mb-3">
                    On this page
                  </h2>
                  <ul className="list-none flex flex-col gap-1.5">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="text-[12.5px] text-[var(--color-text-2)] hover:text-[var(--color-accent)] transition-colors leading-[1.5] block py-0.5"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            ) : (
              <div />
            )}

            <article className="prose-doc max-w-[760px]">{children}</article>
          </div>
        </Container>
      </Section>
    </>
  );
}

/**
 * Section heading with anchor target — pairs with TOC links.
 */
export function DocSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-4 text-[var(--color-text)]">
        {title}
      </h2>
      <div className="flex flex-col gap-4 text-[14.5px] leading-[1.7] text-[var(--color-text-2)]">
        {children}
      </div>
    </section>
  );
}
