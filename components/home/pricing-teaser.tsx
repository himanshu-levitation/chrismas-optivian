import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/content/pricing";

export function PricingTeaser() {
  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="Pricing"
          title="Pay only for what you use,"
          accentTitle="metered by the second."
          description="Start with a 30-day free trial — no credit card required. A small flat plan fee, then pay only for the usage your apps run, metered per-second. GST-inclusive invoices, UPI Autopay."
          rightSlot={
            <Button href="/pricing/" variant="ghost">
              See full pricing →
            </Button>
          }
        />

        <div className="grid grid-cols-4 gap-3.5 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
          {PLANS.map((plan) => {
            const isMailto = plan.ctaHref.startsWith("mailto:");
            return (
              <div
                key={plan.code}
                className="relative p-[24px_22px_22px] rounded-[14px] flex flex-col"
                style={
                  plan.featured
                    ? {
                        background:
                          "linear-gradient(180deg, rgba(20,24,12,.95), rgba(13,16,8,.95))",
                        border: "1px solid rgba(168,199,60,.35)",
                        boxShadow:
                          "0 0 0 1px rgba(168,199,60,.15), 0 30px 60px -30px rgba(168,199,60,.3)",
                      }
                    : {
                        background:
                          "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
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
                  {plan.tagline}
                </div>
                <div className="flex items-baseline gap-1 mb-1.5">
                  <span className="text-[28px] font-bold tracking-[-0.03em] text-[var(--color-text)]">
                    {plan.price}
                  </span>
                  {plan.per ? (
                    <span className="text-[12px] text-[var(--color-text-3)]">{plan.per}</span>
                  ) : null}
                </div>
                <div className="text-[11px] text-[var(--color-lime)] mb-[18px]">
                  {plan.priceInr === null
                    ? "Volume pricing + usage"
                    : "Flat fee — then pay for what you use"}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-[18px]">
                  {plan.caps.map((cap) => (
                    <span
                      key={cap}
                      className="text-[10.5px] font-medium px-1.5 py-0.5 rounded text-[var(--color-text-2)]"
                      style={{
                        background: "rgba(168,199,60,.08)",
                        border: "1px solid rgba(168,199,60,.14)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <ul className="list-none flex flex-col gap-2 mb-5 flex-1 relative z-[1]">
                  {plan.features.slice(0, 4).map((f) => (
                    <li
                      key={f}
                      className="flex gap-2 text-[12.5px] text-[var(--color-text-2)] items-start"
                    >
                      <span
                        className="w-3.5 h-3.5 mt-0.5 flex-none rounded-full grid place-items-center"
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
                  external={isMailto}
                  variant={plan.featured ? "primary" : "ghost"}
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
