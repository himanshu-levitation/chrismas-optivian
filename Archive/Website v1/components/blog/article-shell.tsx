import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/jsonld";
import { breadcrumbLd, articleLd } from "@/lib/jsonld";
import type { BlogPost } from "@/lib/blog";

export function ArticleShell({
  post,
  children,
}: {
  post: BlogPost;
  children: React.ReactNode;
}) {
  const path = `/blog/${post.slug}/`;
  return (
    <>
      <JsonLd
        id={`article-${post.slug}-jsonld`}
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: post.title, path },
          ]),
          articleLd({
            headline: post.title,
            description: post.excerpt,
            path,
            datePublished: post.publishedAt,
            author: post.author,
          }),
        ]}
      />

      <Section>
        <Container>
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-[var(--color-text-3)]">
            <Link href="/blog/" className="hover:text-[var(--color-accent)]">
              Blog
            </Link>
            <span className="mx-1.5 opacity-50">/</span>
            <span className="text-[var(--color-text-2)]">{post.category}</span>
          </nav>

          <article className="max-w-[760px]">
            <Eyebrow>{post.category}</Eyebrow>
            <h1 className="text-[clamp(32px,4.5vw,52px)] leading-[1.1] font-extrabold tracking-[-0.03em] text-[var(--color-text)] mt-4 mb-5">
              {post.title}
            </h1>
            <div className="flex items-center gap-3 text-[12.5px] text-[var(--color-text-3)] mb-9">
              <span>{post.author}</span>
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

            <div className="prose-article flex flex-col gap-5 text-[15px] leading-[1.75] text-[var(--color-text-2)] [&_a]:text-[var(--color-accent)] [&_a:hover]:text-[var(--color-accent-deep)] [&_strong]:text-[var(--color-text)]">
              {children}
            </div>

            <div className="mt-14 pt-10 border-t border-[var(--color-line)]">
              <p className="text-[14px] text-[var(--color-text-2)] mb-5">
                Liked this post? We write about deployment, infrastructure, and the messy
                business of running production software.
              </p>
              <div className="flex gap-3 flex-wrap">
                <Button href="/blog/">More posts</Button>
                <Button href="/signup/" variant="ghost">
                  Try Optivian free
                </Button>
              </div>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}

/** Heading + paragraph helpers — keep the article body composable. */
export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-[26px] font-bold tracking-[-0.02em] text-[var(--color-text)] mt-6 mb-2 scroll-mt-24"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[var(--color-text)] mt-4 mb-1">
      {children}
    </h3>
  );
}

export function CodeBlock({ lang, children }: { lang: string; children: string }) {
  return (
    <div
      className="rounded-[12px] overflow-hidden my-2"
      style={{
        background: "var(--color-term)",
        border: "1px solid var(--color-term-line)",
      }}
    >
      <div
        className="px-4 py-2 text-[10.5px] uppercase tracking-[0.18em] font-semibold"
        style={{
          background: "var(--color-carbon)",
          borderBottom: "1px solid var(--color-term-line)",
          color: "var(--color-term-dim)",
        }}
      >
        {lang}
      </div>
      <pre
        className="px-5 py-4 overflow-x-auto text-[13px] leading-[1.7]"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-term-text)" }}
      >
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote
      className="my-2 pl-5 italic text-[var(--color-text)]"
      style={{ borderLeft: "3px solid var(--color-accent)" }}
    >
      {children}
    </blockquote>
  );
}
