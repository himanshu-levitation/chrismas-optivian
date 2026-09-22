import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Optivian",
  description:
    "Optivian is a hosted deployment platform built in India for the world. Our mission, our team, and how we got here.",
  path: "/about/",
  keywords: ["about Optivian", "India PaaS", "deployment platform team"],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        id="about-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mx-auto">
            <Eyebrow>About Optivian</Eyebrow>
            <h1 className="text-[clamp(40px,6vw,72px)] leading-[1] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Built in India,
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#6644E8 0%, #4F2FD0 100%)",
                }}
              >
                for the world.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[18px] leading-[1.55] max-w-[640px]">
              Optivian is a hosted deployment platform that takes the friction out of running
              production software. We started it because every existing option asks Indian
              businesses to either accept dollar pricing, awkward billing, and cross-border tax
              headaches — or settle for tooling that&apos;s a generation behind.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="grid grid-cols-2 gap-10 max-w-[1080px] mx-auto max-md:grid-cols-1">
            <div>
              <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-4">Our mission</h2>
              <p className="text-[15px] leading-[1.7] text-[var(--color-text-2)] mb-4">
                Make production-grade infrastructure boring. The deploy should not be the hard
                part. The bill should not be the hard part. The compliance trail should not be
                the hard part.
              </p>
              <p className="text-[15px] leading-[1.7] text-[var(--color-text-2)]">
                Engineers should spend their time on the things only they can build, not on
                glue between five different vendors.
              </p>
            </div>
            <div>
              <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-4">Our principles</h2>
              <ul className="flex flex-col gap-3 text-[15px] leading-[1.7] text-[var(--color-text-2)]">
                <li className="flex gap-3">
                  <span className="text-[var(--color-accent)] mt-1">→</span>
                  <span>
                    <strong className="text-[var(--color-text)]">Honest defaults.</strong> No
                    surprise charges, no aspirational marketing, no buzzwords for things that
                    don&apos;t exist yet.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[var(--color-accent)] mt-1">→</span>
                  <span>
                    <strong className="text-[var(--color-text)]">Adapter-first.</strong> Every
                    external dependency lives behind an interface so we can swap it without
                    breaking your apps.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[var(--color-accent)] mt-1">→</span>
                  <span>
                    <strong className="text-[var(--color-text)]">Audit everything.</strong> Every
                    mutation lands in an append-only log. You can prove what changed, when, and
                    by whom.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[var(--color-accent)] mt-1">→</span>
                  <span>
                    <strong className="text-[var(--color-text)]">Defence in depth.</strong>{" "}
                    mTLS internally, encrypted-at-rest customer secrets, master keys never on
                    the build host.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[1080px] mx-auto">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-8">Where we are today</h2>
            <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
              {[
                {
                  k: "Stage",
                  v: "Pre-launch (early access)",
                  d: "Onboarding friendly customers ahead of public launch.",
                },
                {
                  k: "Headquarters",
                  v: "Bengaluru, India",
                  d: "Optivian Technologies Pvt. Ltd., registered in India.",
                },
                {
                  k: "Infrastructure",
                  v: "Bare-metal, multi-region",
                  d: "Owned and rented bare-metal across multiple regions, expanding through 2026.",
                },
              ].map((row) => (
                <div
                  key={row.k}
                  className="p-5 rounded-[12px]"
                  style={{
                    background: "var(--color-panel)",
                    boxShadow: "0 10px 28px -14px rgba(23,23,27,0.10)",
                    border: "1px solid var(--color-line)",
                  }}
                >
                  <div className="text-[10.5px] uppercase tracking-[0.2em] text-[var(--color-text-2)] mb-2">
                    {row.k}
                  </div>
                  <div className="text-[16px] font-semibold text-[var(--color-text)] mb-1.5">
                    {row.v}
                  </div>
                  <div className="text-[12.5px] text-[var(--color-text-2)] leading-[1.55]">
                    {row.d}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[1080px] mx-auto">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-3">Working with us</h2>
            <p className="text-[15px] leading-[1.7] text-[var(--color-text-2)] mb-6 max-w-[640px]">
              We&apos;re a small team and we like it that way. If you&apos;re building something
              hard, we&apos;d love to hear from you — whether you&apos;re a customer, a partner,
              or someone who wants to join.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button href="/contact/">Get in touch</Button>
              <Button href="/trust/" variant="ghost">
                Read the trust center
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
