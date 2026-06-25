import { ProductPageShell } from "@/components/layouts/product-shell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Static Sites",
  description:
    "JAMstack hosting for Next.js, Astro, SvelteKit, Hugo, Jekyll, plain HTML — anything that builds to a directory. Custom domains, redirects, headers, instant rollback.",
  path: "/products/static-sites/",
});

export default function StaticSitesPage() {
  return (
    <ProductPageShell
      category="Compute"
      name="Static Sites"
      title="JAMstack hosting,"
      accentTitle="without the lock-in."
      lead="If your build outputs a directory, we can host it. Custom domains with TLS, fine-grained redirects, and instant rollback to any previous deploy — all driven by a single config file in your repo."
      path="/products/static-sites/"
      features={[
        {
          title: "Build any framework",
          body: "Next.js, Astro, SvelteKit, Hugo, Jekyll, Vite, Eleventy, plain HTML. Tell us the build command and the output directory, that&rsquo;s it.",
        },
        {
          title: "Custom domains, auto-TLS",
          body: "Wildcard subdomains, apex, and SAN certs. We renew them; you never get a 4 a.m. expiry alert again.",
        },
        {
          title: "Redirects & headers in code",
          body: "Drop an optivian.json (or _redirects / _headers Netlify-style) in your repo to control routing and security headers. Reviewed in PR like the rest of your config.",
        },
        {
          title: "Instant rollback",
          body: "Every deploy is immutable. Pick any previous build from the deploys list and one click points production traffic back at it.",
        },
        {
          title: "PR previews",
          body: "Every pull request gets a unique URL. Reviewers see the change before merge.",
        },
        {
          title: "Fast everywhere",
          body: "Cache headers and asset fingerprinting handled by default; CDN edge layer rolls out as part of our networking roadmap.",
        },
      ]}
      whatYouGet={[
        "Auto-detect or manual build configuration",
        "TLS-terminated custom domains, auto-renewed",
        "Redirects, rewrites, and security headers in code",
        "Branch and PR previews on dedicated URLs",
        "Instant rollback to any prior deploy",
        "Atomic publish — no half-deployed states",
        "Audit log of every publish",
        "Included in every plan — metered per-second as pay-as-you-go usage, after your 30-day free trial",
      ]}
      codeBlock={{
        lang: "json",
        title: "Optivian.json — declarative routing",
        code: `{
  "build": {
    "command": "pnpm build",
    "output": "dist"
  },
  "redirects": [
    { "from": "/blog/old-:slug", "to": "/blog/:slug", "status": 301 }
  ],
  "headers": [
    {
      "for": "/**",
      "values": {
        "Strict-Transport-Security": "max-age=63072000; preload",
        "Content-Security-Policy": "default-src 'self'; img-src * data:"
      }
    }
  ]
}`,
      }}
      faqs={[
        {
          q: "Do you support Next.js with server components?",
          a: "Static-export Next.js apps run as static sites. For full Next.js with server components, RSC, and ISR, deploy as a Web Service instead — same repo, different product type.",
        },
        {
          q: "Can I have multiple custom domains?",
          a: "Yes. Pro and above support unlimited custom domains per site, including apex and wildcard.",
        },
        {
          q: "Is there a build minutes cap?",
          a: "Pro includes generous build minutes; overage is metered per-second. Builds are cancelled and refunded if our build pipeline is the cause of the failure.",
        },
        {
          q: "How big can the output be?",
          a: "Plans support generous bundle sizes out of the box, and disk usage is metered per-second as pay-as-you-go usage on top of your plan fee. Need a very large bundle? Business plans support custom limits.",
        },
      ]}
      pricingSlug="static-sites"
    />
  );
}
