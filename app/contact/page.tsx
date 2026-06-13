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
                  background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <h2 className="text-[18px] font-semibold text-[var(--color-text)] mb-2">
                  {c.title}
                </h2>
                <p className="text-[13.5px] text-[var(--color-text-3)] leading-[1.6] mb-5">
                  {c.body}
                </p>
                <div className="mt-auto flex gap-3 flex-wrap items-center">
                  <a
                    href={`mailto:${c.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[9px] font-semibold text-[13px] text-[#0a0d05]"
                    style={{
                      background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
                      boxShadow: "0 8px 20px -8px rgba(168,199,60,.5)",
                    }}
                  >
                    {c.cta}
                  </a>
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="text-[13px] text-[var(--color-text-2)] hover:text-[var(--color-lime)]"
                    >
                      {c.hrefLabel} →
                    </Link>
                  ) : null}
                </div>
                <div className="mt-4 text-[12px] text-[var(--color-text-3)] font-mono">
                  {c.email}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-[1080px] mx-auto">
            <div
              className="p-7 rounded-[14px]"
              style={{
                background: "rgba(13,15,10,.7)",
                border: "1px solid rgba(255,255,255,.06)",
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
              <p className="text-[12px] text-[var(--color-text-3)] mt-3">
                For courier and printed correspondence please email{" "}
                <a
                  href={`mailto:${SITE.contactEmail}`}
                  className="text-[var(--color-text-2)] hover:text-[var(--color-lime)] underline decoration-dotted"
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
