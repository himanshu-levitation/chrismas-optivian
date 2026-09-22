import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Log in",
  description: "Log in to your Optivian account.",
  path: "/login/",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <Section>
      <Container>
        <div className="max-w-[480px] mx-auto text-center py-16">
          <Eyebrow>Welcome back</Eyebrow>
          <h1 className="text-[clamp(32px,4.5vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em] mt-4 mb-5">
            Log in to your account.
          </h1>
          <p className="text-[var(--color-text-2)] text-[15px] leading-[1.55] mb-9">
            For your security, sign-in happens in our application — never on the marketing site.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button href={`${SITE.app}/login`} external>
              Continue to login →
            </Button>
          </div>
          <div className="mt-9 text-[13px] text-[var(--color-text-2)]">
            New to Optivian?{" "}
            <a
              href="/signup/"
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
            >
              Create an account
            </a>
            .
          </div>
        </div>
      </Container>
    </Section>
  );
}
