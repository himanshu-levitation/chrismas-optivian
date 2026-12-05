import Link from "next/link";
import { Btn } from "@/components/ui";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

const LINKS = [
  ["/platform/", "Platform"],
  ["/pricing/", "Pricing"],
  ["/deploy/", "Deploy guides"],
  ["/docs/", "Docs"],
  ["/changelog/", "Changelog"],
  ["/contact/", "Contact"],
] as const;

export default function NotFound() {
  return (
    <main id="main">
      <section className="chapter chapter-mist page-hero page-hero-plain">
        <div className="wrap">
          <h1 className="h">
            <span className="q">That page</span>
            <span>is not here.</span>
          </h1>
          <p className="sub">The address may have changed. These are the places people usually want.</p>
          <div className="hero-ctas">
            <Btn href="/">Go to the home page</Btn>
          </div>
          <div className="hero-meta">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
