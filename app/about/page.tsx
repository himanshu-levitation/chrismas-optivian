import type { Metadata } from "next";
import Link from "next/link";
import { NeedsFact } from "@/components/confirm";
import { FinalCta, PageHero, SectionHead } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Why Optivian exists: a cloud on our own bare metal, operated by agents.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={<>A cloud that <b>runs itself.</b></>} lede="We run the hardware, the network and the platform, and we put an agent on call for every app that runs on it.">
        <a href={SITE.signupUrl} className="btn btn-y">Start deploying <kbd>⏎</kbd></a>
        <Link href="/infrastructure/" className="btn btn-o">Our infrastructure</Link>
      </PageHero>

      <section className="s first">
        <div className="wrap">
          <SectionHead n="01" label="Why" title="Deploying got easy. Running didn't." />
          <div className="rows rv">
            <div className="row">
              <div className="txt">
                <p>
                  A git push can put an app on the internet in minutes. Keeping it healthy is still a person
                  watching dashboards at 3 a.m., reading logs, deciding whether to roll back.
                </p>
                <p>
                  We built Optivian so that work happens where the app runs. The platform deploys it. An agent
                  watches it, explains what changed, and fixes what your policy allows.
                </p>
              </div>
              <div className="viz yel"><div className="v-rings"><span /><span /><span /><b /></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="02" label="Principles" title="How we build it." />
          <div className="cards rv">
            <div className="card"><span className="mono k">01</span><h3>Own the metal</h3><p>We run our own bare-metal capacity. No reseller layer between your app and its hardware.</p></div>
            <div className="card yel"><span className="mono k">02</span><h3>Agents that act</h3><p>An operator that can fix things beats an assistant that files tickets. You set the limits.</p></div>
            <div className="card"><span className="mono k">03</span><h3>No lock-in</h3><p>Your app is a standard container. Take your Dockerfile and leave any time.</p></div>
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <SectionHead n="03" label="Team" title="Who is behind it." lede={<NeedsFact>founder names and a short first-person note on why you started Optivian</NeedsFact>} aside={<a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
