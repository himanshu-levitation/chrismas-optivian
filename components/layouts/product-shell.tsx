import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd, productLd, faqLd } from "@/lib/jsonld";
import { PRODUCT_PRICING } from "@/lib/content/pricing";

export type ProductPageProps = {
  category: string;
  name: string;
  title: string;
  accentTitle?: string;
  lead: string;
  path: string;
  features: ReadonlyArray<{ title: string; body: string; icon?: React.ReactNode }>;
  whatYouGet: ReadonlyArray<string>;
  codeBlock?: { lang: string; code: string; title?: string };
  faqs?: ReadonlyArray<{ q: string; a: string }>;
  pricingNote?: string;
  /**
   * Product slug used to look up the compact pricing snippet from
   * lib/content/pricing.ts (PRODUCT_PRICING). When set, renders a data-driven
   * "Pricing" block linking to /pricing/. Numbers come from the pricing source
   * module only — no magic numbers here.
   */
  pricingSlug?: string;
  comingSoon?: boolean;
};

export function ProductPageShell(props: ProductPageProps) {
  const {
    category,
    name,
    title,
    accentTitle,
    lead,
    path,
    features,
    whatYouGet,
    codeBlock,
    faqs,
    pricingNote,
    pricingSlug,
    comingSoon = false,
  } = props;

  const pricingSnippet = pricingSlug ? PRODUCT_PRICING[pricingSlug] : undefined;

  const bcLd = breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products/" },
    { name, path },
  ]);
  const prdLd = productLd({ name: `Optivian ${name}`, description: lead, path });
  const faqSchema = faqs && faqs.length > 0 ? [faqLd(faqs)] : [];

  return (
    <>
      <JsonLd id={`prod-${name.replace(/\s+/g, "-").toLowerCase()}-jsonld`} data={[bcLd, prdLd, ...faqSchema]} />

      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-[var(--color-text-3)]">
            <Link href="/products/" className="hover:text-[var(--color-lime)]">
              Products
            </Link>
            <span className="mx-1.5 opacity-50">/</span>
            <span className="text-[var(--color-text-2)]">{name}</span>
          </nav>

          <div className="max-w-[820px]">
            <Eyebrow>
              {category}
              {comingSoon ? <span className="ml-2 text-[var(--color-text-3)] font-normal">· Coming soon</span> : null}
            </Eyebrow>
            <h1 className="text-[clamp(40px,5.5vw,72px)] leading-[1.02] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              {title}
              {accentTitle ? (
                <>
                  {" "}
                  <span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
                    }}
                  >
                    {accentTitle}
                  </span>
                </>
              ) : null}
            </h1>
            <p className="text-[var(--color-text-2)] text-[17px] leading-[1.55] max-w-[640px] mb-9">
              {lead}
            </p>
            <div className="flex gap-3 flex-wrap">
              {comingSoon ? (
                <>
                  <Button href="/products/#coming-soon">Join the waitlist →</Button>
                  <Button href="/products/" variant="ghost">
                    Available products
                  </Button>
                </>
              ) : (
                <>
                  <Button href="/signup/">Start deploying →</Button>
                  <Button href="/pricing/" variant="ghost">
                    See pricing
                  </Button>
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-0">
        <Container>
          <div className="grid grid-cols-3 gap-4 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
            {features.map((f) => (
              <div
                key={f.title}
                className="p-7 rounded-[14px]"
                style={{
                  background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                {f.icon ? (
                  <span
                    className="w-[38px] h-[38px] grid place-items-center rounded-[10px] mb-[18px] text-[var(--color-lime)]"
                    style={{
                      background: "linear-gradient(160deg, rgba(168,199,60,.12), rgba(168,199,60,.02))",
                      border: "1px solid rgba(168,199,60,.18)",
                    }}
                  >
                    {f.icon}
                  </span>
                ) : null}
                <h3 className="text-[16px] font-semibold tracking-[-0.01em] mb-2 text-[var(--color-text)]">
                  {f.title}
                </h3>
                <p className="text-[13px] leading-[1.6] text-[var(--color-text-3)]">{f.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {codeBlock ? (
        <Section className="!pt-0">
          <Container>
            <div className="max-w-[820px] mx-auto">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-5">
                {codeBlock.title ?? "Get started in seconds"}
              </h2>
              <div
                className="rounded-[14px] overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, rgba(13,15,10,.95), rgba(8,10,6,.95))",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <div
                  className="px-5 py-2.5 border-b border-white/[0.05] text-[11.5px] uppercase tracking-[0.18em] text-[var(--color-text-3)] font-semibold"
                  style={{ background: "rgba(8,10,6,.5)" }}
                >
                  {codeBlock.lang}
                </div>
                <pre
                  className="px-6 py-5 overflow-x-auto text-[13px] leading-[1.7]"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-text-2)" }}
                >
                  <code>{codeBlock.code}</code>
                </pre>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <Section className="!pt-0">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-6">What you get</h2>
            <ul className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
              {whatYouGet.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 p-4 rounded-[10px]"
                  style={{
                    background: "rgba(13,15,10,.7)",
                    border: "1px solid rgba(255,255,255,.06)",
                  }}
                >
                  <span
                    className="w-5 h-5 mt-px flex-none rounded-full grid place-items-center"
                    style={{ background: "rgba(168,199,60,.15)" }}
                  >
                    <svg viewBox="0 0 16 16" fill="none" width="11" height="11">
                      <path
                        d="M3.5 8.5l3 3 6-7"
                        stroke="#A8C73C"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[13.5px] text-[var(--color-text-2)] leading-[1.5]">
                    {line}
                  </span>
                </li>
              ))}
            </ul>
            {pricingNote ? (
              <p className="mt-7 text-[13px] text-[var(--color-text-3)]">{pricingNote}</p>
            ) : null}
          </div>
        </Container>
      </Section>

      {pricingSnippet ? (
        <Section className="!pt-0">
          <Container>
            <div className="max-w-[820px] mx-auto">
              <div
                className="rounded-[14px] p-7 flex flex-col gap-4 max-md:items-start"
                style={{
                  background: "linear-gradient(160deg, rgba(168,199,60,.08), rgba(168,199,60,.02))",
                  border: "1px solid rgba(168,199,60,.16)",
                }}
              >
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--color-text)]">
                    Pricing
                  </h2>
                  <Eyebrow>Usage credit included</Eyebrow>
                </div>
                <p className="text-[14px] leading-[1.6] text-[var(--color-text-2)] max-w-[640px]">
                  {pricingSnippet}
                </p>
                <Link
                  href="/pricing/"
                  className="text-[13px] font-semibold text-[var(--color-lime)] hover:text-[var(--color-lime-2)] inline-flex items-center gap-1.5"
                >
                  See full pricing →
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {faqs && faqs.length > 0 ? (
        <Section className="!pt-0">
          <Container>
            <div className="max-w-[820px] mx-auto">
              <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-6">Frequently asked</h2>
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
                    <p className="mt-3 text-[13px] leading-[1.6] text-[var(--color-text-2)]">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <Section className="!pt-0">
        <Container>
          <div
            className="relative overflow-hidden rounded-[20px] p-12 text-center"
            style={{
              background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.95))",
              border: "1px solid rgba(255,255,255,.06)",
            }}
          >
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(50% 80% at 50% 50%, rgba(168,199,60,.14), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <h2 className="text-[28px] font-bold tracking-[-0.02em] mb-3 relative z-[1]">
              {comingSoon ? `Be first when ${name} ships.` : `Ready to ship?`}
            </h2>
            <p className="text-[var(--color-text-2)] text-[14px] mb-6 max-w-[480px] mx-auto relative z-[1]">
              {comingSoon
                ? `Join the waitlist and we'll email you when ${name} is ready for early access.`
                : `Start with a 30-day free trial. Then Hobby ₹500/mo or Pro ₹2,000/mo, each with usage included.`}
            </p>
            <div className="flex gap-3 justify-center flex-wrap relative z-[1]">
              {comingSoon ? (
                <Button href="/products/#coming-soon">Join the waitlist →</Button>
              ) : (
                <>
                  <Button href="/signup/">Start free</Button>
                  <Button href="/contact/" variant="ghost">
                    Talk to us
                  </Button>
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
