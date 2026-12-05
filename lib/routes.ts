import { COMPETITORS } from "@/lib/compare";
import { POSTS } from "@/lib/content";
import { GUIDES } from "@/lib/guides";
import { SERVICES } from "@/lib/services";

/** Every indexable page. Built from the same data the pages are, so the two cannot drift. */
export const ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/platform/", priority: 0.9 },
  ...SERVICES.map((s) => ({ path: `/platform/${s.slug}/`, priority: 0.8 })),
  { path: "/pricing/", priority: 0.9 },
  { path: "/deploy/", priority: 0.8 },
  ...GUIDES.map((g) => ({ path: `/deploy/${g.slug}/`, priority: 0.7 })),
  { path: "/compare/", priority: 0.7 },
  ...COMPETITORS.map((c) => ({ path: `/compare/${c.slug}/`, priority: 0.7 })),
  { path: "/templates/", priority: 0.6 },
  { path: "/docs/", priority: 0.8 },
  { path: "/security/", priority: 0.6 },
  { path: "/changelog/", priority: 0.6 },
  { path: "/blog/", priority: 0.6 },
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}/`, priority: 0.5 })),
  { path: "/about/", priority: 0.5 },
  { path: "/contact/", priority: 0.5 },
  ...["/terms/", "/privacy/", "/cancellation-and-refund/", "/shipping-and-exchange/", "/acceptable-use/", "/dpa/", "/sla/"].map((path) => ({ path, priority: 0.2 })),
];
