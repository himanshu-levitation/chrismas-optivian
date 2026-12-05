import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

const ROUTES = [
  "/", "/platform/", "/templates/", "/agents/", "/infrastructure/", "/changelog/", "/docs/",
  "/blog/", "/blog/weekly-performance-brief/", "/about/", "/security/",
  "/terms/", "/privacy/", "/acceptable-use/", "/sla/", "/dpa/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: "weekly" }));
}
