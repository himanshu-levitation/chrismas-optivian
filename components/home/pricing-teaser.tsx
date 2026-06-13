import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Hobby",
    blurb: "For side projects and learning",
    priceInr: "Free",
    priceUsd: "Free",
    perInr: "",
    perUsd: "",
    features: [
      "1 web service",
      "1 managed database (shared)",
      "100 GB egress / month",
      "Community support",
    ],
    ctaLabel: "Start free",
    ctaHref: "/signup/",
    featured: false,
  },
  {
    name: "Pro",
    blurb: "For teams shipping production apps",
    priceInr: "₹1,499",
    priceUsd: "$19",
    perInr: "/ user / month",
    perUsd: "/ user / month",
    features: [
      "Unlimited web services & workers",
      "Managed Postgres & Redis",
      "Daily encrypted backups",
      "PR previews + custom domains",
      "Audit log",
    ],
    ctaLabel: "Start a 14-day trial",
    ctaHref: "/signup/?plan=pro",
    featured: true,
  },
  {
    name: "Team",
    blurb: "For growing engineering teams",
    priceInr: "₹4,499",
    priceUsd: "$59",
    perInr: "/ user / month",
    perUsd: "/ user / month",
    features: [
      "Everything in Pro",
      "SSO (when available)",
      "Higher rate limits",
      "Priority support, business hours",
    ],
    ctaLabel: "Talk to sales",
    ctaHref: "/contact/?topic=team",
    featured: false,
  },
  {
    name: "Enterprise",
    blurb: "For regulated workloads & scale",
    priceInr: "Custom",
    priceUsd: "Custom",
    perInr: "",
    perUsd: "",
    features: [
      "Dedicated infrastructure",
      "Custom SLA up to 99.95%",
      "Private networking",
      "24/7 incident support",
    ],
    ctaLabel: "Contact sales",
    ctaHref: "/contact/?topic=enterprise",
    featured: false,
  },
];

export function PricingTeaser() {
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="Pricing"
          title="Pricing that grows with you,"
          accentTitle="not against you."
          description="Free for personal projects. INR or USD. GST-inclusive invoices for Indian businesses."
          rightSlot={
            <Button href="/pricing/" variant="ghost">
              See full pricing →
            </Button>
          }
        />

        <div className="grid grid-cols-4 gap-3.5 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative p-[24px_22px_22px] rounded-[14px] flex flex-col"
              style={
                plan.featured
                  ? {
                      background: "linear-gradient(180deg, rgba(20,24,12,.95), rgba(13,16,8,.95))",
                      border: "1px solid rgba(168,199,60,.35)",
                      boxShadow:
                        "0 0 0 1px rgba(168,199,60,.15), 0 30px 60px -30px rgba(168,199,60,.3)",
                    }
                  : {
                      background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
                      border: "1px solid rgba(255,255,255,.06)",
                    }
              }
            >
              {plan.featured ? (
                <span
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-[0.14em] px-3 py-1 rounded-md uppercase"
                  style={{
                    background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
                    color: "#0a0d05",
                    boxShadow: "0 6px 18px -4px rgba(168,199,60,.5)",
                  }}
                >
                  Most popular
                </span>
              ) : null}
              <div className="text-[18px] font-bold tracking-[-0.01em]">{plan.name}</div>
              <div className="text-[11.5px] text-[var(--color-text-3)] mt-1 mb-[18px]">
                {plan.blurb}
              </div>
              <div className="flex items-baseline gap-1 mb-[18px]">
                <span className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-text)]">
                  {plan.priceInr}
                </span>
                {plan.perInr ? (
                  <span className="text-[12px] text-[var(--color-text-3)]">{plan.perInr}</span>
                ) : null}
              </div>
              <div className="text-[11px] text-[var(--color-text-3)] -mt-3 mb-[18px]">
                {plan.priceUsd === plan.priceInr
                  ? null
                  : `or ${plan.priceUsd}${plan.perUsd ? ` ${plan.perUsd}` : ""} (international)`}
              </div>
              <ul className="list-none flex flex-col gap-2 mb-5 flex-1 relative z-[1]">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-2 text-[12.5px] text-[var(--color-text-2)] items-center"
                  >
                    <span
                      className="w-3.5 h-3.5 flex-none rounded-full grid place-items-center"
                      style={{ background: "rgba(168,199,60,.15)" }}
                    >
                      <svg viewBox="0 0 16 16" fill="none" width="9" height="9">
                        <path
                          d="M3.5 8.5l3 3 6-7"
                          stroke="#A8C73C"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                href={plan.ctaHref}
                variant={plan.featured ? "primary" : "ghost"}
                className="w-full justify-center"
              >
                {plan.ctaLabel}
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
