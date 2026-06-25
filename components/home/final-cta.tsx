import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <Section className="!pt-0">
      <Container>
        <div
          className="relative overflow-hidden rounded-[20px] p-20 px-10 text-center max-md:p-[54px_22px_60px]"
          style={{
            background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.95))",
            border: "1px solid rgba(255,255,255,.06)",
          }}
        >
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(60% 90% at 50% 50%, rgba(168,199,60,.18), transparent 70%), radial-gradient(30% 60% at 80% 40%, rgba(215,255,100,.10), transparent 70%), radial-gradient(30% 60% at 20% 60%, rgba(122,143,44,.12), transparent 70%)",
              filter: "blur(2px)",
              animation: "atmosDrift 18s ease-in-out infinite alternate",
            }}
            aria-hidden="true"
          />
          <div className="relative z-[1]">
            <Eyebrow>Ready when you are</Eyebrow>
            <h2 className="text-[clamp(40px,6vw,72px)] font-extrabold tracking-[-0.04em] leading-[1] mt-4 mb-4">
              Ship your next deploy on Optivian.
            </h2>
            <p className="text-[var(--color-text-2)] text-[15px] max-w-[520px] mx-auto mb-8">
              Start with a 30-day free trial — no credit card required. Then from ₹500/mo, pay only for what you use. Connect a GitHub repo and
              your first deploy goes live in minutes.
            </p>
            <div className="flex gap-3 flex-wrap justify-center">
              <Button href="/signup/">Start deploying →</Button>
              <Button href="/pricing/" variant="ghost">
                See pricing
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
