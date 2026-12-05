import { POSTS } from "@/lib/content";
import { rss } from "@/lib/rss";

export const dynamic = "force-static";

export function GET() {
  return rss({
    title: "Optivian blog",
    path: "/blog/",
    description: "Notes from the team building Optivian.",
    items: POSTS.map((p) => ({ title: p.title, path: `/blog/${p.slug}/`, date: p.date, description: p.description })),
  });
}
