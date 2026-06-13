import Script from "next/script";
import { jsonLdString } from "@/lib/jsonld";

/**
 * Single chokepoint for injecting JSON-LD into pages.
 *
 * Uses next/script with afterInteractive strategy. The payload is built
 * server-side from typed helpers in lib/jsonld.ts and pre-escaped by
 * jsonLdString. No user input flows through this path.
 */
export function JsonLd({ data, id }: { data: object | object[]; id: string }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((d, i) => (
        <Script
          key={`${id}-${i}`}
          id={`${id}-${i}`}
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {jsonLdString(d)}
        </Script>
      ))}
    </>
  );
}
