import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { STACKS } from "@/lib/content/stacks";
import { MIGRATIONS } from "@/lib/content/migrations";

export const metadata = buildMetadata({
  title: "Solutions",
  description:
    "Deploy guides for every major framework — Next.js, Django, Rails, Node, Python, FastAPI, Go, Laravel, Express, Flask. Plus migration paths from Heroku, Vercel, Render, Railway and AWS.",
  path: "/solutions/",
});

export default function SolutionsHubPage() {
  return (
    <>
      <JsonLd
        id="solutions-hub-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mb-14">
            <Eyebrow>Solutions</Eyebrow>
            <h1 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Pick your stack.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                Push, deploy, ship.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[640px]">
              Real, deploy-tested guides for every framework we support — and migration paths if
              you&apos;re moving from a different platform.
            </p>
          </div>

          {/* Stacks */}
          <div className="mb-14">
            <h2 className="text-[20px] font-bold tracking-[-0.01em] mb-1">By stack</h2>
            <p className="text-[13px] text-[var(--color-text-2)] mb-6">
              Each guide ships a real config and a working build/start command pair.
            </p>
            <div className="grid grid-cols-3 gap-3.5 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
              {STACKS.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}/`}
                  className="block p-6 rounded-[14px] hover:-translate-y-[2px] hover:border-[var(--color-accent-chip)] transition-all duration-300"
                  style={{
                    background: "var(--color-panel)",
                    border: "1px solid var(--color-line)",
                    boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                  }}
                >
                  <h3 className="text-[16px] font-semibold mb-2 text-[var(--color-text)]">
                    Deploy {s.fullName}
                  </h3>
                  <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-2)] mb-3 line-clamp-3">
                    {s.intro}
                  </p>
                  <span className="text-[12.5px] text-[var(--color-accent)] font-medium">
                    Read guide →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Migrations */}
          <div className="mb-14">
            <h2 className="text-[20px] font-bold tracking-[-0.01em] mb-1">By migration source</h2>
            <p className="text-[13px] text-[var(--color-text-2)] mb-6">
              Step-by-step playbooks for moving from another platform.
            </p>
            <div className="grid grid-cols-3 gap-3.5 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
              {MIGRATIONS.map((m) => (
                <Link
                  key={m.slug}
                  href={`/solutions/migrate-from-${m.slug}/`}
                  className="block p-6 rounded-[14px] hover:-translate-y-[2px] hover:border-[var(--color-accent-chip)] transition-all duration-300"
                  style={{
                    background: "var(--color-panel)",
                    border: "1px solid var(--color-line)",
                    boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                  }}
                >
                  <h3 className="text-[16px] font-semibold mb-2 text-[var(--color-text)]">
                    Migrate from {m.source}
                  </h3>
                  <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-2)] mb-3 line-clamp-3">
                    {m.intro}
                  </p>
                  <span className="text-[12.5px] text-[var(--color-accent)] font-medium">
                    Read playbook →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div
            className="rounded-[14px] p-7 flex items-center justify-between gap-6 flex-wrap"
            style={{
              background: "var(--color-accent-soft)",
              border: "1px solid var(--color-accent-chip)",
            }}
          >
            <div>
              <h3 className="text-[16px] font-semibold mb-1 text-[var(--color-text)]">
                Stack not listed?
              </h3>
              <p className="text-[13px] text-[var(--color-text-2)] leading-[1.55] max-w-[520px]">
                If your runtime can be containerised, it can run on Optivian. Bring a Dockerfile
                or talk to us — we&apos;ll get you deployed.
              </p>
            </div>
            <Button href="/contact/?topic=stack">Talk to us</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
