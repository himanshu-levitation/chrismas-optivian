import { Hero } from "@/components/home/hero";
import { FeatureGrid } from "@/components/home/feature-grid";
import { DxSection } from "@/components/home/dx-section";
import { IndiaFirst } from "@/components/home/india-first";
import { UseCases } from "@/components/home/use-cases";
import { PricingTeaser } from "@/components/home/pricing-teaser";
import { FinalCta } from "@/components/home/final-cta";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `${SITE.name} — Push code. Deploy globally.`,
  description: SITE.description,
  path: "/",
  keywords: [
    "deployment platform",
    "PaaS India",
    "Heroku alternative",
    "Vercel alternative",
    "Railway alternative",
    "managed Postgres India",
    "GST invoice cloud",
    "UPI Autopay PaaS",
    "git push deploy",
  ],
});

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <DxSection />
      <IndiaFirst />
      <UseCases />
      <PricingTeaser />
      <FinalCta />
    </>
  );
}
