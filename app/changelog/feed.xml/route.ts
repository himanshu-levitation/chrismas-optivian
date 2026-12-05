import { CHANGELOG } from "@/lib/content";
import { rss } from "@/lib/rss";

export const dynamic = "force-static";

export function GET() {
  return rss({
    title: "Optivian changelog",
    path: "/changelog/",
    description: "What shipped on Optivian, with dates.",
    items: CHANGELOG.map((r) => ({ title: r.title, path: `/changelog/#${r.date}`, date: r.date, description: r.items.join(" ") })),
  });
}
