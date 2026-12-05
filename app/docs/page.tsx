import Link from "next/link";
import { DocHero, DocLayout, DocSection } from "@/components/page-parts";
import { Btn, Cta, Related } from "@/components/ui";
import { meta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = meta({
  title: "Docs: quickstart, deploys, environment variables, domains and the CLI",
  description:
    "Get started with Optivian: deploy from GitHub or a local folder, set environment variables, add a domain and a database, read logs, and use the CLI in CI or from an AI agent.",
  path: "/docs/",
});

const TOC = [
  { id: "quickstart", label: "Quickstart" },
  { id: "sources", label: "What you can deploy" },
  { id: "github", label: "Deploy from GitHub" },
  { id: "folder", label: "Deploy a local folder" },
  { id: "env", label: "Environment variables" },
  { id: "domains", label: "Custom domains" },
  { id: "databases", label: "Databases and cache" },
  { id: "logs", label: "Logs" },
  { id: "deployments", label: "Deployments and rollback" },
  { id: "cli", label: "CLI reference" },
  { id: "ci", label: "CI and scripts" },
  { id: "agents", label: "AI agents" },
];

const Pre = ({ children }: { children: string }) => (
  <pre className="code">
    <code>{children}</code>
  </pre>
);

export default function Docs() {
  return (
    <>
      <DocHero
        eyebrow="Docs"
        title={<>Your first deploy, and most of what comes after.</>}
        lede="Everything on this page is a real command or a real screen. If something here does not match what you see, tell us."
        meta={[["Support", <a key="s" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>], ["Guides", <Link key="g" href="/deploy/">A guide for each stack</Link>]]}
      >
        <Cta />
        <Btn href="/deploy/" variant="ghost">
          Deploy guides
        </Btn>
      </DocHero>
      <DocLayout toc={TOC}>
        <DocSection id="quickstart" title="Quickstart">
          <p>Three commands take a folder on your machine to a live URL with TLS.</p>
          <Pre>{"$ npm install -g @optivian/cli\n$ optivian login          # opens the browser: confirm the code, approve\n$ optivian up --wait      # deploy the current folder"}</Pre>
          <p>
            You need an <a href={SITE.signupUrl}>Optivian account</a>. The folder needs a <code>Dockerfile</code> at the top, or to be a static site.
          </p>
        </DocSection>

        <DocSection id="sources" title="What you can deploy">
          <ul>
            <li><strong>A Dockerfile.</strong> Built exactly as written. Any language or framework.</li>
            <li><strong>A Compose file.</strong> Each service in <code>docker-compose.yml</code> becomes a service in your project. Declared volumes become persistent storage.</li>
            <li><strong>A prebuilt image.</strong> Point a service at an image in a registry.</li>
            <li><strong>A static site.</strong> A folder with an <code>index.html</code>. No Dockerfile needed.</li>
          </ul>
          <p>
            There is a step-by-step guide for <Link href="/deploy/nextjs/">Next.js</Link>, <Link href="/deploy/node/">Node.js</Link>, <Link href="/deploy/python/">Python</Link>, <Link href="/deploy/dockerfile/">any Dockerfile</Link>, <Link href="/deploy/docker-compose/">Docker Compose</Link> and <Link href="/deploy/static-site/">static sites</Link>.
          </p>
        </DocSection>

        <DocSection id="github" title="Deploy from GitHub">
          <p>In the dashboard, create a project from a GitHub repository and choose the branch. Every push to that branch builds and deploys. Auto-deploy on push can be switched off per project.</p>
          <p>If you have connected more than one GitHub account or organization, the repository picker lists them all.</p>
        </DocSection>

        <DocSection id="folder" title="Deploy a local folder">
          <p>
            <code>optivian up</code> deploys a folder without a commit or a push.
          </p>
          <Pre>{"$ optivian up                     # deploy the current folder\n$ optivian up ./site --wait       # wait for the result; exit 1 on failure with the build-log tail\n$ optivian up -p my-app --port 8080 -m \"fix nav\""}</Pre>
          <ul>
            <li>In a Git repository, tracked files and untracked files that are not ignored are uploaded, so uncommitted edits ship and <code>.gitignore</code> is honoured.</li>
            <li><code>.env</code> files and private keys are never uploaded, even when they are tracked. Set values with <code>optivian env set</code>.</li>
            <li>The limit is 50 MB compressed.</li>
            <li>Without <code>--project</code>, the project is named after the folder and created if it does not exist.</li>
            <li><code>--static</code> and <code>--dockerfile</code> skip detection.</li>
          </ul>
        </DocSection>

        <DocSection id="env" title="Environment variables">
          <p>Set variables from the dashboard or the CLI. Values are sent over TLS and encrypted at rest. The CLI never stores a value after the request.</p>
          <Pre>{"$ optivian env ls <project>                  # keys and previews\n$ optivian env set <project> KEY=VALUE ...   # add or update (--scope build|runtime|both)\n$ optivian env unset <project> KEY ...       # delete by key"}</Pre>
          <div className="callout">
            <strong>Redeploy for a change to take effect.</strong> A new value is used by the next deployment.
          </div>
        </DocSection>

        <DocSection id="domains" title="Custom domains">
          <p>
            Every service gets an address on <code>optivian.app</code> with TLS. To use your own domain, add it to the service and create the DNS record the dashboard shows you. Once the record resolves, the certificate is issued and renewed automatically.
          </p>
          <p>A domain belongs to your organization, so it can be pointed at a different service later without being set up again.</p>
        </DocSection>

        <DocSection id="databases" title="Databases and cache">
          <p>
            Add Postgres, MySQL, MariaDB, MongoDB or Redis to a project from the dashboard. They are standard engines: connect with a normal connection string and use the tools you already have. See <Link href="/platform/database/">Database</Link> and <Link href="/platform/cache/">Cache</Link>.
          </p>
          <p>To bring existing data in, restore a standard dump. To take it out, take one.</p>
        </DocSection>

        <DocSection id="logs" title="Logs">
          <p>Build logs stream while the build runs. Runtime logs are kept per service.</p>
          <Pre>{"$ optivian logs <project> [service]              # recent runtime logs (--lines N, --timestamps)\n$ optivian deployments logs <project> <id>       # build log of one deployment (--lines N)"}</Pre>
          <p>
            You are also alerted when a service is down, slow, erroring, out of memory or out of disk, with no rule to write. See <Link href="/platform/monitoring/">Monitoring</Link>.
          </p>
        </DocSection>

        <DocSection id="deployments" title="Deployments and rollback">
          <Pre>{"$ optivian deployments ls <project>              # recent deployments\n$ optivian deploy <project> [service]            # redeploy (Git: latest commit of the branch)\n$ optivian deploy <project> [service] --wait     # exit 1 on failure, 2 on timeout"}</Pre>
          <p>
            With one service the name is optional; with several, name one. <code>--wait</code> prints each status change and, on failure, the error and the tail of the build log.
          </p>
          <p>Every release is kept. To roll back, choose a previous release from the deployments list in the dashboard.</p>
        </DocSection>

        <DocSection id="cli" title="CLI reference">
          <table>
            <thead>
              <tr><th>Command</th><th>What it does</th></tr>
            </thead>
            <tbody>
              <tr><td><code>optivian login</code></td><td>Sign in from the browser. <code>--with-token</code> pastes a key instead.</td></tr>
              <tr><td><code>optivian whoami</code></td><td>Show the active organization.</td></tr>
              <tr><td><code>optivian up</code></td><td>Deploy a local folder.</td></tr>
              <tr><td><code>optivian projects ls</code></td><td>List projects in the organization.</td></tr>
              <tr><td><code>optivian projects info</code></td><td>A project and its last five deployments.</td></tr>
              <tr><td><code>optivian deploy</code></td><td>Redeploy a service.</td></tr>
              <tr><td><code>optivian deployments ls</code></td><td>Recent deployments.</td></tr>
              <tr><td><code>optivian logs</code></td><td>Recent runtime logs for a service.</td></tr>
              <tr><td><code>optivian env ls / set / unset</code></td><td>Manage environment variables.</td></tr>
            </tbody>
          </table>
          <p>
            Global flags: <code>--json</code> prints the raw response, <code>-q</code> suppresses non-error output, <code>-v</code> prints the version, <code>--help</code> lists commands. Most commands accept a project id or a project name.
          </p>
        </DocSection>

        <DocSection id="ci" title="CI and scripts">
          <p>The CLI is pipe-friendly and its exit codes are meaningful. In CI, skip the login step and set two variables:</p>
          <Pre>{"export OPTIVIAN_API_URL=\"https://api.optivian.cloud\"\nexport OPTIVIAN_API_KEY=\"opt_live_...\"\noptivian projects ls --json | jq '.[].name'"}</Pre>
          <p>Create a scoped key for CI in the dashboard. A key with agent access can deploy and read logs, and cannot delete things or read secret values.</p>
        </DocSection>

        <DocSection id="agents" title="AI agents">
          <p>
            AI coding agents can deploy for you through a Claude Code plugin or a hosted MCP server at <code>{SITE.mcpUrl}</code>. You approve access in the browser. See the <Link href="/deploy/claude-code/">guide to deploying from an AI agent</Link>.
          </p>
        </DocSection>
      </DocLayout>
      <Related
        links={[
          { href: "/deploy/", title: "Deploy guides", body: "A working Dockerfile and commands for each stack." },
          { href: "/platform/", title: "The platform", body: "The six services a project can hold." },
          { href: "/changelog/", title: "Changelog", body: "What shipped, with dates." },
        ]}
      />
    </>
  );
}
