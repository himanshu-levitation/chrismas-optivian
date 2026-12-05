import type { Metadata } from "next";
import Link from "next/link";
import { ProvisionLog } from "@/components/page-live";
import { FinalCta, PageHero, SectionHead, TradeOff } from "@/components/page-parts";
import TemplateGrid from "@/components/template-grid";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Templates",
  description: "One-click templates with the database, env vars and health checks wired. Fork, push, done.",
};

const ROWS = [
  ["Next.js + Postgres", "Node 22", ["Postgres", "Migrations on deploy"], ["DATABASE_URL"]],
  ["Static site", "Static", ["TLS", "Custom domain"], []],
  ["FastAPI service", "Python", ["Postgres", "Health check"], ["DATABASE_URL"]],
  ["Queue worker + Redis", "Node 22", ["Redis", "No public port"], ["REDIS_URL"]],
  ["Docker Compose app", "Compose", ["One service per entry", "Private network"], ["From your file"]],
  ["Any Dockerfile", "Yours", ["Built as written"], ["Yours"]],
] as const;

export default function TemplatesPage() {
  return (
    <>
      <PageHero
        eyebrow="Templates"
        variant="templates"
        backdrop="waves"
        title={<>Start from a stack <b>that already works.</b></>}
        lede="One-click templates with the database, env vars and health checks wired. Fork, push, done."
        stage={<ProvisionLog />}
      >
        <a href={SITE.signupUrl} className="btn btn-y">Deploy a template <kbd>⏎</kbd></a>
        <Link href="/docs/" className="btn btn-o">Bring your own app</Link>
      </PageHero>

      <main id="main">
        <section className="s first">
          <div className="wrap">
            <SectionHead n="01" label="Catalogue" title="Pick a starting point." lede="Every template is a real repository in your GitHub account after the first click. Yours to change, yours to leave with." />
            <div className="rv"><TemplateGrid /></div>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="02" label="What you get" title="What each template wires up." lede="Fork, provision, ship. The middle step is the one that used to take an afternoon." />
            <table className="tpl-table rv">
              <thead><tr><th>Template</th><th>Runtime</th><th>Includes</th><th>Environment written</th></tr></thead>
              <tbody>
                {ROWS.map(([name, rt, inc, env]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{rt}</td>
                    <td><div className="chips">{inc.map((i) => <span key={i} className="chip">{i}</span>)}</div></td>
                    <td>{env.length ? env.map((e) => <code key={e}>{e}</code>) : <span className="muted">none needed</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <TradeOff>
              <b>Templates are shortcuts, not a framework.</b> After the first push there is nothing template-specific left: it is your repository, built and deployed like any other app. That also means we do not update it for you.
            </TradeOff>
          </div>
        </section>

        <section className="s">
          <div className="wrap">
            <SectionHead n="03" label="Your own" title="Not seeing your stack?" aside={<Link href="/docs/#dockerfile">Deploy your own app →</Link>} />
            <div className="own rv">
              <pre><span className="d"># anything with a Dockerfile deploys the same way</span>{"\n"}<span className="d">FROM</span> golang:1.23 AS build{"\n"}<span className="d">WORKDIR</span> /src{"\n"}<span className="d">COPY</span> . .{"\n"}<span className="d">RUN</span>  go build -o /app ./cmd/api{"\n\n"}<span className="d">FROM</span> gcr.io/distroless/static{"\n"}<span className="d">COPY</span> --from=build /app /app{"\n"}<span className="d">CMD</span>  [&quot;/app&quot;]</pre>
              <div className="txt">
                <h3>Anything with a Dockerfile, an image or a compose file.</h3>
                <p>Templates exist so the first push is boring. If your app already has a Dockerfile, skip them: connect the repo and push. It lands on the same build, scan and deploy path, with the same agent watching it.</p>
                <Link href="/docs/" className="btn btn-o" style={{ alignSelf: "flex-start" }}>Read the docs</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCta
        band="Fork, push, done"
        title="Your stack is probably one click away."
        body="Pick a template, and the repository, database and environment are created for you. Push after that like any other app."
        specs={[["Templates", "6"], ["Repository", "YOURS"], ["Databases", "WIRED"], ["First deploy", "IMMEDIATE"]]}
        cta="Deploy a template →"
      />
    </>
  );
}
