import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { PRODUCTS } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Products",
  description:
    "Every primitive your app needs — web services, databases, workers, cron, and more. Available today on Optivian, with a clear roadmap of what's coming next.",
  path: "/products/",
});

const groupOrder = ["compute", "data", "dx", "networking", "security"] as const;
const groupTitles: Record<string, string> = {
  compute: "Compute",
  data: "Data & Storage",
  networking: "Networking",
  dx: "Developer Experience",
  security: "Security & Identity",
  ai: "AI",
  observability: "Observability",
};
const groupBlurbs: Record<string, string> = {
  compute: "Run your apps, workers, scheduled jobs, and dedicated servers.",
  data: "Managed databases, caches, and storage tuned for production.",
  networking: "TLS, edge routing, and private networking for production traffic.",
  dx: "The tools that make shipping on Optivian feel like one push.",
  security: "Identity, secrets, and audit trails that compliance teams trust.",
};

export default function ProductsHubPage() {
  const grouped = groupOrder
    .map((g) => ({ group: g, items: PRODUCTS.filter((p) => p.group === g) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <JsonLd
        id="products-hub-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mb-14">
            <Eyebrow>Products</Eyebrow>
            <h1 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Every primitive your app needs.
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
                }}
              >
                Honest about what ships when.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[640px]">
              Below is everything Optivian offers today, plus what we&apos;re actively
              building. Available products link to a real page with deploy guides; coming-soon
              products link to the waitlist.
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {grouped.map(({ group, items }) => (
              <div key={group}>
                <div className="flex items-baseline justify-between gap-4 mb-5 flex-wrap">
                  <div>
                    <h2 className="text-[20px] font-bold tracking-[-0.01em] text-[var(--color-text)]">
                      {groupTitles[group]}
                    </h2>
                    <p className="text-[13px] text-[var(--color-text-3)] mt-1">
                      {groupBlurbs[group]}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3.5 max-[1100px]:grid-cols-2 max-md:grid-cols-1">
                  {items.map((p) => {
                    if (p.status === "available" && p.href) {
                      return (
                        <Link
                          key={p.slug}
                          href={p.href}
                          className="block p-6 rounded-[14px] transition-all duration-300 hover:-translate-y-[2px]"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(15,17,12,.85), rgba(10,11,8,.85))",
                            border: "1px solid rgba(255,255,255,.05)",
                          }}
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <span
                              className="text-[10px] uppercase tracking-[0.18em] font-semibold px-2 py-0.5 rounded-[4px]"
                              style={{
                                background: "rgba(168,199,60,.15)",
                                color: "var(--color-lime)",
                              }}
                            >
                              Available
                            </span>
                          </div>
                          <h3 className="text-[16px] font-semibold mb-2 text-[var(--color-text)]">
                            {p.name}
                          </h3>
                          <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-3)] mb-3">
                            {p.oneLiner}
                          </p>
                          <span className="text-[12.5px] text-[var(--color-lime)] font-medium">
                            Read more →
                          </span>
                        </Link>
                      );
                    }
                    return (
                      <div
                        key={p.slug}
                        className="p-6 rounded-[14px] opacity-90"
                        style={{
                          background: "rgba(13,15,10,.6)",
                          border: "1px dashed rgba(255,255,255,.08)",
                        }}
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-[10px] uppercase tracking-[0.18em] font-semibold px-2 py-0.5 rounded-[4px] bg-white/[0.04] text-[var(--color-text-3)]">
                            Coming soon
                          </span>
                        </div>
                        <h3 className="text-[16px] font-semibold mb-2 text-[var(--color-text)]">
                          {p.name}
                        </h3>
                        <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-3)] mb-3">
                          {p.oneLiner}
                        </p>
                        <a
                          href="#coming-soon"
                          className="text-[12.5px] text-[var(--color-text-2)] hover:text-[var(--color-lime)] font-medium"
                        >
                          Join waitlist →
                        </a>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div
            id="coming-soon"
            className="mt-16 rounded-[20px] p-9 max-md:p-6 scroll-mt-24"
            style={{
              background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.95))",
              border: "1px solid rgba(255,255,255,.06)",
            }}
          >
            <div className="grid grid-cols-2 gap-10 items-start max-md:grid-cols-1">
              <div>
                <Eyebrow>Coming soon</Eyebrow>
                <h2 className="text-[28px] font-bold tracking-[-0.02em] mt-3.5 mb-3.5">
                  Tell us which one to ship next.
                </h2>
                <p className="text-[14px] leading-[1.65] text-[var(--color-text-3)] mb-5">
                  We prioritise based on what early customers actually need. Drop us a note
                  about your stack and the gap you&apos;re hitting, and we&apos;ll factor it
                  into the roadmap. We won&apos;t add you to a marketing list.
                </p>
                <Button href="/contact/?topic=roadmap">Email the roadmap team</Button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div
                  className="p-4 rounded-[10px]"
                  style={{
                    background: "rgba(8,10,6,.7)",
                    border: "1px solid rgba(255,255,255,.06)",
                  }}
                >
                  <h3 className="text-[13.5px] font-semibold mb-1 text-[var(--color-text)]">
                    Active development
                  </h3>
                  <p className="text-[12.5px] text-[var(--color-text-3)] leading-[1.55]">
                    SSO (SAML / OIDC), Object Storage, Edge Network, ClickHouse, Vector DB
                  </p>
                </div>
                <div
                  className="p-4 rounded-[10px]"
                  style={{
                    background: "rgba(8,10,6,.7)",
                    border: "1px solid rgba(255,255,255,.06)",
                  }}
                >
                  <h3 className="text-[13.5px] font-semibold mb-1 text-[var(--color-text)]">
                    Researching
                  </h3>
                  <p className="text-[12.5px] text-[var(--color-text-3)] leading-[1.55]">
                    Serverless &amp; Edge functions, Bare metal, GPU compute, Load balancers,
                    Authoritative DNS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
