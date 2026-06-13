import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { POSTS } from "@/lib/blog";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "Engineering, product, and story posts from the Optivian team. Migration playbooks, architecture deep-dives, and the occasional founder narrative.",
  path: "/blog/",
});

export default function BlogIndex() {
  const sortedPosts = [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return (
    <>
      <JsonLd
        id="blog-index-jsonld"
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog/" },
        ])}
      />

      <Section>
        <Container>
          <div className="max-w-[820px] mb-14">
            <Eyebrow>Blog</Eyebrow>
            <h1 className="text-[clamp(40px,5vw,64px)] leading-[1.05] font-extrabold tracking-[-0.04em] mt-4 mb-5">
              Notes from
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg,#D7FF64 0%, #A8C73C 60%, #7A8F2C 100%)",
                }}
              >
                building Optivian.
              </span>
            </h1>
            <p className="text-[var(--color-text-2)] text-[16px] leading-[1.6] max-w-[640px]">
              Engineering deep-dives, product writing, and the occasional founder narrative. Subscribe
              via{" "}
              <a
                href="/blog/rss.xml"
                className="text-[var(--color-lime)] hover:text-[var(--color-lime-2)]"
              >
                RSS
              </a>
              .
            </p>
          </div>

          <div className="flex flex-col gap-4 max-w-[1080px]">
            {sortedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="block p-7 rounded-[14px] hover:-translate-y-[2px] transition-transform duration-300"
                style={{
                  background: "linear-gradient(180deg, rgba(13,15,10,.9), rgba(8,10,6,.9))",
                  border: "1px solid rgba(255,255,255,.06)",
                }}
              >
                <div className="flex items-center gap-3 text-[11.5px] text-[var(--color-text-3)] mb-3">
                  <span className="text-[10.5px] uppercase tracking-[0.18em] font-semibold text-[var(--color-lime)]">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedAt}>
                    {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
                <h2 className="text-[24px] font-bold tracking-[-0.02em] mb-3 text-[var(--color-text)]">
                  {post.title}
                </h2>
                <p className="text-[14px] leading-[1.65] text-[var(--color-text-2)] mb-4 max-w-[760px]">
                  {post.excerpt}
                </p>
                <span className="text-[13px] text-[var(--color-lime)] font-medium">
                  Read post →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
