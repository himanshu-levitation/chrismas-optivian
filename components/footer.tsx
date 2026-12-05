import Image from "next/image";
import Link from "next/link";
import { FieldBanner, FieldHud, FieldLeader } from "@/components/field-hud";
import { FootField } from "@/components/foot-field";
import { A, Btn, Cta } from "@/components/ui";
import { COMPETITORS } from "@/lib/compare";
import { GUIDES } from "@/lib/guides";
import { SERVICES } from "@/lib/services";
import { LEGAL, SITE } from "@/lib/site";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Platform",
    links: [{ href: "/platform/", label: "Overview" }, ...SERVICES.map((s) => ({ href: `/platform/${s.slug}/`, label: s.name })), { href: "/pricing/", label: "Pricing" }],
  },
  { title: "Deploy guides", links: [...GUIDES.map((g) => ({ href: `/deploy/${g.slug}/`, label: g.name })), { href: "/templates/", label: "Starter stacks" }] },
  { title: "Compare", links: [{ href: "/compare/", label: "All comparisons" }, ...COMPETITORS.map((c) => ({ href: `/compare/${c.slug}/`, label: `Optivian and ${c.name}` }))] },
  {
    title: "Resources",
    links: [
      { href: "/docs/", label: "Docs" },
      { href: "/changelog/", label: "Changelog" },
      { href: "/blog/", label: "Blog" },
      { href: "/security/", label: "Security" },
      { href: SITE.statusUrl, label: "Status" },
    ],
  },
  { title: "Company", links: [{ href: "/about/", label: "About" }, { href: "/contact/", label: "Contact Us" }, { href: SITE.loginUrl, label: "Sign in" }] },
  {
    title: "Legal",
    links: [
      { href: "/terms/", label: "Terms and Conditions" },
      { href: "/privacy/", label: "Privacy Policy" },
      { href: "/cancellation-and-refund/", label: "Cancellation and Refund" },
      { href: "/shipping-and-exchange/", label: "Shipping and Exchange" },
      { href: "/acceptable-use/", label: "Acceptable use" },
      { href: "/dpa/", label: "DPA" },
      { href: "/sla/", label: "SLA" },
    ],
  },
];

/** The closing call to action and the footer share the last dark chapter of every page. */
export function Footer() {
  return (
    <footer className="chapter dark close">
      <div className="wrap">
        <div className="close-row">
          <div>
            <p className="h" style={{ fontSize: "clamp(44px,7.4vw,112px)", lineHeight: 0.98 }}>
              <span className="q" style={{ display: "block" }}>Ship faster.</span>
              <span style={{ display: "block" }}>On one secure cloud.</span>
            </p>
          </div>
          <Cta variant="light" />
        </div>
        <div className="foot">
          <div className="foot-brand">
            <Image
              className="foot-upper-snow"
              src="/uppersnow.svg"
              alt=""
              width={2172}
              height={724}
              aria-hidden="true"
              unoptimized
            />
            <Image
              className="foot-snow"
              src="/Pixel Snowman and Candy Canes.svg"
              alt=""
              width={1402}
              height={1122}
              aria-hidden="true"
              unoptimized
            />
            <Link className="logo" href="/" aria-label="Optivian home">
              <Image src="/brand/optivian-lockup-dark.svg" alt="" width={164} height={28} unoptimized />
            </Link>
            <p>{SITE.description}</p>
            <div className="foot-actions">
              <Btn href="/changelog/" variant="ghost" small>
                Read the changelog
              </Btn>
              <Btn href="/changelog/feed.xml" variant="ghost" small>
                Changelog RSS
              </Btn>
            </div>
          </div>
          <nav className="foot-cols foot-cols-6" aria-label="Footer">
            {COLS.map((col) => (
              <div key={col.title}>
                <h2>{col.title}</h2>
                {col.links.map((l) => (
                  <A key={l.href} href={l.href}>
                    {l.label}
                  </A>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} {LEGAL.name}. Optivian is its brand name.</span>
          <FieldHud />
          <FieldLeader />
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
        </div>
      </div>
      <div className="foot-art" aria-hidden="true">
        <FootField />
        <FieldBanner />
        <Image
          className="foot-neon"
          src="/neonbg.svg"
          alt=""
          width={1080}
          height={1350}
          aria-hidden="true"
          unoptimized
        />
        <div className="foot-word">
          <Image src="/brand/optivian-wordmark-footer.svg" alt="" width={4203} height={1010} unoptimized />
        </div>
      </div>
    </footer>
  );
}
