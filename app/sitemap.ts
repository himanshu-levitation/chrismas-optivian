import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority }) => ({ url: `${SITE.url}${path}`, changeFrequency: priority >= 0.8 ? "weekly" : "monthly", priority }));
}
