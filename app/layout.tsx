import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { Sleigh } from "@/components/sleigh";
import { JsonLd } from "@/components/ui";
import { LEGAL, SITE } from "@/lib/site";
import "./globals.css";
import "./site.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/changelog/feed.xml", title: "Optivian changelog" }, { url: "/blog/feed.xml", title: "Optivian blog" }] },
  },
  openGraph: { type: "website", siteName: SITE.name, title: SITE.title, description: SITE.description, url: SITE.url, images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.title }] },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: ["/og.png"] },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#F1F1EF", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Sleigh />
        <Nav />
        {children}
        <Footer />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, legalName: LEGAL.name, address: { "@type": "PostalAddress", streetAddress: LEGAL.street, addressLocality: LEGAL.city, addressRegion: LEGAL.region, postalCode: LEGAL.postalCode, addressCountry: "IN" }, url: SITE.url, logo: `${SITE.url}/brand/app-icon-yellow-512.png`, email: SITE.contactEmail },
              { "@type": "WebSite", "@id": `${SITE.url}/#site`, name: SITE.name, url: SITE.url, description: SITE.description, publisher: { "@id": `${SITE.url}/#org` } },
            ],
          }}
        />
      </body>
    </html>
  );
}
