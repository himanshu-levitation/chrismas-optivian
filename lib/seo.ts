import type { Metadata } from "next";
import { SITE } from "./site";

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: ReadonlyArray<string>;
  keywords?: ReadonlyArray<string>;
};

/**
 * Builds page-level Next.js metadata with consistent OG, Twitter,
 * canonical, and robot directives. Pass `path` as the route path
 * (e.g. "/pricing/") and we'll join it with SITE.url.
 */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const {
    title,
    description,
    path,
    ogImage,
    noIndex = false,
    type = "website",
    publishedTime,
    modifiedTime,
    authors,
    keywords,
  } = input;

  const fullTitle = title === SITE.name ? title : `${title} | ${SITE.name}`;
  const url = `${SITE.url}${path}`;
  // When ogImage isn't provided, Next.js auto-uses the route-level
  // opengraph-image.tsx (root: app/opengraph-image.tsx).
  const ogImageUrl = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${SITE.url}${ogImage}`
    : undefined;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    keywords: keywords ? Array.from(keywords) : undefined,
    authors: authors?.map((name) => ({ name })),
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
      ...(ogImageUrl
        ? { images: [{ url: ogImageUrl, width: 1200, height: 630, alt: fullTitle }] }
        : {}),
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
      site: SITE.twitter,
      creator: SITE.twitter,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
