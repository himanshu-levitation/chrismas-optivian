import Image from "next/image";
import Link from "next/link";
import { Globe } from "@/components/globe";
import { Reveal, Rotator } from "@/components/home-live";
import { Land } from "@/components/land";
import { Mark, PixelIcon } from "@/components/mark";
import { Btn, Cta, Faq, JsonLd, Pill } from "@/components/ui";
import { HOME_FAQ, PROMISES, SECURITY_OUTCOMES } from "@/lib/content";
import { meta } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export const metadata = {
  ...meta({ title: SITE.title, description: SITE.description, path: "/" }),
  title: { absolute: SITE.title },
};

const SIGNS = [
  "You have more API keys than engineers.",
  "Your infrastructure doc is a list of logins.",
  "During an outage you check four status pages before you check your own code.",
  "Adding a queue means a new signup, a new SDK, new keys and a new dashboard.",
];

const TIMELINE = [
  ["02:04:11", "web", "deploy started: fix nav", false],
  ["02:04:58", "web", "deployed, health checks passing", false],
  ["02:06:30", "postgres", "connections 41 of 100", false],
  ["02:07:02", "alert", "web is slower than its baseline", true],
  ["02:07:40", "redis", "memory at 71%", false],
  ["02:08:15", "web", "rolled back to previous release", false],
] as const;

/** What the platform is for. Each is short enough to sit on one line beside the globe. */
const HERO_PHRASES = ["Your whole backend.", "Your AI agents.", "Your static sites.", "Your Docker apps.", "Your databases.", "Your next deploy."] as const;

const CARD_CLASS: Record<string, string> = {
  compute: "card card-night c-compute",
  database: "card card-white c-db",
  cache: "card c-cache",
  queue: "card card-dashed c-queue",
  storage: "card card-white c-storage",
  monitoring: "card c-mon",
};

export default function Home() {
  return (
    <main id="main">
      <section className="chapter chapter-mist hero">
        <Land variant="hero" />
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1 className="h" aria-label="Your whole backend. One platform.">
                <Rotator phrases={HERO_PHRASES} />
                <span aria-hidden="true">One platform.</span>
              </h1>
              <p className="sub">
                Compute, database, cache, queue, storage and monitoring behind one <code>git push</code>. Stop wiring six vendors together on every project.
              </p>
              <div className="hero-ctas">
                <Cta />
                <Btn href="/docs/" variant="ghost">
                  Read the docs
                </Btn>
              </div>
            </div>
            <Globe />
          </div>
          <div className="hero-foot">
            <span className="hf-label">Deploys what you already have:</span>
            <Link className="hf-item" href="/deploy/dockerfile/"><PixelIcon name="file" />Dockerfile</Link>
            <Link className="hf-item" href="/deploy/docker-compose/"><PixelIcon name="layers" />Compose file</Link>
            <Link className="hf-item" href="/platform/compute/"><PixelIcon name="box" />Prebuilt image</Link>
            <Link className="hf-item" href="/deploy/static-site/"><PixelIcon name="window" />Static site</Link>
            <span className="hf-div" aria-hidden="true" />
            <span className="hf-item"><PixelIcon name="bolt" />Three commands to deploy</span>
            <span className="hf-item"><PixelIcon name="shield" />Isolated by default</span>
            <span className="hf-item"><PixelIcon name="exit" />No lock-in</span>
          </div>
        </div>
      </section>

      <section className="chapter dark" id="product">
        <div className="wrap">
          <Image
            className="product-rope"
            src="/border.svg"
            alt=""
            width={1080}
            height={1350}
            aria-hidden="true"
            unoptimized
          />
          <Reveal text="Your stack doesn't break inside a service. It breaks at the seams between them." />
          <ul className="signs">
            {SIGNS.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <Image
            className="shot-cloud"
            src="/12.svg"
            alt=""
            width={1080}
            height={1350}
            aria-hidden="true"
            unoptimized
          />
          <div className="shot" role="img" aria-label="Illustration of an Optivian project: its services on the left and one timeline of events from all of them on the right">
            <div className="shot-side" aria-hidden="true">
              <div className="shot-org">
                <span className="mark">
                  <Mark />
                </span>
                acme
              </div>
              {["Projects", "Databases", "Domains", "Servers", "Billing", "Team", "Settings"].map((it, i) => (
                <span key={it} className={`it${i === 0 ? " on" : ""}`}>
                  {it}
                </span>
              ))}
            </div>
            <div className="shot-main" aria-hidden="true">
              <Image
                className="shot-santa"
                src="/11.svg"
                alt=""
                width={1080}
                height={1350}
                aria-hidden="true"
                unoptimized
              />
              <div className="shot-head">
                <h3>checkout-api</h3>
                <span className="live">Live</span>
              </div>
              <div className="shot-tabs">
                {["Overview", "Deployments", "Logs", "Metrics", "Settings"].map((t, i) => (
                  <span key={t} className={i === 0 ? "on" : undefined}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="shot-cols">
                <div>
                  <div className="shot-label">Services</div>
                  {[["web", "Compute"], ["postgres", "Database"], ["redis", "Cache"], ["uploads", "Storage"]].map(([n, k]) => (
                    <div className="svc-row" key={n}>
                      <b>{n}</b>
                      <small>{k}</small>
                      <span className="live">Running</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="shot-label">Timeline, all services</div>
                  <ul className="tl">
                    {TIMELINE.map(([t, src, msg, alert]) => (
                      <li key={t} className={alert ? "alert" : undefined}>
                        <time>{t}</time>
                        <span className="src">{src}</span>
                        <span>{msg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <p className="shot-note">Illustrative project view</p>

          <div className="after">
            <h2 className="h">
              <span className="q">At 2 a.m.,</span> you open one tab.
            </h2>
            <div>
              <Pill status="Beta" />
              <p className="sub">
                Logs and metrics for every service sit on one timeline. You are told when your app is down, slow, erroring, out of memory or out of disk, without writing a single alert rule.
              </p>
              <div className="hero-ctas">
                <Btn href="/platform/monitoring/" variant="ghost">
                  How monitoring works
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="chapter chapter-plain" id="included">
        <div className="wrap">
          <div className="head">
            <h2 className="h">
              <span className="q">Six services.</span> One project.
            </h2>
            <p className="sub">Each one does a job you are paying a separate vendor for today. Every label is a status you can hold us to.</p>
          </div>
          <div className="cards">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/platform/${s.slug}/`} className={CARD_CLASS[s.slug] ?? "card"}>
                <div className="card-top">
                  <h3>{s.name}</h3>
                  <Pill status={s.status} />
                </div>
                <p className="job">{s.job}</p>
                {s.slug === "compute" ? (
                  <div className="card-term">
                    <pre>
                      <span className="p">$</span> optivian up --wait{"\n"}
                      <span className="g">Deployed checkout-api.</span>
                    </pre>
                  </div>
                ) : null}
                {s.slug === "monitoring" ? (
                  <div className="tells">
                    {["down", "slow", "erroring", "out of memory", "out of disk"].map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                ) : null}
                <p className="instead">
                  <b>Instead of</b> {s.instead}
                </p>
              </Link>
            ))}
          </div>

          <div className="safe" id="security">
            <div>
              <h2 className="h">Hardened before you configure anything.</h2>
              <div className="hero-ctas">
                <Btn href="/security/" variant="ghost" small>
                  Security in full
                </Btn>
              </div>
            </div>
            <ul>
              {SECURITY_OUTCOMES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="chapter dark" id="first-push">
        <div className="wrap push">
          <Image
            className="push-santa"
            src="/border.svg"
            alt=""
            width={1080}
            height={1350}
            aria-hidden="true"
            unoptimized
          />
          <Image
            className="push-tree"
            src="/Snowy Pixel Pine Tree.svg"
            alt=""
            width={1228}
            height={1281}
            aria-hidden="true"
            unoptimized
          />
          <div className="term" role="img" aria-label="Terminal: install the CLI, sign in, deploy the current folder">
            <Image
              className="term-snow"
              src="/10.svg"
              alt=""
              width={1080}
              height={1350}
              aria-hidden="true"
              unoptimized
            />
            <pre>
              <span className="p">$</span> npm install -g @optivian/cli{"\n\n"}
              <span className="p">$</span> optivian login          <span className="c"># opens your browser</span>{"\n"}
              <span className="g">Signed in.</span>{"\n\n"}
              <span className="p">$</span> optivian up --wait      <span className="c"># deploys this folder</span>{"\n"}
              <span className="g">Deployed checkout-api.</span>
            </pre>
          </div>
          <div>
            <h2 className="h">
              <span className="q">Your first push</span> takes three commands.
            </h2>
            <ol className="steps">
              <li>
                <div>
                  <h3>Install the CLI</h3>
                  <p>
                    One global package: <code>@optivian/cli</code>.
                  </p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Sign in</h3>
                  <p>Your browser opens with a one-time code. Approve it and the terminal is signed in.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Deploy the folder you are in</h3>
                  <p>A Dockerfile at the top, or a static site, is all it needs. No commit required.</p>
                </div>
              </li>
            </ol>
            <p className="push-note">
              Prefer Git? Connect a GitHub repo and every push to it builds and deploys. There is a <Link href="/deploy/" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>guide for each stack</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="chapter chapter-mist" id="billing">
        <div className="wrap bill">
          <div>
            <h2 className="h">
              <span className="q">You know November&apos;s bill</span> in October.
            </h2>
            <p className="sub">You set a ceiling. We check it before any charge, and tell you the amount before money moves.</p>
            <Btn href="/pricing/" variant="ghost">
              See pricing
            </Btn>
          </div>
          <div className="slip">
            <div className="slip-head">
              <span>What you are billed for</span>
              <span>every plan</span>
            </div>
            <dl>
              {PROMISES.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <span className="dots" aria-hidden="true" />
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Faq items={HOME_FAQ} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: SITE.name,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          description: SITE.description,
          url: SITE.url,
        }}
      />
    </main>
  );
}
