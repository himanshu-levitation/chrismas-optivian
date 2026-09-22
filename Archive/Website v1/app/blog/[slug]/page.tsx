import { notFound } from "next/navigation";
import { POSTS, getPost } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { PostWhyWeBuiltOptivian } from "@/components/blog/posts/why-we-built-optivian";
import { PostMigrateDjangoFromHeroku } from "@/components/blog/posts/migrate-django-from-heroku";
import { PostArchitectureOfFiveNines } from "@/components/blog/posts/architecture-of-five-nines";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}/`,
    type: "article",
    publishedTime: post.publishedAt,
    authors: [post.author],
  });
}

const POST_COMPONENTS: Record<string, React.ComponentType> = {
  "why-we-built-optivian": PostWhyWeBuiltOptivian,
  "migrate-django-from-heroku": PostMigrateDjangoFromHeroku,
  "architecture-of-five-nines": PostArchitectureOfFiveNines,
};

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const Component = POST_COMPONENTS[slug];
  if (!Component) notFound();
  return <Component />;
}
