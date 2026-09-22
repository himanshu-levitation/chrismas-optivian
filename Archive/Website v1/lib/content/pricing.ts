/**
 * Mirrors the platform billing catalog (apps/api/src/modules/billing/plans.ts).
 * Keep in sync — diverging copy = customer sees a different price than they're
 * charged.
 *
 * Pricing model (Railway-style): each plan's monthly base price is ALSO the
 * included usage credit. Usage beyond that credit is billed pay-as-you-go,
 * metered per-second. The included plan credit always applies first.
 *
 * Raw per-unit rates come straight from the platform plan catalog
 * (₹/vCPU-min, ₹/MB-min, ₹/GB-min, ₹/MB-egress). The human-friendly units
 * shown on the site are derived from those raw rates — do NOT invent new
 * magic numbers; add them here and point the UI at this module.
 */

import { SITE } from "@/lib/site";

export type PlanCode = "hobby" | "pro" | "business";

export type Plan = {
  readonly code: PlanCode;
  readonly name: string;
  /** Display price, e.g. "₹0", "₹500", or "Custom". */
  readonly price: string;
  /** Suffix after the price, e.g. "/mo". Empty for custom. */
  readonly per: string;
  /** One-line "who it's for". */
  readonly tagline: string;
  /** The included usage credit line (Railway model). */
  readonly includedCredit: string;
  /** Trial framing shown above the CTA (Railway-style). Omitted for sales tiers. */
  readonly trial?: string;
  /** Resource caps copy. */
  readonly caps: readonly string[];
  /** Headline feature bullets unique to / emphasised on this plan. */
  readonly features: readonly string[];
  readonly cta: string;
  readonly ctaHref: string;
  readonly featured: boolean;
  /** Numeric monthly price in INR for JSON-LD Offers. null = custom (no Offer). */
  readonly priceInr: number | null;
};

/** Benefits every plan ships with — rendered once, below the cards. */
export const PLAN_INCLUDED_EVERYWHERE: readonly string[] = [
  "3 databases + 5 GB database storage",
  "Daily encrypted backups",
  "GST-compliant invoices",
  "UPI Autopay & cards via Razorpay",
  "Custom domains with auto-renewing TLS",
  "Pay-as-you-go metering beyond your included credit",
];

export const PLANS: readonly Plan[] = [
  {
    code: "hobby",
    name: "Hobby",
    price: "₹500",
    per: "/mo",
    tagline: "Getting started & small apps.",
    includedCredit: "₹500 of usage included",
    trial: "Start with a 30-day free trial, then ₹500/mo. No credit card required.",
    caps: ["8 vCPU", "8 GB RAM", "5 GB disk"],
    features: [
      "₹500 of metered usage included",
      "Custom domain with auto-renewing TLS",
      "Build from a public Git repo or Docker image",
    ],
    cta: "Start free trial",
    ctaHref: `${SITE.app}/signup?plan=hobby`,
    featured: false,
    priceInr: 500,
  },
  {
    code: "pro",
    name: "Pro",
    price: "₹2,000",
    per: "/mo",
    tagline: "Production apps & teams.",
    includedCredit: "₹2,000 of usage included",
    trial: "Start with a 30-day free trial, then ₹2,000/mo. No credit card required.",
    caps: ["24 vCPU", "24 GB RAM", "50 GB disk"],
    features: [
      "₹2,000 of metered usage included",
      "Push-to-deploy from private GitHub repos",
      "Priority Razorpay UPI / cards",
      "GST-compliant invoices",
    ],
    cta: "Start free trial",
    ctaHref: `${SITE.app}/signup?plan=pro`,
    featured: true,
    priceInr: 2000,
  },
  {
    code: "business",
    name: "Business",
    price: "Custom",
    per: "",
    tagline: "Custom limits, priority support.",
    includedCredit: "Custom usage allowance",
    caps: ["Custom vCPU", "Custom RAM", "Custom disk"],
    features: [
      "Unlimited projects & environment variables",
      "Custom resource limits (BYO server option)",
      "Org-level audit log + role-based access",
      "Priority support",
      "Invoicing / PO & annual GST invoices",
    ],
    cta: "Contact sales",
    ctaHref: `mailto:${SITE.salesEmail}`,
    featured: false,
    priceInr: null,
  },
];

/**
 * Pay-as-you-go rate card. `raw` is the authoritative per-minute / per-MB rate
 * from the platform; `display` is the human-friendly derived unit shown on the
 * site. Footnote: metered per-second, included plan credit applies first.
 */
export type RateRow = {
  readonly label: string;
  readonly display: string;
  readonly raw: string;
  readonly note?: string;
};

export const PAYG_RATES: readonly RateRow[] = [
  {
    label: "Compute",
    display: "~₹2.30 / vCPU-hour",
    raw: "₹0.0384 / vCPU-minute",
  },
  {
    label: "Memory",
    display: "~₹1.16 / GB-hour",
    raw: "₹0.0000188 / MB-minute",
  },
  {
    label: "Disk",
    display: "~₹13 / GB-month",
    raw: "₹0.000299 / GB-minute",
  },
  {
    label: "Egress",
    display: "~₹4 / GB egress",
    raw: "₹0.00405 / MB",
  },
  {
    label: "Build",
    display: "₹0.50 / build-minute",
    raw: "₹0.50 / build-minute",
  },
];

export const PAYG_FOOTNOTE =
  "Metered per-second. Included plan credit applies first.";

/** Add-ons / included grants — what every plan ships with, billed honestly. */
export type AddOn = {
  readonly title: string;
  readonly included: string;
  readonly thenRate: string;
};

export const ADD_ONS: readonly AddOn[] = [
  {
    title: "Databases",
    included: "3 databases included on every plan",
    thenRate: "Additional usage metered per-second from your credit",
  },
  {
    title: "Database storage",
    included: "5 GB included on every plan",
    thenRate: "~₹13 / GB-month beyond the included storage",
  },
  {
    title: "Build minutes",
    included: "Builds run on shared CI",
    thenRate: "₹0.50 / build-minute",
  },
  {
    title: "Backups",
    included: "Daily encrypted backups included",
    thenRate: "No extra charge",
  },
];

/**
 * Per-product pricing snippets, keyed by product slug. Rendered as a compact
 * "Pricing" block on each product detail page. All numbers trace back to the
 * plan / rate constants above — no new magic numbers.
 */
export const PRODUCT_PRICING: Readonly<Record<string, string>> = {
  "web-services":
    "Included in every plan. Compute metered per-second from your usage credit — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  "static-sites":
    "Included in every plan. Compute metered per-second from your usage credit — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  "background-workers":
    "Included in every plan. Compute metered per-second from your usage credit — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  "cron-jobs":
    "Included in every plan. Compute metered per-second from your usage credit — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  postgresql:
    "3 databases + 5 GB storage included on every plan, then ~₹13/GB-month. Daily encrypted backups included.",
  redis:
    "3 databases + 5 GB storage included on every plan, then ~₹13/GB-month. Daily encrypted backups included.",
  "git-deploy":
    "Build minutes at ₹0.50/min; PR previews use your usage credit.",
  cli: "Free with every account.",
};

/** Real pricing FAQ — replaces the old fake-tier FAQ. */
export const PRICING_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "How does pricing work?",
    a: "Every account starts with a 30-day free trial — no credit card required. After that, each plan has a flat monthly price that is also your included usage credit: Hobby ₹500, Pro ₹2,000. You run apps, databases, builds and egress against that credit, metered per-second; go beyond it and the extra usage is billed pay-as-you-go at the rate-card prices.",
  },
  {
    q: "Is there a free plan?",
    a: "There's no permanent free tier, but every new account gets a 30-day free trial of the full platform — no credit card required. When the trial ends, you continue on Hobby (₹500/mo) or Pro (₹2,000/mo), each with that amount of usage included, and only pay more if you go beyond it.",
  },
  {
    q: "What happens if I use more than my included credit?",
    a: "By default, services pause when you exhaust your credit and have no payment method on file — so you never get a surprise bill. Add a payment method (UPI Autopay or card) and overage is metered per-second and added to your monthly invoice. You stay in control.",
  },
  {
    q: "How is usage metered?",
    a: "Per-second. Compute is ~₹2.30/vCPU-hour, memory ~₹1.16/GB-hour, disk ~₹13/GB-month, egress ~₹4/GB, and builds ₹0.50/build-minute. Your included plan credit is always applied first before anything is charged.",
  },
  {
    q: "Do prices include GST?",
    a: "Indian customers are billed in INR with 18% GST shown as a separate line on a GST-compliant invoice (sequential numbering, HSN code). The plan and usage prices on this page are exclusive of GST.",
  },
  {
    q: "Which payment methods are supported?",
    a: "UPI with Autopay for recurring charges, plus debit and credit cards via Razorpay e-mandate. Business customers can arrange invoicing / PO.",
  },
  {
    q: "What about databases and backups?",
    a: "Every plan includes 3 databases and 5 GB of database storage, with daily encrypted backups at no extra charge. Storage beyond the included 5 GB is metered at ~₹13/GB-month.",
  },
  {
    q: "Can I get a refund?",
    a: "Unused prepaid plan credit is generally non-refundable, but if something goes wrong on our side we'll make it right — reach out and we'll sort it out. SLA service credits are governed by the SLA.",
  },
];
