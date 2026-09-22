import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd, faqLd, articleLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { STACKS } from "@/lib/content/stacks";
import { MIGRATIONS } from "@/lib/content/migrations";

export function generateStaticParams() {
  const stacks = STACKS.map((s) => ({ slug: s.slug }));
  const migrations = MIGRATIONS.map((m) => ({ slug: `migrate-from-${m.slug}` }));
  return [...stacks, ...migrations];
}

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;

  if (slug.startsWith("migrate-from-")) {
    const source = slug.replace("migrate-from-", "");
    const m = MIGRATIONS.find((x) => x.slug === source);
    if (!m) return {};
    return buildMetadata({
      title: `Migrate from ${m.source}`,
      description: `Moving from ${m.source} to Optivian — mapping, step-by-step playbook, and what changes for your stack.`,
      path: `/solutions/migrate-from-${m.slug}/`,
      type: "article",
      keywords: [`${m.source} alternative`, `migrate from ${m.source}`, `${m.source} to Optivian`],
    });
  }

  const s = STACKS.find((x) => x.slug === slug);
  if (!s) return {};
  return buildMetadata({
    title: `Deploy ${s.fullName} on Optivian`,
    description: `${s.intro} A real deploy guide with config and commands.`,
    path: `/solutions/${s.slug}/`,
    type: "article",
    keywords: [`deploy ${s.name}`, `${s.name} hosting`, `${s.name} PaaS`, `${s.name} on bare metal`],
  });
}

export default async function SolutionDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;

  if (slug.startsWith("migrate-from-")) {
    const source = slug.replace("migrate-from-", "");
    const m = MIGRATIONS.find((x) => x.slug === source);
    if (!m) notFound();
    return <MigrationPage migration={m} />;
  }

  const s = STACKS.find((x) => x.slug === slug);
  if (!s) notFound();
  return <StackPage stack={s} />;
}

function StackPage({ stack: s }: { stack: typeof STACKS[number] }) {
  const path = `/solutions/${s.slug}/`;
  return (
    <>
      <JsonLd
        id={`stack-${s.slug}-jsonld`}
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions/" },
            { name: `Deploy ${s.fullName}`, path },
          ]),
          articleLd({
            headline: `Deploy ${s.fullName} on Optivian`,
            description: s.intro,
            path,
            datePublished: "2026-05-09",
            author: "Optivian",
          }),
          faqLd(s.faqs),
        ]}
      />

      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-[var(--color-text-2)]">
            <Link href="/solutions/" className="hover:text-[var(--color-accent)]">
              Solutions
            </Link>
            <span className="mx-1.5 opacity-50">/</span>
            <span className="text-[var(--color-text-2)]">{s.fullName}</span>
          </nav>

          <div className="max-w-[820px]">
            <Eyebrow>Deploy guide</Eyebrow>
            <h1 className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Deploy {s.fullName}
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                in three steps.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[17px] leading-[1.55] max-w-[640px] mb-9">
              {s.intro}
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button href="/signup/">Start deploying →</Button>
              <Button href="/pricing/" variant="ghost">
                See pricing
              </Button>
            </div>
            {s.migrateHint ? (
              <p className="mt-6 text-[13px] text-[var(--color-text-2)]">
                {s.migrateHint.line}{" "}
                <Link
                  href={s.migrateHint.href}
                  className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
                >
                  Migrate from {s.migrateHint.from} →
                </Link>
              </p>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
            {s.benefits.map((b) => (
              <div
                key={b.title}
                className="p-7 rounded-[14px]"
                style={{
                  background: "var(--color-panel)",
                  border: "1px solid var(--color-line)",
                  boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                }}
              >
                <h3 className="text-[16px] font-semibold mb-2 text-[var(--color-text)]">
                  {b.title}
                </h3>
                <p className="text-[13px] leading-[1.6] text-[var(--color-text-2)]">{b.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-6">Three steps</h2>
            <ol className="grid grid-cols-1 gap-3">
              {s.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-4 p-5 rounded-[12px]"
                  style={{
                    background: "var(--color-panel)",
                    border: "1px solid var(--color-line)",
                  }}
                >
                  <span
                    className="w-8 h-8 flex-none rounded-full grid place-items-center text-[14px] font-bold text-[var(--color-bg)]"
                    style={{ background: "var(--color-accent)" }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold mb-1 text-[var(--color-text)]">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] text-[var(--color-text-2)] leading-[1.55]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5">{s.codeBlock.title}</h2>
            <div
              className="rounded-[14px] overflow-hidden"
              style={{
                background: "var(--color-term)",
                border: "1px solid var(--color-term-line)",
              }}
            >
              <div
                className="px-5 py-2.5 border-b border-[var(--color-term-line)] text-[11.5px] uppercase tracking-[0.18em] text-[var(--color-term-dim)] font-semibold"
                style={{ background: "var(--color-carbon)" }}
              >
                {s.codeBlock.lang}
              </div>
              <pre
                className="px-6 py-5 overflow-x-auto text-[13px] leading-[1.7]"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-term-text)" }}
              >
                <code>{s.codeBlock.code}</code>
              </pre>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-6">FAQ</h2>
            <div className="flex flex-col gap-3">
              {s.faqs.map((f) => (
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
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div
            className="relative overflow-hidden rounded-[20px] p-12 text-center"
            style={{
              background: "var(--color-panel)",
              border: "1px solid var(--color-line)",
              boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
            }}
          >
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-3">
              Ready to ship {s.fullName}?
            </h2>
            <p className="text-[var(--color-text-2)] text-[14px] mb-6 max-w-[480px] mx-auto">
              Start with a 30-day free trial — no card required. Then Hobby ₹500/mo or Pro ₹2,000/mo, usage included.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button href="/signup/">Start free</Button>
              <Button href="/contact/" variant="ghost">
                Talk to us
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function MigrationPage({ migration: m }: { migration: typeof MIGRATIONS[number] }) {
  const path = `/solutions/migrate-from-${m.slug}/`;
  return (
    <>
      <JsonLd
        id={`migrate-${m.slug}-jsonld`}
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions/" },
            { name: `Migrate from ${m.source}`, path },
          ]),
          articleLd({
            headline: `Migrate from ${m.source} to Optivian`,
            description: m.intro,
            path,
            datePublished: "2026-05-09",
            author: "Optivian",
          }),
          faqLd(m.faqs),
        ]}
      />

      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-[var(--color-text-2)]">
            <Link href="/solutions/" className="hover:text-[var(--color-accent)]">
              Solutions
            </Link>
            <span className="mx-1.5 opacity-50">/</span>
            <span className="text-[var(--color-text-2)]">Migrate from {m.source}</span>
          </nav>

          <div className="max-w-[820px]">
            <Eyebrow>Migration playbook</Eyebrow>
            <h1 className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              {m.source} →{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                Optivian
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[640px] mb-2 italic">
              {m.positioning}
            </p>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[640px] mb-9">
              {m.intro}
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button href="/signup/">Start migrating →</Button>
              <Button href="/contact/?topic=migration" variant="ghost">
                Get migration help
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto mb-12">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5">
              Why teams move from {m.source}
            </h2>
            <div className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
              {m.whyMove.map((w) => (
                <div
                  key={w.title}
                  className="p-5 rounded-[12px]"
                  style={{
                    background: "var(--color-panel)",
                    border: "1px solid var(--color-line)",
                  }}
                >
                  <h3 className="text-[14px] font-semibold mb-2 text-[var(--color-text)]">
                    {w.title}
                  </h3>
                  <p className="text-[12.5px] text-[var(--color-text-2)] leading-[1.6]">
                    {w.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-[820px] mx-auto mb-12">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5">Mental-model mapping</h2>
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
                    <th className="text-left py-3 px-4">{m.source}</th>
                    <th className="text-left py-3 px-4">Optivian</th>
                  </tr>
                </thead>
                <tbody className="text-[var(--color-text-2)]">
                  {m.mapping.map((row) => (
                    <tr key={row.from} className="border-t border-[var(--color-line-2)]">
                      <td className="py-3 px-4 font-semibold text-[var(--color-text)]">{row.from}</td>
                      <td className="py-3 px-4">{row.to}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-[820px] mx-auto mb-12">
            <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5">Step by step</h2>
            <ol className="flex flex-col gap-3">
              {m.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="flex gap-4 p-5 rounded-[12px]"
                  style={{
                    background: "var(--color-panel)",
                    border: "1px solid var(--color-line)",
                  }}
                >
                  <span
                    className="w-8 h-8 flex-none rounded-full grid place-items-center text-[14px] font-bold text-[var(--color-bg)]"
                    style={{ background: "var(--color-accent)" }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold mb-1 text-[var(--color-text)]">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] text-[var(--color-text-2)] leading-[1.55]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {m.codeBlock ? (
            <div className="max-w-[820px] mx-auto mb-12">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5">{m.codeBlock.title}</h2>
              <div
                className="rounded-[14px] overflow-hidden"
                style={{
                  background: "var(--color-term)",
                  border: "1px solid var(--color-term-line)",
                }}
              >
                <div
                  className="px-5 py-2.5 border-b border-[var(--color-term-line)] text-[11.5px] uppercase tracking-[0.18em] text-[var(--color-term-dim)] font-semibold"
                  style={{ background: "var(--color-carbon)" }}
                >
                  {m.codeBlock.lang}
                </div>
                <pre
                  className="px-6 py-5 overflow-x-auto text-[13px] leading-[1.7]"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-term-text)" }}
                >
                  <code>{m.codeBlock.code}</code>
                </pre>
              </div>
            </div>
          ) : null}

          <div className="max-w-[820px] mx-auto mb-12">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-6">FAQ</h2>
            <div className="flex flex-col gap-3">
              {m.faqs.map((f) => (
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
          </div>

          <div
            className="max-w-[820px] mx-auto rounded-[20px] p-10 text-center"
            style={{
              background: "var(--color-panel)",
              border: "1px solid var(--color-line)",
              boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
            }}
          >
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-3">
              We&apos;ll help you cut over.
            </h2>
            <p className="text-[var(--color-text-2)] text-[14px] mb-6 max-w-[480px] mx-auto">
              Pro and above includes a free migration session. Share your stack, we&apos;ll plan
              the cutover with you.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button href="/contact/?topic=migration">Book a migration call</Button>
              <Button href="/signup/" variant="ghost">
                Sign up first
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
