import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { buildMetadata } from "@/lib/seo";
import { faqLd, breadcrumbLd, pricingOfferLd } from "@/lib/jsonld";
import { SITE } from "@/lib/site";
import {
  PLANS,
  PLAN_INCLUDED_EVERYWHERE,
  PAYG_RATES,
  PAYG_FOOTNOTE,
  ADD_ONS,
  PRICING_FAQS,
} from "@/lib/content/pricing";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Simple INR pricing with a usage credit built into every plan — Hobby ₹500/mo, Pro ₹2,000/mo, custom Business. Go beyond your credit and you only pay for what you use, metered per-second. 30-day free trial, GST invoices, UPI Autopay.",
  path: "/pricing/",
  keywords: [
    "Optivian pricing",
    "PaaS pricing India",
    "usage-based hosting pricing",
    "GST cloud pricing",
    "UPI Autopay PaaS",
  ],
});

/** `onDark` is for the featured (carbon) plan card, where the tick needs to stay legible. */
const CheckIcon = ({ onDark = false }: { onDark?: boolean }) => (
  <span
    className="w-3.5 h-3.5 mt-0.5 flex-none rounded-full grid place-items-center"
    style={{ background: onDark ? "rgba(34,194,115,.18)" : "rgba(27,138,80,.12)" }}
  >
    <svg viewBox="0 0 16 16" fill="none" width="9" height="9">
      <path
        d="M3.5 8.5l3 3 6-7"
        stroke={onDark ? "var(--color-ok-dot)" : "var(--color-ok)"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </span>
);

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="max-w-[760px] mx-auto text-center mt-16 mb-7">
      <h2 className="text-[clamp(22px,2.8vw,32px)] leading-[1.1] tracking-[-0.02em] font-bold">
        {title}
      </h2>
      <p className="mt-2 text-[14px] leading-[1.5] text-[var(--color-text-2)] max-w-[560px] mx-auto">
        {subtitle}
      </p>
    </div>
  );
}

function UsageViz() {
  return (
    <div className="max-w-[760px] mx-auto mb-14">
      <div
        className="rounded-[14px] p-6"
        style={{
          background: "var(--color-panel)",
          border: "1px solid var(--color-line)",
          boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
        }}
      >
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] font-semibold mb-3">
          <span className="text-[var(--color-accent)]">You pay — active usage</span>
          <span className="text-[var(--color-text-2)]">Idle — you don&apos;t</span>
        </div>
        <div
          className="h-3 w-full rounded-full overflow-hidden flex"
          style={{ background: "var(--color-panel-3)" }}
        >
          <div
            className="h-full"
            style={{
              width: "34%",
              background:
                "linear-gradient(90deg, var(--color-accent-lav), var(--color-accent))",
            }}
          />
        </div>
        <div className="flex items-center justify-between mt-3 text-[12px]">
          <span className="text-[var(--color-text-2)]">
            Only pay for the CPU &amp; memory your app actually uses, metered per-second.
          </span>
          <span
            className="text-[var(--color-text-2)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            no idle box costs
          </span>
        </div>
      </div>
    </div>
  );
}

function PlansPanel() {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3.5 max-[1000px]:grid-cols-1">
        {PLANS.map((plan) => {
          const isMailto = plan.ctaHref.startsWith("mailto:");
          const dark = plan.featured;
          return (
            <div
              key={plan.code}
              className="relative p-[28px_24px_24px] rounded-[14px] flex flex-col"
              style={
                dark
                  ? {
                      background: "var(--color-carbon)",
                      border: "1px solid var(--color-carbon)",
                      boxShadow: "0 30px 60px -24px rgba(23,23,27,0.35)",
                    }
                  : {
                      background: "var(--color-panel)",
                      border: "1px solid var(--color-line)",
                      boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                    }
              }
            >
              {plan.featured ? (
                <span
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-[0.14em] px-3 py-1 rounded-md uppercase whitespace-nowrap"
                  style={{
                    background: "var(--color-bg)",
                    color: "var(--color-text)",
                    boxShadow: "0 6px 18px -4px rgba(23,23,27,0.35)",
                  }}
                >
                  Most popular
                </span>
              ) : null}
              <div
                className="text-[20px] font-bold tracking-[-0.01em]"
                style={{ color: dark ? "#FAF9F6" : "var(--color-text)" }}
              >
                {plan.name}
              </div>
              <div
                className="text-[12px] mt-1.5 mb-5 leading-[1.4]"
                style={{ color: dark ? "#A9A7B5" : "var(--color-text-2)" }}
              >
                {plan.tagline}
              </div>
              <div className="flex items-baseline gap-1">
                <span
                  className="text-[32px] font-bold tracking-[-0.03em]"
                  style={{ color: dark ? "#FAF9F6" : "var(--color-text)" }}
                >
                  {plan.price}
                </span>
                {plan.per ? (
                  <span
                    className="text-[12px]"
                    style={{ color: dark ? "#A9A7B5" : "var(--color-text-2)" }}
                  >
                    {plan.per}
                  </span>
                ) : null}
              </div>
              <div
                className="text-[12px] mt-1.5 mb-5"
                style={{ color: dark ? "var(--color-accent-lav)" : "var(--color-accent)" }}
              >
                {plan.includedCredit}
              </div>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {plan.caps.map((cap) => (
                  <span
                    key={cap}
                    className="text-[11px] font-medium px-2 py-1 rounded-md"
                    style={{
                      background: dark ? "rgba(255,255,255,.06)" : "var(--color-panel-3)",
                      border: dark
                        ? "1px solid var(--color-term-line)"
                        : "1px solid var(--color-line)",
                      color: dark ? "#D6D4DE" : "var(--color-text-2)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {cap}
                  </span>
                ))}
              </div>
              <ul className="list-none flex flex-col gap-2 mb-5 flex-1">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2 text-[12.5px] items-start"
                    style={{ color: dark ? "#D6D4DE" : "var(--color-text-2)" }}
                  >
                    <CheckIcon onDark={dark} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {plan.trial ? (
                <p
                  className="text-[11.5px] leading-[1.45] mb-3"
                  style={{ color: dark ? "#A9A7B5" : "var(--color-text-2)" }}
                >
                  {plan.trial}
                </p>
              ) : null}
              <Button
                href={plan.ctaHref}
                external={isMailto}
                variant={plan.featured ? "ghost" : "primary"}
                className="w-full justify-center"
              >
                {plan.cta}
              </Button>
            </div>
          );
        })}
      </div>

      <div
        className="mt-9 p-6 rounded-[14px]"
        style={{
          background: "var(--color-panel)",
          border: "1px solid var(--color-line)",
          boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
        }}
      >
        <h3 className="text-[14px] font-semibold mb-4 text-[var(--color-text)]">
          Included on every plan
        </h3>
        <ul className="grid grid-cols-3 gap-3 max-[900px]:grid-cols-2 max-md:grid-cols-1 list-none">
          {PLAN_INCLUDED_EVERYWHERE.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-[12.5px] text-[var(--color-text-2)] items-start"
            >
              <CheckIcon />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PaygPanel() {
  return (
    <div className="max-w-[760px] mx-auto">
      <p className="text-[14px] leading-[1.6] text-[var(--color-text-2)] mb-6">
        Every plan ships with an included usage credit. When you go beyond it, you only pay for
        what you actually run — compute, memory, disk, egress, and builds — metered per-second.
        Scale to zero and usage drops to zero.
      </p>
      <div
        className="rounded-[14px] overflow-hidden"
        style={{
          background: "var(--color-panel)",
          border: "1px solid var(--color-line)",
          boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
        }}
      >
        <div
          className="grid grid-cols-[1fr_auto] gap-4 px-6 py-3 text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-2)] font-semibold border-b border-[var(--color-line)] bg-[var(--color-panel-2)]"
        >
          <span>Resource</span>
          <span className="text-right">Rate</span>
        </div>
        {PAYG_RATES.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[1fr_auto] gap-4 px-6 py-4 border-b border-[var(--color-line-2)] last:border-b-0 items-center"
          >
            <div>
              <div className="text-[14px] font-semibold text-[var(--color-text)]">
                {row.label}
              </div>
              <div
                className="text-[11.5px] text-[var(--color-text-2)] mt-0.5"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {row.raw}
              </div>
            </div>
            <div
              className="text-[14px] font-semibold text-[var(--color-accent)] text-right whitespace-nowrap"
            >
              {row.display}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12px] text-[var(--color-text-2)] leading-[1.5]">{PAYG_FOOTNOTE}</p>
    </div>
  );
}

function AddOnsPanel() {
  return (
    <div className="grid grid-cols-2 gap-3.5 max-md:grid-cols-1">
      {ADD_ONS.map((addon) => (
        <div
          key={addon.title}
          className="p-6 rounded-[14px]"
          style={{
            background: "var(--color-panel)",
            border: "1px solid var(--color-line)",
            boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
          }}
        >
          <h3 className="text-[15px] font-semibold mb-2 text-[var(--color-text)]">
            {addon.title}
          </h3>
          <p className="text-[13px] leading-[1.55] text-[var(--color-text-2)] flex gap-2 items-start mb-1.5">
            <CheckIcon />
            <span>{addon.included}</span>
          </p>
          <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-2)] pl-[22px]">
            {addon.thenRate}
          </p>
        </div>
      ))}
      <p className="col-span-2 max-md:col-span-1 mt-1 text-[12px] text-[var(--color-text-2)] leading-[1.5]">
        {PAYG_FOOTNOTE}
      </p>
    </div>
  );
}

export default function PricingPage() {
  const breadcrumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing/" },
  ]);

  const offerLd = pricingOfferLd({
    name: "Optivian",
    description:
      "Deploy apps, databases, and workers with a usage credit built into every plan. Pay-as-you-go beyond your credit, metered per-second. Hobby ₹500/mo, Pro ₹2,000/mo, plus custom Business. 30-day free trial.",
    path: "/pricing/",
    offers: PLANS.filter(
      (p): p is typeof p & { priceInr: number } => p.priceInr !== null,
    ).map((p) => ({ name: p.name, priceInr: p.priceInr })),
  });

  return (
    <>
      <JsonLd id="pricing-jsonld" data={[breadcrumbs, offerLd, faqLd(PRICING_FAQS)]} />

      <Section>
        <Container>
          <div className="max-w-[760px] mx-auto text-center mb-12">
            <Eyebrow>Pricing</Eyebrow>
            <h1 className="text-[clamp(40px,6vw,72px)] leading-[1] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Pay only for what your
              <br />
              app uses,{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, var(--color-accent) 0%, var(--color-accent-deep) 100%)",
                }}
              >
                by the second.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[600px] mx-auto">
              Every plan includes a usage credit. Run apps, databases and builds against it,
              metered per-second — go beyond it and you only pay for what you actually use. Start
              with a 30-day free trial. No credit card required.
            </p>
          </div>

          <UsageViz />

          <PlansPanel />

          <SectionHeading
            title="Beyond your credit, only pay for what you use"
            subtitle="Once you pass your plan's included usage, extra is metered per-second at these rates."
          />
          <PaygPanel />

          <SectionHeading
            title="Add-ons & what's included"
            subtitle="Databases, storage, builds and backups — included grants, then honest per-second rates."
          />
          <AddOnsPanel />

          <div className="mt-16 grid grid-cols-3 gap-4 max-[1100px]:grid-cols-1">
            {[
              {
                title: "Indian businesses",
                body: "Prices in INR with 18% GST on a separate line. Sequential invoice numbering, HSN code. Ready for your accountant.",
              },
              {
                title: "No surprise bills",
                body: "Usage is metered per-second and shown live, so the bill tracks exactly what you ran. Set spend caps and alerts, and scale to zero when idle.",
              },
              {
                title: "Cancel any time",
                body: "Downgrade or cancel from settings. Your data and configuration are retained for 90 days, then permanently deleted.",
              },
            ].map((row) => (
              <div
                key={row.title}
                className="p-5 rounded-[12px]"
                style={{
                  background: "var(--color-panel)",
                  border: "1px solid var(--color-line)",
                  boxShadow: "0 24px 56px -16px rgba(23,23,27,0.10)",
                }}
              >
                <h3 className="text-[14px] font-semibold mb-2 text-[var(--color-text)]">
                  {row.title}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[var(--color-text-2)]">{row.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[760px] mx-auto">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[clamp(28px,3.4vw,40px)] leading-[1.05] tracking-[-0.03em] font-bold mt-3.5 mb-9">
              Pricing questions, answered.
            </h2>
            <div className="flex flex-col gap-3">
              {PRICING_FAQS.map((f) => (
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
              <p className="text-[13px] text-[var(--color-text-2)] mb-4">
                Still have questions? We&apos;re happy to help.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button href="/contact/" variant="ghost">
                  Contact us
                </Button>
                <Link
                  href="/legal/sla/"
                  className="text-[13px] text-[var(--color-text-2)] hover:text-[var(--color-accent)] inline-flex items-center px-4 py-3"
                >
                  Read the SLA →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
