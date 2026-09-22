import type { Metadata } from "next";
import Link from "next/link";
import { DocLayout, DocSection, FinalCta, PageHero } from "@/components/page-parts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Docs",
  description: "Get started with Optivian: deploy from GitHub, a Dockerfile, an image or Compose; environment variables, domains, databases, logs, rollbacks and the CLI.",
};

const TOC = [
  { id: "quickstart", label: "Quickstart" },
  { id: "github", label: "Deploy from GitHub" },
  { id: "dockerfile", label: "Deploy a Dockerfile" },
  { id: "image", label: "Deploy an image" },
  { id: "compose", label: "Deploy with Compose" },
  { id: "env", label: "Environment variables" },
  { id: "domains", label: "Custom domains" },
  { id: "databases", label: "Databases" },
  { id: "logs", label: "Logs and metrics" },
  { id: "rollback", label: "Rollbacks" },
  { id: "agent", label: "Agent policy" },
  { id: "cli", label: "CLI" },
];

export default function DocsPage() {
  return (
    <>
      <PageHero eyebrow="Docs" title={<>Three ways in. <b>Same pipeline after.</b></>} lede="Everything you need for your first deploy, and most of what you need for your hundredth.">
        <a href={SITE.signupUrl} className="btn btn-y">Create an account <kbd>⏎</kbd></a>
      </PageHero>
      <DocLayout toc={TOC}>
        <DocSection id="quickstart" title="Quickstart">
          <p>Your first deploy takes three steps.</p>
          <ol>
            <li><a href={SITE.signupUrl}>Create an account</a> and a project.</li>
            <li>Connect a GitHub repository and pick the branch to deploy.</li>
            <li>Push. The build starts, and you get a live URL on <code>*.optivian.app</code> when it is healthy.</li>
          </ol>
          <pre><code><span className="d">$</span> git push origin main{"\n"}<span className="ok">✓</span> live    https://acme.optivian.app</code></pre>
        </DocSection>

        <DocSection id="github" title="Deploy from GitHub">
          <p>Connect the repository from your project. Every push to the selected branch deploys. Pull requests get their own preview URL, which is removed when the pull request closes.</p>
          <p>We detect how to build your app: a <code>Dockerfile</code> at the root is always used as is. Without one, the runtime is detected from your project files.</p>
        </DocSection>

        <DocSection id="dockerfile" title="Deploy a Dockerfile">
          <p>If your repository has a <code>Dockerfile</code>, we build it exactly as written. Expose the port your app listens on; we route traffic to it.</p>
          <pre><code><span className="d">FROM</span> node:22-alpine{"\n"}<span className="d">COPY</span> . .{"\n"}<span className="d">RUN</span>  npm ci &amp;&amp; npm run build{"\n"}<span className="d">CMD</span>  [&quot;node&quot;,&quot;server.js&quot;]</code></pre>
        </DocSection>

        <DocSection id="image" title="Deploy an image">
          <p>Point a service at a container image in a registry you can reach. Deploy a new tag to release it. Private registries need credentials, which are stored encrypted with the rest of your secrets.</p>
        </DocSection>

        <DocSection id="compose" title="Deploy with Compose">
          <p>Upload or connect a <code>docker-compose.yml</code>. Each service in the file becomes a service in your project, and they reach each other by service name over the private network.</p>
          <pre><code><span className="d">services:</span>{"\n"}  web:   <span className="y">build: .</span>{"\n"}  db:    postgres:16{"\n"}  cache: redis:7</code></pre>
        </DocSection>

        <DocSection id="env" title="Environment variables">
          <p>Set variables per service from the dashboard or the CLI. They are encrypted at rest and injected at deploy time. Changing a variable triggers a redeploy so the new value takes effect.</p>
          <pre><code><span className="d">$</span> optivian env set API_KEY=…{"\n"}<span className="d">$</span> optivian env unset API_KEY</code></pre>
        </DocSection>

        <DocSection id="domains" title="Custom domains">
          <p>Add a domain to a service, then create the DNS record we show you, usually a <code>CNAME</code> to your app&apos;s address. Once the record resolves, the certificate is issued and renewed automatically.</p>
          <div className="callout"><b>DNS can be slow.</b> Verification keeps retrying while the record propagates. The domain page shows which record is still missing.</div>
        </DocSection>

        <DocSection id="databases" title="Databases">
          <p>Add Postgres or Redis to a project. The connection string is added to your service&apos;s environment as <code>DATABASE_URL</code> or <code>REDIS_URL</code>. Databases are reachable only over the private network.</p>
        </DocSection>

        <DocSection id="logs" title="Logs and metrics">
          <p>Build logs stream while the build runs. Runtime logs stream from every replica, and can be filtered per service. CPU, memory and request metrics are kept per project.</p>
          <pre><code><span className="d">$</span> optivian logs --follow</code></pre>
        </DocSection>

        <DocSection id="rollback" title="Rollbacks">
          <p>Every release is immutable. Roll back to any previous release from the deployments list; nothing is rebuilt, so it takes effect as soon as the old release is healthy.</p>
        </DocSection>

        <DocSection id="agent" title="Agent policy">
          <p>Each project has an agent policy: <code>watch</code> (explain only), <code>ask</code> (propose, then wait for approval) or <code>auto</code> (act within your limits, then report). See <Link href="/agents/">Agents</Link>.</p>
        </DocSection>

        <DocSection id="cli" title="CLI">
          <p>The <code>optivian</code> CLI covers the same ground as the dashboard.</p>
          <pre><code><span className="d">$</span> optivian login{"\n"}<span className="d">$</span> optivian projects{"\n"}<span className="d">$</span> optivian deploy{"\n"}<span className="d">$</span> optivian logs --follow{"\n"}<span className="d">$</span> optivian env set KEY=value</code></pre>
        </DocSection>
      </DocLayout>
      <FinalCta />
    </>
  );
}
