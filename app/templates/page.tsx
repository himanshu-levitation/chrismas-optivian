import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta, PageHero, SectionHead } from "@/components/page-parts";
import TemplateGrid from "@/components/template-grid";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Templates",
  description: "One-click templates with the database, env vars and health checks wired. Fork, push, done.",
};

export default function TemplatesPage() {
  return (
    <>
      <PageHero eyebrow="Templates" title={<>Start from a stack <b>that already works.</b></>} lede="One-click templates with the database, env vars and health checks wired. Fork, push, done.">
        <a href={SITE.signupUrl} className="btn btn-y">Deploy a template <kbd>⏎</kbd></a>
        <Link href="/docs/" className="btn btn-o">Bring your own app</Link>
      </PageHero>

      <section className="s first">
        <div className="wrap">
          <SectionHead n="01" label="Catalogue" title="Pick a starting point." lede="Every template is a real repository you own after the first click." />
          <div className="rv"><TemplateGrid /></div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="02" label="How it works" title="From template to live URL." />
          <div className="pipeline three rv">
            <div><b><span>01</span>Fork</b><p>We create the repository in your GitHub account, so the code is yours from the start.</p></div>
            <div><b><span>02</span>Provision</b><p>Databases, caches and environment variables in the template are created and wired together.</p></div>
            <div className="hl"><b><span>03</span>Ship</b><p>The first deploy runs immediately. Every push after that deploys like any other app.</p></div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="03" label="Your own" title="Not seeing your stack?" lede="Templates are shortcuts, not requirements. Anything with a Dockerfile, a container image or a compose file deploys the same way." aside={<Link href="/docs/">Deploy your own app →</Link>} />
        </div>
      </section>

      <FinalCta band="Fork, push, done" title="Your stack is probably one click away." />
    </>
  );
}
