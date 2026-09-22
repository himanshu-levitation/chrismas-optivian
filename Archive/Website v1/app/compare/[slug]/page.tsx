import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd, faqLd, articleLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { COMPARES } from "@/lib/content/compares";

export function generateStaticParams() {
  return COMPARES.map((c) => ({ slug: `optivian-vs-${c.slug}` }));
}

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const competitorSlug = slug.replace("optivian-vs-", "");
  const c = COMPARES.find((x) => x.slug === competitorSlug);
  if (!c) return {};
  return buildMetadata({
    title: `Optivian vs ${c.competitor}`,
    description: `${c.positioning} A side-by-side feature, pricing, and best-fit comparison.`,
    path: `/compare/optivian-vs-${c.slug}/`,
    type: "article",
    keywords: [`Optivian vs ${c.competitor}`, `${c.competitor} alternative`, `${c.competitor} comparison`],
  });
}

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const competitorSlug = slug.replace("optivian-vs-", "");
  const c = COMPARES.find((x) => x.slug === competitorSlug);
  if (!c) notFound();

  const path = `/compare/optivian-vs-${c.slug}/`;

  return (
    <>
      <JsonLd
        id={`compare-${c.slug}-jsonld`}
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Compare", path: "/compare/" },
            { name: `Optivian vs ${c.competitor}`, path },
          ]),
          articleLd({
            headline: `Optivian vs ${c.competitor}: a side-by-side comparison`,
            description: c.positioning,
            path,
            datePublished: "2026-05-09",
            author: "Optivian",
          }),
          faqLd(c.faqs),
        ]}
      />

      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-[var(--color-text-2)]">
            <Link href="/compare/" className="hover:text-[var(--color-accent)]">
              Compare
            </Link>
            <span className="mx-1.5 opacity-50">/</span>
            <span className="text-[var(--color-text-2)]">Optivian vs {c.competitor}</span>
          </nav>

          <div className="max-w-[820px]">
            <Eyebrow>Comparison</Eyebrow>
            <h1 className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Optivian vs{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                {c.competitor}
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[640px] mb-2 italic">
              {c.positioning}
            </p>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[640px] mb-9">
              {c.intro}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-w-[1080px]">
            <div
              className="p-6 rounded-[14px]"
              style={{
                background: "var(--color-accent-soft)",
                border: "1px solid var(--color-accent-chip)",
              }}
            >
              <div className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--color-accent-deep)] font-bold mb-2">
                Optivian is best for
              </div>
              <p className="text-[14px] text-[var(--color-text-2)] leading-[1.55]">
                {c.bestFor.optivian}
              </p>
            </div>
            <div
              className="p-6 rounded-[14px]"
              style={{
                background: "var(--color-panel)",
                border: "1px solid var(--color-line)",
              }}
            >
              <div className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--color-text-2)] font-bold mb-2">
                {c.competitor} is best for
              </div>
              <p className="text-[14px] text-[var(--color-text-2)] leading-[1.55]">
                {c.bestFor.competitor}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[1080px] mx-auto">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-6">Feature matrix</h2>
            <div
              className="rounded-[14px] overflow-hidden"
              style={{
                background: "var(--color-panel)",
                border: "1px solid var(--color-line)",
                boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
              }}
            >
              <table className="w-full text-[13.5px]">
                <thead style={{ background: "var(--color-panel-2)" }}>
                  <tr className="text-[var(--color-text-2)] text-[11.5px] uppercase tracking-[0.14em]">
                    <th className="text-left py-3 px-4">Feature</th>
                    <th className="text-left py-3 px-4 text-[var(--color-accent)]">Optivian</th>
                    <th className="text-left py-3 px-4">{c.competitor}</th>
                  </tr>
                </thead>
                <tbody className="text-[var(--color-text-2)]">
                  {c.matrix.map((row) => (
                    <tr key={row.feature} className="border-t border-[var(--color-line-2)]">
                      <td className="py-3 px-4 font-semibold text-[var(--color-text)]">{row.feature}</td>
                      <td className="py-3 px-4">{row.optivian}</td>
                      <td className="py-3 px-4 text-[var(--color-text-2)]">{row.competitor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[12.5px] text-[var(--color-text-2)] italic mt-4">
              Last updated 2026-05-09. We update these tables when either platform ships a feature
              that materially changes the comparison.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[1080px] mx-auto grid grid-cols-2 gap-4 max-md:grid-cols-1">
            <div
              className="p-6 rounded-[14px]"
              style={{
                background: "var(--color-accent-soft)",
                border: "1px solid var(--color-accent-chip)",
              }}
            >
              <h3 className="text-[16px] font-semibold mb-3 text-[var(--color-text)]">
                Pick Optivian when…
              </h3>
              <ul className="flex flex-col gap-2 text-[13.5px] text-[var(--color-text-2)] leading-[1.6]">
                {c.whenToPick
                  .filter((w) => w.side === "optivian")
                  .map((w) => (
                    <li key={w.line} className="flex gap-2">
                      <span className="text-[var(--color-accent)] mt-1">→</span>
                      <span>{w.line}</span>
                    </li>
                  ))}
              </ul>
            </div>
            <div
              className="p-6 rounded-[14px]"
              style={{
                background: "var(--color-panel)",
                border: "1px solid var(--color-line)",
              }}
            >
              <h3 className="text-[16px] font-semibold mb-3 text-[var(--color-text)]">
                Pick {c.competitor} when…
              </h3>
              <ul className="flex flex-col gap-2 text-[13.5px] text-[var(--color-text-2)] leading-[1.6]">
                {c.whenToPick
                  .filter((w) => w.side === "competitor")
                  .map((w) => (
                    <li key={w.line} className="flex gap-2">
                      <span className="text-[var(--color-text-2)] mt-1">→</span>
                      <span>{w.line}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-3">Pricing</h2>
            <p className="text-[14px] text-[var(--color-text-2)] leading-[1.7] mb-6">
              {c.pricingNote}{" "}
              <Link href="/pricing/" className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]">
                See full Optivian pricing →
              </Link>
            </p>

            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5 mt-10">FAQ</h2>
            <div className="flex flex-col gap-3">
              {c.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-[12px] p-5"
                  style={{
                    background: "var(--color-panel)",
                    border: "1px solid var(--color-line)",
                  }}
                >
                  <summary className="cursor-pointer text-[14px] font-semibold text-[var(--color-text)] flex justify-between items-center list-none [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-[var(--color-accent)] text-[18px] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[var(--color-text-2)]">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-12 flex gap-3 justify-center flex-wrap">
              <Button href="/signup/">Try Optivian free</Button>
              <Button href={`/solutions/migrate-from-${c.slug}/`} variant="ghost">
                Migration playbook
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
