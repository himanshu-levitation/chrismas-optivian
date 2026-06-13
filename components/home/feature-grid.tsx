import Link from "next/link";
import { Section } from "@/components/ui/container";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { PRODUCTS } from "@/lib/site";

const ICONS: Record<string, React.ReactNode> = {
  "web-services": (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9h18M7 13h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "static-sites": (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 9h16M9 4v16" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  "background-workers": (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 3v3M12 18v3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M3 12h3M18 12h3M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
  "cron-jobs": (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  postgresql: (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <ellipse cx="12" cy="6" rx="8" ry="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  ),
  redis: (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <path
        d="M3 7l9-3 9 3-9 3-9-3zM3 12l9 3 9-3M3 17l9 3 9-3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "git-deploy": (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="18" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 8.5v7M8.2 17.2L15.5 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  cli: (
    <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 10l3 2-3 2M12 14h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function FeatureGrid() {
  const features = PRODUCTS.filter((p) => p.status === "available" && p.href).slice(0, 8);

  return (
    <Section>
      <Container>
        <SectionHeader
          eyebrow="What you can deploy"
          title="Every primitive your app needs."
          accentTitle="Available today."
          description="From the first commit to the first paying customer, run it on Optivian without leaving the platform."
          rightSlot={
            <Link
              href="/products/"
              className="text-[13px] font-medium text-[var(--color-lime)] inline-flex items-center gap-1.5 hover:text-[var(--color-lime-2)]"
            >
              Browse all products →
            </Link>
          }
        />

        <div className="grid grid-cols-4 gap-3.5 max-[1100px]:grid-cols-3 max-md:grid-cols-2">
          {features.map((p) => (
            <Link
              key={p.slug}
              href={p.href!}
              className="relative overflow-hidden rounded-[14px] p-[24px_22px_28px] transition-all duration-300 [transition-timing-function:var(--ease-out-soft)] min-h-[200px] block hover:-translate-y-[2px]"
              style={{
                background: "linear-gradient(180deg, rgba(15,17,12,.85), rgba(10,11,8,.85))",
                border: "1px solid rgba(255,255,255,.05)",
              }}
            >
              <span
                className="w-[38px] h-[38px] grid place-items-center rounded-[10px] mb-[18px] text-[var(--color-lime)]"
                style={{
                  background: "linear-gradient(160deg, rgba(168,199,60,.12), rgba(168,199,60,.02))",
                  border: "1px solid rgba(168,199,60,.18)",
                }}
              >
                {ICONS[p.slug] ?? null}
              </span>
              <h3 className="text-[15px] font-semibold tracking-[-0.01em] mb-2 text-[var(--color-text)]">
                {p.name}
              </h3>
              <p className="text-[12.5px] leading-[1.55] text-[var(--color-text-3)]">
                {p.oneLiner}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
