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

export const SITE = {
  name: "Optivian",
  url: SITE_URL,
  domain: DOMAIN,
  title: "Optivian Cloud",
  description: "A cloud platform on our own bare metal, operated by agents.",
  signupUrl: `${APP_URL}/signup`,
  loginUrl: `${APP_URL}/login`,
  statusUrl: process.env.NEXT_PUBLIC_STATUS_URL ?? `https://status.${DOMAIN}`,
  contactEmail: email("hello"),
  supportEmail: email("support"),
  securityEmail: email("security"),
  legalEmail: email("legal"),
  privacyEmail: email("privacy"),
  abuseEmail: email("abuse"),
  apiHost: `api.${DOMAIN}`,
  appHost: new URL(APP_URL).hostname,
} as const;

/** Header navigation: real pages only, no in-page anchors. */
export const NAV = [
  { label: "Platform", href: "/platform/" },
  { label: "Templates", href: "/templates/" },
  { label: "Agents", href: "/agents/" },
  { label: "Infrastructure", href: "/infrastructure/" },
  { label: "Changelog", href: "/changelog/" },
  { label: "Docs", href: "/docs/" },
] as const;
