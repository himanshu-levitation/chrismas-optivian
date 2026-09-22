import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Sign up",
  description:
    "Create your Optivian account. Start with a 30-day free trial — no credit card required.",
  path: "/signup/",
});

export default function SignupPage() {
  return (
    <Section>
      <Container>
        <div className="max-w-[560px] mx-auto text-center py-16">
          <Eyebrow>Get started</Eyebrow>
          <h1 className="text-[clamp(36px,5vw,56px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
            Create your account.
          </h1>
          <p className="text-[var(--color-text-2)] text-[15px] leading-[1.55] mb-9">
            Sign up runs in our application — separated from this marketing site so your data
            stays in the secure perimeter from the first click.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button href={`${SITE.app}/signup`} external>
              Continue to signup →
            </Button>
            <Button href="/pricing/" variant="ghost">
              See pricing first
            </Button>
          </div>

          <div className="mt-9 text-[13px] text-[var(--color-text-2)]">
            Already have an account?{" "}
            <a
              href={`${SITE.app}/login`}
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
            >
              Log in
            </a>
            .
          </div>

          <div className="mt-14 grid grid-cols-3 gap-3 text-left max-md:grid-cols-1">
            {[
              { t: "30-day free trial", b: "Full platform for 30 days. No credit card required." },
              { t: "GitHub OAuth", b: "Sign up via GitHub or Google in seconds." },
              { t: "GST invoices", b: "Indian customers get GST-compliant invoices automatically." },
            ].map((it) => (
              <div
                key={it.t}
                className="p-4 rounded-[12px] text-[12.5px]"
                style={{
                  background: "var(--color-panel)",
                  boxShadow: "0 10px 28px -14px rgba(23,23,27,0.10)",
                  border: "1px solid var(--color-line)",
                }}
              >
                <div className="font-semibold text-[var(--color-text)] mb-1">{it.t}</div>
                <div className="text-[var(--color-text-2)] leading-[1.5]">{it.b}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
