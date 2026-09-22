import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { COMPARES } from "@/lib/content/compares";

export const metadata = buildMetadata({
  title: "Compare Optivian to alternatives",
  description:
    "Honest, side-by-side comparisons of Optivian against Vercel, Render, Railway, Heroku, and AWS. Feature matrices, pricing, and when to pick each.",
  path: "/compare/",
});

export default function CompareHubPage() {
  return (
    <>
      <JsonLd
        id="compare-hub-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mb-14">
            <Eyebrow>Compare</Eyebrow>
            <h1 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Honest comparisons.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                Including when not to pick us.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[640px]">
              Optivian isn&apos;t the right answer for everyone. These pages tell you when it is
              and when it isn&apos;t — feature by feature, plan by plan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
            {COMPARES.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/optivian-vs-${c.slug}/`}
                className="block p-7 rounded-[14px] hover:-translate-y-[2px] hover:border-[var(--color-accent-chip)] transition-all duration-300"
                style={{
                  background: "var(--color-panel)",
                  border: "1px solid var(--color-line)",
                  boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                }}
              >
                <h2 className="text-[20px] font-bold mb-2 text-[var(--color-text)]">
                  Optivian vs {c.competitor}
                </h2>
                <p className="text-[13px] leading-[1.6] text-[var(--color-text-2)] mb-4">
                  {c.positioning}
                </p>
                <span className="text-[13px] text-[var(--color-accent)] font-medium">
                  Read comparison →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
