import { HeroSpotlight } from "@/components/home/hero-spotlight";
import { StatsCards } from "@/components/home/stats-cards";
import { DxSection } from "@/components/home/dx-section";
import { ProductsGrid } from "@/components/home/products-grid";
import { IndiaFirst } from "@/components/home/india-first";
import { CtaBanner } from "@/components/home/cta-banner";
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
      <HeroSpotlight />
      <StatsCards />
      <DxSection />
      <ProductsGrid />
      <IndiaFirst />
      <CtaBanner />
    </>
  );
}
