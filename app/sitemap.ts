import type { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const priorityFor = (path: string): number => {
    if (path === "/") return 1.0;
    if (path === "/pricing/" || path === "/products/" || path === "/solutions/") return 0.9;
    if (path.startsWith("/products/") || path.startsWith("/solutions/") || path.startsWith("/compare/"))
      return 0.8;
    if (path === "/blog/") return 0.7;
    if (path.startsWith("/legal/") || path.startsWith("/trust/")) return 0.5;
    return 0.6;
  };
  const changeFor = (path: string): MetadataRoute.Sitemap[number]["changeFrequency"] => {
    if (path === "/" || path === "/pricing/") return "weekly";
    if (path === "/blog/") return "daily";
    if (path.startsWith("/legal/") || path.startsWith("/trust/")) return "monthly";
    return "monthly";
  };

  return ROUTES.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: changeFor(path),
    priority: priorityFor(path),
  }));
}
