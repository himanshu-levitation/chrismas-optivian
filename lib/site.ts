/**
 * Site-wide constants. Set NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_APP_URL and the
 * whole site re-domains (metadata, sitemap, CTAs, emails).
 *
 * optivian.app is reserved for customers' app domains. The dashboard lives at
 * APP_URL, never on optivian.app.
 */
function trimTrailingSlash(value: string): string {
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

const SITE_URL = trimTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL ?? "https://optivian.cloud");
const APP_URL = trimTrailingSlash(process.env.NEXT_PUBLIC_APP_URL ?? "https://app.optivian.cloud");
const DOMAIN = new URL(SITE_URL).hostname;
const email = (role: string) => `${role}@${DOMAIN}`;

/** The legal entity behind the Optivian brand. Supplied by the founder on 16 November 2026. */
export const LEGAL = {
  name: "Levitation Infotech LLP",
  llpin: "ABA-5015",
  gstin: "09AAJFL9348M1ZG",
  street: "38 A, E4, Udyog Vihar, Sector 82",
  city: "Noida",
  region: "Uttar Pradesh",
  postalCode: "201304",
  country: "India",
} as const;

export const SITE = {
  name: "Optivian",
  url: SITE_URL,
  domain: DOMAIN,
  /** The one sentence. Do not paraphrase it (docs/design/content-guidelines.md §1). */
  title: "Optivian: your whole backend, one platform",
  description:
    "One platform for your whole backend: compute, database, cache, queue, storage and monitoring, deployed with one git push.",
  signupUrl: `${APP_URL}/signup`,
  loginUrl: `${APP_URL}/login`,
  statusUrl: process.env.NEXT_PUBLIC_STATUS_URL ?? `https://status.${DOMAIN}`,
  mcpUrl: `https://api.${DOMAIN}/mcp`,
  pluginMarketplaceUrl: `https://api.${DOMAIN}/claude-code/marketplace.json`,
  cliPackage: "@optivian/cli",
  contactEmail: email("hello"),
  supportEmail: email("support"),
  securityEmail: email("security"),
  legalEmail: email("legal"),
  privacyEmail: email("privacy"),
  abuseEmail: email("abuse"),
  apiHost: `api.${DOMAIN}`,
  appHost: new URL(APP_URL).hostname,
  /** The primary call to action, used by every button that starts a signup. */
  cta: "Deploy your first app",
} as const;

/** Header navigation: real pages only. */
export const NAV = [
  { label: "Platform", href: "/platform/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Guides", href: "/deploy/" },
  { label: "Docs", href: "/docs/" },
  { label: "Changelog", href: "/changelog/" },
] as const;
