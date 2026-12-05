import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Per-page metadata: unique title + description, canonical URL, and matching social cards. */
export function meta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  /** Site-relative path with a trailing slash, e.g. "/pricing/". */
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: SITE.name, title, description, url, images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.title }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export const abs = (path: string) => `${SITE.url}${path}`;
