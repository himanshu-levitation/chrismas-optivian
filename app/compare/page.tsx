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
                    "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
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
                className="block p-7 rounded-[14px] hover:-translate-y-[2px] transition-transform duration-300"
                style={{
                  background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <h2 className="text-[20px] font-bold mb-2 text-[var(--color-text)]">
                  Optivian vs {c.competitor}
                </h2>
                <p className="text-[13px] leading-[1.6] text-[var(--color-text-3)] mb-4">
                  {c.positioning}
                </p>
                <span className="text-[13px] text-[var(--color-lime)] font-medium">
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
