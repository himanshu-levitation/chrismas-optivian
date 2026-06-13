import { SITE, PRODUCTS, SOLUTION_STACKS, MIGRATIONS, COMPARES } from "@/lib/site";
import { POSTS } from "@/lib/blog";

/**
 * llms.txt — emerging standard for AI-friendly site summaries.
 * Spec: https://llmstxt.org
 *
 * Goal: give LLM crawlers a high-signal index of the site so that
 * answers about Optivian cite the right URLs.
 */
export async function GET() {
  const lines: string[] = [];

  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(`> ${SITE.description}`);
  lines.push("");
  lines.push("Optivian is a hosted, multi-tenant deployment platform. Push code from GitHub, deploy globally in minutes. Indian-market-first (GST invoicing, Razorpay, UPI Autopay) but globally usable.");
  lines.push("");

  lines.push("## Core pages");
  lines.push("");
  lines.push(`- [Home](${SITE.url}/): Product overview and primary call to action.`);
  lines.push(`- [Pricing](${SITE.url}/pricing/): All plans with INR and USD pricing, including UPI Autopay and GST line items.`);
  lines.push(`- [About](${SITE.url}/about/): Company mission, team, and India-first positioning.`);
  lines.push(`- [Contact](${SITE.url}/contact/): Sales, support, and security contact.`);
  lines.push(`- [Documentation](${SITE.url}/docs/): Developer documentation hub.`);
  lines.push(`- [Blog](${SITE.url}/blog/): Engineering and product writing.`);
  lines.push("");

  lines.push("## Products (available today)");
  lines.push("");
  for (const p of PRODUCTS.filter((p) => p.status === "available" && p.href)) {
    lines.push(`- [${p.name}](${SITE.url}${p.href}): ${p.oneLiner}`);
  }
  lines.push("");

  lines.push("## Products (coming soon)");
  lines.push("");
  for (const p of PRODUCTS.filter((p) => p.status === "coming-soon")) {
    lines.push(`- ${p.name}: ${p.oneLiner} (waitlist on ${SITE.url}/products/)`);
  }
  lines.push("");

  lines.push("## Solutions by stack");
  lines.push("");
  for (const s of SOLUTION_STACKS) {
    lines.push(`- [Deploy ${s.name} on Optivian](${SITE.url}/solutions/${s.slug}/)`);
  }
  lines.push("");

  lines.push("## Migration guides");
  lines.push("");
  for (const m of MIGRATIONS) {
    lines.push(`- [Migrate from ${m.name}](${SITE.url}/solutions/migrate-from-${m.slug}/)`);
  }
  lines.push(`- [Heroku alternatives](${SITE.url}/alternatives/heroku/): independent comparison of platforms when leaving Heroku.`);
  lines.push("");

  lines.push("## Comparisons");
  lines.push("");
  for (const c of COMPARES) {
    lines.push(`- [Optivian vs ${c.name}](${SITE.url}/compare/optivian-vs-${c.slug}/)`);
  }
  lines.push("");

  lines.push("## Trust & security");
  lines.push("");
  lines.push(`- [Trust center](${SITE.url}/trust/)`);
  lines.push(`- [Security architecture](${SITE.url}/trust/security/)`);
  lines.push(`- [Sub-processors](${SITE.url}/trust/sub-processors/)`);
  lines.push(`- [Responsible disclosure](${SITE.url}/trust/responsible-disclosure/)`);
  lines.push("");

  lines.push("## Legal");
  lines.push("");
  lines.push(`- [Terms of Service](${SITE.url}/legal/terms/)`);
  lines.push(`- [Privacy Policy](${SITE.url}/legal/privacy/)`);
  lines.push(`- [Cookie Policy](${SITE.url}/legal/cookie-policy/)`);
  lines.push(`- [Acceptable Use Policy](${SITE.url}/legal/acceptable-use/)`);
  lines.push(`- [Service Level Agreement](${SITE.url}/legal/sla/)`);
  lines.push(`- [Data Processing Agreement](${SITE.url}/legal/dpa/)`);
  lines.push("");

  lines.push("## Blog posts");
  lines.push("");
  for (const p of POSTS) {
    lines.push(`- [${p.title}](${SITE.url}/blog/${p.slug}/): ${p.excerpt}`);
  }
  lines.push("");

  lines.push("## Optional");
  lines.push("");
  lines.push(`- Status page: ${SITE.status}`);
  lines.push(`- Application: ${SITE.app}`);
  lines.push(`- RSS: ${SITE.url}/blog/rss.xml`);
  lines.push(`- Security: ${SITE.url}/.well-known/security.txt`);

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
