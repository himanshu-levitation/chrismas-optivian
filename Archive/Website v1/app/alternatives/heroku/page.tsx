import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd, faqLd, articleLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Heroku alternatives in 2026",
  description:
    "An honest comparison of the platforms most teams pick when they leave Heroku — Optivian, Render, Railway, Fly.io, AWS App Runner. Strengths, tradeoffs, and which one fits your team.",
  path: "/alternatives/heroku/",
  type: "article",
  keywords: ["Heroku alternative", "Heroku replacement", "Heroku alternatives 2026", "platform like Heroku"],
});

const alternatives = [
  {
    name: "Optivian",
    slug: "optivian",
    bestFor: "Indian-incorporated teams, GST/UPI billing requirements, audit-grade defaults included on Pro.",
    pros: [
      "INR billing with GST + UPI Autopay",
      "Procfile-style mental model preserved",
      "Audit log + encrypted env vars on Pro+",
      "Per-second metering on bare-metal pricing",
    ],
    cons: [
      "Early-stage; ecosystem still small",
      "No first-party Object Storage yet (R2-friendly)",
      "Smaller add-ons catalogue than Heroku",
    ],
    href: "/compare/optivian-vs-heroku/",
    cta: "Detailed Optivian vs Heroku",
    primary: true,
  },
  {
    name: "Render",
    slug: "render",
    bestFor: "USD-billed teams in NA/EU that want a clean PaaS without learning AWS.",
    pros: [
      "Mature, multi-region presence",
      "Render Disk for stateful workloads",
      "Mature template marketplace",
    ],
    cons: [
      "USD-only billing",
      "Audit log gated to Enterprise",
      "Less aggressive on per-second metering than newer entrants",
    ],
    href: "/compare/optivian-vs-render/",
    cta: "Compare to Render",
  },
  {
    name: "Railway",
    slug: "railway",
    bestFor: "Solo developers and prototyping teams that benefit from the canvas UX and templates.",
    pros: [
      "Best onboarding in the space",
      "Visual project graph",
      "Large templates marketplace",
    ],
    cons: [
      "USD-only billing",
      "Less production-grade defaults",
      "Variable pricing if you don't set caps",
    ],
    href: "/compare/optivian-vs-railway/",
    cta: "Compare to Railway",
  },
  {
    name: "Fly.io",
    slug: "fly",
    bestFor: "Teams that need workloads close to many regions, with Docker-native deploys.",
    pros: [
      "Many global regions",
      "Docker-native, full Linux primitives",
      "Native private networking between apps",
    ],
    cons: [
      "Operationally hands-on at scale",
      "USD-only billing",
      "Complexity surfaces faster than Heroku-style PaaS",
    ],
    href: null,
    cta: "Read Fly.io docs",
  },
  {
    name: "AWS App Runner",
    slug: "aws-app-runner",
    bestFor: "Teams already deep in AWS who want App Runner&rsquo;s &ldquo;deploy a container&rdquo; UX.",
    pros: [
      "Native to AWS IAM, VPC, ECR",
      "Scales to zero",
      "Tight integration with other AWS services",
    ],
    cons: [
      "AWS surface area still leaks through",
      "Pricing line items multiply quickly",
      "Not a Heroku-style developer experience",
    ],
    href: "/compare/optivian-vs-aws/",
    cta: "Compare to AWS",
  },
];

const faqs = [
  {
    q: "Why are people leaving Heroku?",
    a: "Pricing creep on dyno hours and add-ons, the loss of free tier in 2022, slower platform development, and currency / tax friction for non-US teams. The mental model is still good — Procfile-style PaaS is a great default — but the economics push customers to look around.",
  },
  {
    q: "Which alternative is best for a Django / Rails app?",
    a: "Optivian, Render, and Railway all run Django and Rails well. The decision usually comes down to billing currency and whether you need add-ons that one platform has and another doesn&rsquo;t. Optivian is the strongest pick for Indian-billed teams; Render for USD teams in NA/EU; Railway for prototypes.",
  },
  {
    q: "What about migration cost?",
    a: "Most Heroku apps move with one Procfile-to-platform-config translation. Database migration is usually pg_dump → restore (or logical replication for zero downtime). On Optivian, Pro and Business plans include a free migration session.",
  },
  {
    q: "Is Optivian production-ready if it&rsquo;s pre-launch?",
    a: "We&rsquo;re in early access — the platform runs production workloads for friendly customers today. We&rsquo;re honest about pre-launch status because that affects which compliance reports are available (full SOC 2 isn&rsquo;t yet). For most workloads — yes, it&rsquo;s production-ready.",
  },
];

export default function HerokuAlternativesPage() {
  const path = "/alternatives/heroku/";
  return (
    <>
      <JsonLd
        id="alt-heroku-jsonld"
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Alternatives", path: "/alternatives/heroku/" },
            { name: "Heroku", path },
          ]),
          articleLd({
            headline: "Heroku alternatives in 2026: an honest comparison",
            description:
              "Optivian, Render, Railway, Fly.io, and AWS App Runner — when each one is the right answer.",
            path,
            datePublished: "2026-05-09",
            author: "Optivian",
          }),
          faqLd(faqs),
        ]}
      />

      <Section>
        <Container>
          <div className="max-w-[820px]">
            <Eyebrow>Heroku alternatives</Eyebrow>
            <h1 className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Leaving Heroku?
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                Here are your real options.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[680px]">
              We make Optivian. We&apos;d obviously like you to pick us. We&apos;d also rather you
              pick the right tool — so this page lays out the five platforms most teams actually
              evaluate, what each one is great at, and what they&apos;re not.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="flex flex-col gap-4 max-w-[1080px]">
            {alternatives.map((alt) => (
              <div
                key={alt.slug}
                className="grid grid-cols-[200px_1fr_auto] gap-6 p-6 rounded-[14px] items-start max-md:grid-cols-1"
                style={
                  alt.primary
                    ? {
                        background: "var(--color-accent-soft)",
                        border: "1px solid var(--color-accent-chip)",
                      }
                    : {
                        background: "var(--color-panel)",
                        border: "1px solid var(--color-line)",
                        boxShadow: "0 24px 56px -16px rgba(23,23,27,0.10)",
                      }
                }
              >
                <div>
                  <h3 className="text-[20px] font-bold tracking-[-0.01em] text-[var(--color-text)] mb-1">
                    {alt.name}
                    {alt.primary ? (
                      <span
                        className="ml-2 inline-block text-[10px] font-bold tracking-[0.14em] uppercase px-2 py-0.5 rounded-md align-middle text-[var(--color-bg)]"
                        style={{ background: "var(--color-accent)" }}
                      >
                        Us
                      </span>
                    ) : null}
                  </h3>
                  <p className="text-[12.5px] text-[var(--color-text-2)] leading-[1.55]">
                    Best for: {alt.bestFor}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-ok)] font-bold mb-2">
                      Strengths
                    </div>
                    <ul className="flex flex-col gap-1 text-[12.5px] text-[var(--color-text-2)] leading-[1.5]">
                      {alt.pros.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="text-[var(--color-ok)] mt-0.5">+</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.18em] text-[var(--color-text-2)] font-bold mb-2">
                      Tradeoffs
                    </div>
                    <ul className="flex flex-col gap-1 text-[12.5px] text-[var(--color-text-2)] leading-[1.5]">
                      {alt.cons.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-0.5">−</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex justify-end">
                  {alt.href ? (
                    <Link
                      href={alt.href}
                      className="text-[12.5px] text-[var(--color-accent)] font-medium whitespace-nowrap"
                    >
                      {alt.cta} →
                    </Link>
                  ) : (
                    <span className="text-[12.5px] text-[var(--color-text-2)] whitespace-nowrap">
                      {alt.cta}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-6">Common questions</h2>
            <div className="flex flex-col gap-3">
              {faqs.map((f) => (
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

            <div className="mt-12 text-center">
              <p className="text-[14px] text-[var(--color-text-2)] mb-5">
                Ready to migrate? Start with our Heroku playbook.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button href="/solutions/migrate-from-heroku/">Heroku → Optivian playbook</Button>
                <Button href="/contact/?topic=migration" variant="ghost">
                  Talk to a human
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
