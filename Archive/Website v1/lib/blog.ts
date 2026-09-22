export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  category: "Engineering" | "Product" | "Story";
};

export const POSTS: ReadonlyArray<BlogPost> = [
  {
    slug: "why-we-built-optivian",
    title: "Why we built Optivian (and what hosting in India costs in 2026)",
    excerpt:
      "Cloud hosting in India is unfair to Indian businesses — by tax accident, by currency design, and by the slow drift of cloud pricing. So we built the platform we wanted.",
    author: "Optivian team",
    publishedAt: "2026-04-22",
    readingMinutes: 7,
    category: "Story",
  },
  {
    slug: "migrate-django-from-heroku",
    title: "Migrating a Django app from Heroku to Optivian in 14 minutes",
    excerpt:
      "A play-by-play of moving a real Django + Postgres + Celery app from Heroku to Optivian, with zero downtime, while paying the bill in INR.",
    author: "Optivian team",
    publishedAt: "2026-04-30",
    readingMinutes: 9,
    category: "Engineering",
  },
  {
    slug: "architecture-of-five-nines",
    title: "The architecture of a 99.999% deployment platform",
    excerpt:
      "How Optivian is wired internally — the deploy engine boundary, the master-key isolation, mTLS service mesh, audit log invariant — and why those choices were the design.",
    author: "Optivian team",
    publishedAt: "2026-05-06",
    readingMinutes: 12,
    category: "Engineering",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
