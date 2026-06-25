/**
 * Source of truth for the marketing pricing copy.
 *
 * Pricing model (flat fee + usage, Koyeb/Railway-style): each plan is a small
 * flat MONTHLY PLATFORM FEE (Starter ₹400, Pro ₹2,000) that covers the platform
 * — team seats, support, SLA — plus SEPARATE pay-as-you-go usage billed
 * per-second on the rate card below. There is no "included credit"; you pay the
 * fee + exactly what you run. Idle apps cost ~just the fee.
 *
 * NOTE: the apps/api billing engine still implements the older price=included-
 * credit model; aligning it to this flat-fee+usage model is a tracked follow-up.
 * Until then this page advertises the target model ahead of the engine.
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
  /** The flat monthly platform fee, e.g. "₹400", "₹2,000", or "Custom". Usage is
   *  billed SEPARATELY on top (see `per`). */
  readonly price: string;
  /** Suffix after the price, e.g. "/mo + usage". Empty for custom. */
  readonly per: string;
  /** One-line "who it's for". */
  readonly tagline: string;
  /** Trial framing shown above the CTA. Omitted for sales tiers. */
  readonly trial?: string;
  /** Resource caps copy. */
  readonly caps: readonly string[];
  /** What the FLAT FEE includes — team size, support, SLA, etc. (NOT usage). */
  readonly features: readonly string[];
  readonly cta: string;
  readonly ctaHref: string;
  readonly featured: boolean;
  /** Numeric monthly platform fee in INR for JSON-LD Offers. null = custom. */
  readonly priceInr: number | null;
};

/** Benefits every plan ships with — rendered once, below the cards. */
export const PLAN_INCLUDED_EVERYWHERE: readonly string[] = [
  "3 databases + 5 GB database storage",
  "Daily encrypted backups",
  "GST-compliant invoices",
  "UPI Autopay & cards via Razorpay",
  "Custom domains with auto-renewing TLS",
  "Usage metered per-second — you only pay for what runs",
];

export const PLANS: readonly Plan[] = [
  {
    code: "hobby",
    name: "Starter",
    price: "₹400",
    per: "/mo + usage",
    tagline: "Solo developers & side projects.",
    trial: "30-day free trial. No credit card required.",
    caps: ["8 vCPU", "8 GB RAM", "5 GB disk"],
    features: [
      "1 team member",
      "Deploy from Git or a Docker image",
      "Custom domains with auto-renewing TLS",
      "Community support",
    ],
    cta: "Start free trial",
    ctaHref: `${SITE.app}/signup?plan=hobby`,
    featured: false,
    priceInr: 400,
  },
  {
    code: "pro",
    name: "Pro",
    price: "₹2,000",
    per: "/mo + usage",
    tagline: "Teams shipping to production.",
    trial: "30-day free trial. No credit card required.",
    caps: ["24 vCPU", "24 GB RAM", "50 GB disk"],
    features: [
      "Up to 10 team members",
      "Push-to-deploy from private GitHub repos",
      "99.9% uptime SLA",
      "Priority support",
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
    tagline: "Scale, compliance & dedicated capacity.",
    caps: ["Custom vCPU", "Custom RAM", "Custom disk"],
    features: [
      "Unlimited team members",
      "SSO, RBAC & org audit log",
      "Dedicated capacity / BYO server option",
      "Priority support + onboarding",
      "Annual invoicing / PO",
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
 * site. Footnote: metered per-second; you only pay for what runs.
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
  "Metered per-second — you only pay for the resources actually running.";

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
    thenRate: "Additional usage metered per-second",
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
    "Included in every plan. Compute metered per-second — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  "static-sites":
    "Included in every plan. Compute metered per-second — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  "background-workers":
    "Included in every plan. Compute metered per-second — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  "cron-jobs":
    "Included in every plan. Compute metered per-second — ~₹2.30/vCPU-hour, ~₹1.16/GB-hour.",
  postgresql:
    "3 databases + 5 GB storage included on every plan, then ~₹13/GB-month. Daily encrypted backups included.",
  redis:
    "3 databases + 5 GB storage included on every plan, then ~₹13/GB-month. Daily encrypted backups included.",
  "git-deploy":
    "Build minutes at ₹0.50/min; PR previews are billed as usage like any other app.",
  cli: "Free with every account.",
};

/** Real pricing FAQ — replaces the old fake-tier FAQ. */
export const PRICING_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "How does pricing work?",
    a: "Two parts: a small flat plan fee, plus usage. Starter is ₹400/mo, Pro ₹2,000/mo — the fee covers the platform (team seats, support, SLA). On top of that you only pay for what your apps actually run — compute, memory, disk, egress and builds — metered per-second. Idle apps cost next to nothing. Every account starts with a 30-day free trial, no credit card required.",
  },
  {
    q: "Is there a free plan?",
    a: "There's no permanent free tier, but every new account gets a 30-day free trial of the full platform — no credit card required. After the trial you're on Starter (₹400/mo) or Pro (₹2,000/mo) plus per-second usage; an idle app costs essentially just the plan fee.",
  },
  {
    q: "What does \"+ usage\" mean?",
    a: "The plan fee is just the platform. Everything your apps consume — CPU, memory, disk, network egress and build minutes — is metered per-second and billed on top at the rate-card prices below. You pay for exactly what you run: scale to zero and usage drops to zero.",
  },
  {
    q: "How is usage metered?",
    a: "Per-second. Compute is ~₹2.30/vCPU-hour, memory ~₹1.16/GB-hour, disk ~₹13/GB-month, egress ~₹4/GB, and builds ₹0.50/build-minute. You're only billed for the resources actually in use, down to the second.",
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
    a: "You're billed in arrears for usage you've already run, so there's little to refund — but if something goes wrong on our side we'll make it right; reach out and we'll sort it out. SLA service credits are governed by the SLA.",
  },
];
