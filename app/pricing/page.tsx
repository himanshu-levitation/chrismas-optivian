import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { buildMetadata } from "@/lib/seo";
import { faqLd, breadcrumbLd } from "@/lib/jsonld";

export const metadata = buildMetadata({
  title: "Pricing",
  description:
    "Optivian pricing for hobby projects, growing teams, and enterprise. Pay in INR with GST or USD. UPI Autopay supported.",
  path: "/pricing/",
  keywords: ["Optivian pricing", "PaaS pricing India", "GST cloud pricing", "UPI Autopay PaaS"],
});

const plans = [
  {
    name: "Hobby",
    blurb: "Free forever for side projects and learning.",
    priceInr: "Free",
    priceUsd: "Free",
    per: "",
    features: [
      "1 web service or static site",
      "1 background worker",
      "1 cron job",
      "1 shared Postgres database",
      "1 shared Redis instance",
      "100 GB egress / month",
      "Optivian-domain URLs (project.optivian.app)",
      "Community support",
    ],
    notes: "Apps sleep after 15 minutes of inactivity.",
    ctaLabel: "Start free",
    ctaHref: "/signup/",
    featured: false,
  },
  {
    name: "Pro",
    blurb: "For teams shipping production apps.",
    priceInr: "₹1,499",
    priceUsd: "$19",
    per: "/ user / month",
    features: [
      "Unlimited web services, workers, cron jobs",
      "Dedicated managed Postgres",
      "Dedicated managed Redis",
      "Custom domains with auto-renewed TLS",
      "PR preview deploys",
      "Encrypted env vars (AES-256-GCM)",
      "Audit log on every mutation",
      "Daily encrypted backups (7-day retention)",
      "Email support, 24h response",
    ],
    notes:
      "Plus usage-based metering for build minutes, CPU, memory, disk and egress beyond plan limits.",
    ctaLabel: "Start a 14-day trial",
    ctaHref: "/signup/?plan=pro",
    featured: true,
  },
  {
    name: "Team",
    blurb: "For growing engineering teams that need more.",
    priceInr: "₹4,499",
    priceUsd: "$59",
    per: "/ user / month",
    features: [
      "Everything in Pro",
      "SSO (SAML / OIDC) when available",
      "Higher rate limits and concurrency",
      "30-day backup retention",
      "Priority support, business hours",
      "Org-level role permissions",
    ],
    notes: "Annual billing available. Talk to us for volume discounts.",
    ctaLabel: "Talk to sales",
    ctaHref: "/contact/?topic=team",
    featured: false,
  },
  {
    name: "Enterprise",
    blurb: "For regulated workloads, compliance, and scale.",
    priceInr: "Custom",
    priceUsd: "Custom",
    per: "",
    features: [
      "Dedicated infrastructure",
      "Custom SLA up to 99.95%",
      "Private networking & IP allowlists",
      "Dedicated success manager",
      "Custom retention and data-residency",
      "24/7 incident support with paging",
      "Procurement, MSA, custom DPA",
    ],
    notes: "Designed for fintech, healthtech, and regulated SaaS.",
    ctaLabel: "Contact sales",
    ctaHref: "/contact/?topic=enterprise",
    featured: false,
  },
];

const faqs = [
  {
    q: "Do prices include GST?",
    a: "Indian customers see INR prices that already include 18% GST as a separate line on the invoice. International customers are billed in USD and are not charged GST.",
  },
  {
    q: "Which payment methods are supported?",
    a: "In India: UPI (with Autopay for recurring), debit and credit cards (with e-mandate for recurring), and net banking. Internationally: cards via Razorpay International. Bank transfers are available on Team and Enterprise.",
  },
  {
    q: "Is there a free tier?",
    a: "Yes. The Hobby plan is free forever for one small app, one worker, one cron job, and a shared database, with apps that sleep after 15 minutes of inactivity. No credit card required.",
  },
  {
    q: "What counts as a user?",
    a: "Anyone in your organisation who has logged in to Optivian within the billing month. Bots, machine accounts, and API keys do not count as users.",
  },
  {
    q: "How does usage-based metering work on Pro?",
    a: "Pro includes generous defaults for CPU, memory, disk, build minutes and egress. If you exceed those, the overage is metered per-second and added to your monthly invoice. You can set hard caps to avoid surprises.",
  },
  {
    q: "Can I switch plans?",
    a: "Yes. Upgrade any time and prorated charges apply immediately. Downgrades take effect at the end of the current billing cycle.",
  },
  {
    q: "Do you offer startup credits?",
    a: "Yes. Reach out from the contact page if you're a pre-Series-A startup or a YC / Antler / Accel-Atoms portfolio company.",
  },
];

export default function PricingPage() {
  const breadcrumbs = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing/" },
  ]);

  return (
    <>
      <JsonLd id="pricing-jsonld" data={[breadcrumbs, faqLd(faqs)]} />

      <Section>
        <Container>
          <div className="max-w-[760px] mx-auto text-center mb-14">
            <Eyebrow>Pricing</Eyebrow>
            <h1 className="text-[clamp(40px,6vw,72px)] leading-[1] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Pay for what you use,
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
                }}
              >
                in your currency.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.55] max-w-[560px] mx-auto">
              Hobby is free forever. Pro starts at ₹1,499 per user per month with GST. Indian
              businesses pay in INR with UPI Autopay; international customers pay in USD.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-3.5 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="relative p-[28px_24px_24px] rounded-[14px] flex flex-col"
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
                    className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-[0.14em] px-3 py-1 rounded-md uppercase whitespace-nowrap"
                    style={{
                      background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
                      color: "#0a0d05",
                      boxShadow: "0 6px 18px -4px rgba(168,199,60,.5)",
                    }}
                  >
                    Most popular
                  </span>
                ) : null}
                <div className="text-[20px] font-bold tracking-[-0.01em]">{plan.name}</div>
                <div className="text-[12px] text-[var(--color-text-3)] mt-1.5 mb-5 leading-[1.4]">
                  {plan.blurb}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[32px] font-bold tracking-[-0.03em] text-[var(--color-text)]">
                    {plan.priceInr}
                  </span>
                  {plan.per ? (
                    <span className="text-[12px] text-[var(--color-text-3)]">{plan.per}</span>
                  ) : null}
                </div>
                {plan.priceUsd !== plan.priceInr ? (
                  <div className="text-[12px] text-[var(--color-text-3)] mt-1 mb-5">
                    or {plan.priceUsd}
                    {plan.per ? ` ${plan.per}` : ""} (international)
                  </div>
                ) : (
                  <div className="mb-5" />
                )}
                <ul className="list-none flex flex-col gap-2 mb-5 flex-1">
                  {plan.features.map((f) => (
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
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[11.5px] text-[var(--color-text-3)] leading-[1.5] mb-4 italic">
                  {plan.notes}
                </p>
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

          <div className="mt-14 grid grid-cols-3 gap-4 max-[1100px]:grid-cols-1">
            {[
              {
                title: "Indian businesses",
                body: "Prices in INR with 18% GST on a separate line. Sequential invoice numbering, HSN 998313. Ready for your accountant.",
              },
              {
                title: "Global customers",
                body: "Switch the toggle on signup to USD billing. No GST applied. Cards and bank transfer accepted.",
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
                  background: "rgba(13,15,10,.7)",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <h3 className="text-[14px] font-semibold mb-2 text-[var(--color-text)]">
                  {row.title}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[var(--color-text-3)]">{row.body}</p>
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
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-[12px] p-5"
                  style={{
                    background: "rgba(13,15,10,.7)",
                    border: "1px solid rgba(255,255,255,.06)",
                  }}
                >
                  <summary className="cursor-pointer text-[14px] font-semibold text-[var(--color-text)] flex justify-between items-center list-none [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-[var(--color-lime)] text-[18px] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[var(--color-text-2)]">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-[13px] text-[var(--color-text-3)] mb-4">
                Still have questions? We&apos;re happy to help.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button href="/contact/" variant="ghost">
                  Contact us
                </Button>
                <Link
                  href="/legal/sla/"
                  className="text-[13px] text-[var(--color-text-2)] hover:text-[var(--color-lime)] inline-flex items-center px-4 py-3"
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
