import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Web Services",
  description:
    "Run long-running web apps in Node, Python, Go, Ruby, or any language with a Dockerfile. Auto-deploy from GitHub, custom domains with TLS, encrypted env vars.",
  path: "/products/web-services/",
  keywords: ["web services", "deploy node", "deploy python", "deploy go", "deploy ruby", "Dockerfile hosting"],
});

export default function WebServicesPage() {
  return (
    <ProductPageShell
      category="Compute"
      name="Web Services"
      title="Long-running web apps,"
      accentTitle="zero infra glue."
      lead="Bring your Dockerfile or pick from common runtimes. Connect a GitHub repo, set env vars, point a domain at it. We handle the build, the run, the TLS, the scaling, the restarts."
      path="/products/web-services/"
      features={[
        {
          title: "Any language, any framework",
          body: "Auto-detected runtimes for Node, Python, Go, Ruby, Java, Rust. Custom Dockerfile if you need full control.",
        },
        {
          title: "Push-to-deploy from GitHub",
          body: "Connect a repo and every push to your default branch builds and deploys. Preview URLs spin up automatically for every PR.",
        },
        {
          title: "Custom domains with auto-TLS",
          body: "Point your DNS at us, we provision the certificate and renew it forever. Wildcard and SAN supported on Pro and above.",
        },
        {
          title: "Encrypted environment variables",
          body: "AES-256-GCM at rest with a per-organisation key. Decrypted only inside the container at deploy time. Never logged.",
        },
        {
          title: "Health checks & restarts",
          body: "Configure a health-check path and we&rsquo;ll restart unhealthy instances within seconds. Failed deploys roll back automatically.",
        },
        {
          title: "Live logs & shell access",
          body: "Stream stdout/stderr in the dashboard with ANSI colour and search. Open an interactive shell into a running container when you need to debug.",
        },
      ]}
      whatYouGet={[
        "Build, run, restart and scale your service from a single dashboard",
        "GitHub integration with HMAC-verified webhooks",
        "TLS-terminated custom domains, auto-renewed",
        "Encrypted env vars and one-click secrets rotation",
        "Per-deploy health checks and automatic rollback",
        "ANSI-coloured live log stream with full-text search",
        "Audit log of every deploy, env change, and domain change",
        "Daily encrypted snapshots of attached databases",
      ]}
      codeBlock={{
        lang: "bash",
        title: "Deploy from your terminal",
        code: `# Authenticate once
$ optivian login

# Create a new service from the current directory
$ optivian init --name acme-web

# Set production environment variables
$ optivian env set DATABASE_URL=postgres://... \\
                  REDIS_URL=redis://...

# Push to GitHub — Optivian builds, runs, and routes traffic
$ git push origin main

→ Deploy started · build #1
→ Image built · 38.2s
→ Health checks passed
✓ Live at https://acme-web.optivian.app`,
      }}
      faqs={[
        {
          q: "Which languages are auto-detected?",
          a: "Node, Python, Go, Ruby, Java, and Rust. The auto-detection looks at package.json, requirements.txt, go.mod, Gemfile, pom.xml/build.gradle, and Cargo.toml. For anything else, drop a Dockerfile in the repo and we&rsquo;ll use it.",
        },
        {
          q: "Can I run multiple services per project?",
          a: "Yes. A project can host one or many services (web, worker, cron, static). Use a docker-compose-style config to declare them, or add them one by one from the dashboard.",
        },
        {
          q: "What happens if a deploy fails?",
          a: "If the new image fails its health check within the configured window (default 60 seconds), traffic stays on the previous deploy and the failed one is marked rolled-back. You see logs and the failure reason in the deploy history.",
        },
        {
          q: "Is autoscaling included?",
          a: "Manual scaling (instance count) is in every plan. Automatic scaling based on CPU and request queue depth is included on Team and Enterprise; Pro can opt in by request.",
        },
        {
          q: "Can I pin a specific Node / Python version?",
          a: "Yes. Use .nvmrc, .python-version, or a Dockerfile FROM line. For more control over base images, the Dockerfile path is the cleanest.",
        },
      ]}
      pricingNote="Hobby plan includes one web service that sleeps after 15 minutes of inactivity. Pro adds unlimited services, dedicated resources, custom domains, and PR previews."
    />
  );
}
