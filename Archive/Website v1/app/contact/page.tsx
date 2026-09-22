import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Optivian — sales, support, security, partnerships, and press.",
  path: "/contact/",
});

const channels = [
  {
    title: "Talk to sales",
    body: "For Pro and Business plans, custom limits, contracts, and migration support.",
    email: SITE.salesEmail,
    cta: "Email sales",
  },
  {
    title: "Customer support",
    body: "For existing customers needing help with their account, deployments, or billing.",
    email: SITE.supportEmail,
    cta: "Email support",
  },
  {
    title: "Report a vulnerability",
    body: "Coordinated disclosure for security researchers. PGP key on the disclosure page.",
    email: SITE.securityEmail,
    cta: "Email security",
    href: "/trust/responsible-disclosure/",
    hrefLabel: "Read disclosure policy",
  },
  {
    title: "General enquiries",
    body: "Press, partnerships, content collaborations, anything else.",
    email: SITE.contactEmail,
    cta: "Email us",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        id="contact-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mx-auto text-center mb-14">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="text-[clamp(40px,6vw,72px)] leading-[1] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              We read every email.
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[560px] mx-auto">
              Pick the channel that matches what you need. We typically respond within one
              business day, faster on weekdays during India working hours.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-[1080px] mx-auto max-md:grid-cols-1">
            {channels.map((c) => (
              <div
                key={c.title}
                className="p-7 rounded-[14px] flex flex-col"
                style={{
                  background: "var(--color-panel)",
                  boxShadow: "0 24px 56px -16px rgba(23,23,27,0.14)",
                  border: "1px solid var(--color-line)",
                }}
              >
                <h2 className="text-[18px] font-semibold text-[var(--color-text)] mb-2">
                  {c.title}
                </h2>
                <p className="text-[13.5px] text-[var(--color-text-2)] leading-[1.6] mb-5">
                  {c.body}
                </p>
                <div className="mt-auto flex gap-3 flex-wrap items-center">
                  <a
                    href={`mailto:${c.email}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-[13px] bg-[var(--color-text)] text-[var(--color-bg)] transition-colors duration-[250ms] [transition-timing-function:var(--ease-out-soft)] hover:bg-[var(--color-accent)] [box-shadow:0_10px_24px_-12px_rgba(23,23,27,0.18)]"
                  >
                    {c.cta}
                  </a>
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="text-[13px] text-[var(--color-text-2)] hover:text-[var(--color-accent)]"
                    >
                      {c.hrefLabel} →
                    </Link>
                  ) : null}
                </div>
                <div className="mt-4 text-[12px] text-[var(--color-text-2)] font-mono">
                  {c.email}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-[1080px] mx-auto">
            <div
              className="p-7 rounded-[14px]"
              style={{
                background: "var(--color-panel)",
                boxShadow: "0 10px 28px -14px rgba(23,23,27,0.10)",
                border: "1px solid var(--color-line)",
              }}
            >
              <h2 className="text-[18px] font-semibold mb-3 text-[var(--color-text)]">
                Registered office
              </h2>
              <address className="not-italic text-[13.5px] text-[var(--color-text-2)] leading-[1.7]">
                Optivian Technologies Pvt. Ltd.
                <br />
                Bengaluru, Karnataka, India
              </address>
              <p className="text-[12px] text-[var(--color-text-2)] mt-3">
                For courier and printed correspondence please email{" "}
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="text-[var(--color-text-2)] hover:text-[var(--color-accent)] underline decoration-dotted"
                >
                  {SITE.contactEmail}
                </a>{" "}
                first to confirm the current shipping address.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button href="/about/" variant="ghost">
              Read about Optivian
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
