import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Git Deploy",
  description:
    "Push code to GitHub and Optivian deploys it. Per-PR preview URLs, branch deploys, signed webhooks, and rollback in one click.",
  path: "/products/git-deploy/",
});

export default function GitDeployPage() {
  return (
    <ProductPageShell
      category="Developer Experience"
      name="Git Deploy"
      title="Push to deploy,"
      accentTitle="all the way through."
      lead="Connect a GitHub repository, pick a branch, and that&rsquo;s your production. Every push builds and rolls out; every PR gets a preview URL; every closed PR is torn down. No CI YAML to babysit."
      path="/products/git-deploy/"
      features={[
        {
          title: "GitHub OAuth",
          body: "Authorise once at the org level. We discover your repos, request only repo:read for the ones you select, and never store source past build time.",
        },
        {
          title: "Per-PR previews",
          body: "Open a pull request → unique preview URL. Push a commit → preview rebuilds. Close the PR → preview is torn down. Reviewers see your change live before merge.",
        },
        {
          title: "Branch deploys",
          body: "Map staging, demo, or canary branches to dedicated environments. Each gets its own env vars, database (optional), and domain.",
        },
        {
          title: "Signed webhooks",
          body: "GitHub webhooks are HMAC-verified on the raw payload before any database read. Replay attacks rejected by timestamp window.",
        },
        {
          title: "Build minutes metering",
          body: "We meter build time per second. Failed-because-our-fault builds are auto-credited.",
        },
        {
          title: "One-click rollback",
          body: "Every deploy is immutable. Pick any prior build from history; one click points production traffic back at it.",
        },
      ]}
      whatYouGet={[
        "GitHub OAuth at org level with scoped repo access",
        "Auto-deploy on push to default branch",
        "Per-PR preview URLs (open / sync / close lifecycle)",
        "Branch-to-environment mapping (staging, demo, canary)",
        "HMAC-verified GitHub webhooks with replay protection",
        "Build cache between deploys, invalidated on lockfile change",
        "Build minutes metered per-second",
        "One-click rollback to any previous deploy",
      ]}
      codeBlock={{
        lang: "bash",
        title: "Connect a repo from the CLI",
        code: `# Authorise GitHub via the dashboard once, then:
$ optivian project create \\
    --name acme-web \\
    --repo acme/website \\
    --branch main

# Configure auto-deploy for PR previews
$ optivian git previews enable

# Watch a deploy
$ optivian deploys watch
[15:03:12] Webhook received from github.com/acme/website (push, main)
[15:03:14] Build started
[15:03:42] Image built
[15:03:44] Health check passed
[15:03:45] Live → https://acme-web.optivian.app`,
      }}
      faqs={[
        {
          q: "Do you support GitLab or Bitbucket?",
          a: "GitHub today; GitLab and Bitbucket are on the roadmap. In the meantime, if you can push to a GitHub mirror via CI, the rest of the pipeline works the same.",
        },
        {
          q: "Can I run my own CI before deploy?",
          a: "Yes. Many customers gate Optivian deploys on their existing GitHub Actions matrix. Configure the deploy webhook to fire only after a status check passes.",
        },
        {
          q: "How long are previews kept?",
          a: "Until the PR is closed. We auto-tear-down on close (or on merge if you prefer). The history of preview deploys is kept for audit.",
        },
        {
          q: "Is source code retained?",
          a: "We clone at build time, build into an immutable image, and discard the working tree. The image is what ships; source isn&rsquo;t persisted past the build.",
        },
      ]}
      pricingNote="Git deploy is included in every plan, including Hobby. Pro adds PR previews and unlimited branch environments."
    />
  );
}
