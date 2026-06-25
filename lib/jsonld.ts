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

/**
 * Product-with-offers schema for the priced plans (Starter / Pro / Business).
 * Custom-priced plans (Business) have no numeric price and are omitted from
 * the offer list. The SEO audit flagged missing Offer markup on /pricing/.
 */
export function pricingOfferLd(input: {
  name: string;
  description: string;
  path: string;
  offers: ReadonlyArray<{ name: string; priceInr: number }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    url: `${SITE.url}${input.path}`,
    brand: { "@type": "Brand", name: SITE.name },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: Math.min(...input.offers.map((o) => o.priceInr)),
      highPrice: Math.max(...input.offers.map((o) => o.priceInr)),
      offerCount: input.offers.length,
      offers: input.offers.map((o) => ({
        "@type": "Offer",
        name: o.name,
        price: o.priceInr,
        priceCurrency: "INR",
        url: `${SITE.url}${input.path}`,
        availability: "https://schema.org/InStock",
      })),
    },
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
