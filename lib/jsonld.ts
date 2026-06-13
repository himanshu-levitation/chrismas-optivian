import { SITE } from "./site";

/** Render a JSON-LD object as a script tag-safe string. */
export function jsonLdString(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    logo: `${SITE.url}/brand/optivian-mark.svg`,
    sameAs: [SITE.github, `https://twitter.com/${SITE.twitter.replace(/^@/, "")}`],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: SITE.salesEmail,
        contactType: "sales",
      },
      {
        "@type": "ContactPoint",
        email: SITE.supportEmail,
        contactType: "customer support",
      },
      {
        "@type": "ContactPoint",
        email: SITE.securityEmail,
        contactType: "security",
      },
    ],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
  };
}

export function breadcrumbLd(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function articleLd(input: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    url: `${SITE.url}${input.path}`,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@type": "Person", name: input.author },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/brand/optivian-mark.svg` },
    },
    image: input.image ? `${SITE.url}${input.image}` : `${SITE.url}${SITE.defaultOgImage}`,
  };
}

export function productLd(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    url: `${SITE.url}${input.path}`,
    brand: { "@type": "Brand", name: SITE.name },
  };
}

export function faqLd(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}
