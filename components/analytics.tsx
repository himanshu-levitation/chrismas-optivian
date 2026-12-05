"use client";

/**
 * Product analytics for the marketing site (platform repo ADR 0072).
 *
 * No cookie and no storage: the session lives in page memory only
 * (`persistence: "memory"`), so nothing is written to the visitor's device,
 * the privacy policy's "no tracking cookies" stays true and there is no
 * consent banner. It survives client-side navigation and ends with the tab,
 * so a returning visitor counts as a new one.
 *
 * What it records: pageviews and page leaves, clicks (autocapture, which also
 * feeds heatmaps), web vitals, session replay (every input masked), and
 * `cta_clicked` for every link into the dashboard.
 *
 * Attribution: the first page's UTM parameters and external referrer are held
 * in module memory (it survives client-side navigation, nothing is stored) and
 * forwarded onto the signup/login link when it is clicked, so the dashboard can
 * record where a signup came from.
 *
 * Event names are copied from the platform repo's
 * packages/contracts/src/analytics.ts (MARKETING_EVENTS) — change both.
 */
import { useEffect } from "react";
import posthog from "posthog-js";
import { SITE } from "@/lib/site";

const TOKEN = process.env.NEXT_PUBLIC_POSTHOG_TOKEN ?? "";
const CTA_CLICKED = "cta_clicked";
const FORWARDED = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "li_fat_id", "ref"];

/** First-touch attribution for this tab. Memory only. */
let firstTouch: Record<string, string> | null = null;

function captureFirstTouch(): Record<string, string> {
  if (firstTouch) return firstTouch;
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const key of FORWARDED) {
    const v = params.get(key);
    if (v) out[key] = v.slice(0, 200);
  }
  try {
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    if (ref && ref !== window.location.hostname) out.ref_domain = ref;
  } catch {
    // An unparseable referrer is simply not recorded.
  }
  out.landing_path = window.location.pathname;
  firstTouch = out;
  return out;
}

function placementOf(el: Element): string {
  const tagged = el.closest<HTMLElement>("[data-cta]");
  if (tagged?.dataset.cta) return tagged.dataset.cta;
  if (el.closest("header, nav")) return "nav";
  if (el.closest("footer")) return "footer";
  if (window.location.pathname.startsWith("/pricing")) return "pricing";
  const sections = Array.from(document.querySelectorAll("main section"));
  const own = el.closest("main section");
  if (own && own === sections[0]) return "hero";
  if (own && own === sections[sections.length - 1]) return "closing";
  return "inline";
}

function onClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
  if (!target) return;
  let url: URL;
  try {
    url = new URL(target.href);
  } catch {
    return;
  }
  if (url.hostname !== SITE.appHost) return;

  const placement = placementOf(target);
  const kind = url.pathname.startsWith("/login") ? "login" : url.pathname.startsWith("/signup") ? "signup" : "app";
  const touch = captureFirstTouch();

  // Hand attribution to the dashboard. Existing params on the link win.
  for (const [k, v] of Object.entries(touch)) {
    if (k === "landing_path" || k === "ref_domain") continue;
    if (!url.searchParams.has(k)) url.searchParams.set(k, v);
  }
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", touch.ref_domain ?? "optivian.cloud");
  if (!url.searchParams.has("utm_medium")) url.searchParams.set("utm_medium", touch.ref_domain ? "referral" : "website");
  if (!url.searchParams.has("utm_content")) url.searchParams.set("utm_content", placement);
  target.href = url.toString();

  posthog.capture(CTA_CLICKED, {
    placement,
    cta_kind: kind,
    cta_text: (target.textContent ?? "").trim().slice(0, 60),
    page_path: window.location.pathname,
    first_touch_source: touch.utm_source ?? touch.ref_domain ?? "direct",
    first_touch_campaign: touch.utm_campaign ?? null,
    first_touch_landing: touch.landing_path,
  });
}

export function Analytics() {
  useEffect(() => {
    if (!TOKEN || posthog.__loaded) return;
    captureFirstTouch();
    posthog.init(TOKEN, {
      api_host: "/ingest",
      ui_host: "https://eu.posthog.com",
      defaults: "2026-08-30",
      persistence: "memory",
      person_profiles: "never",
      capture_pageview: "history_change",
      capture_pageleave: true,
      capture_performance: { web_vitals: true },
      capture_dead_clicks: true,
      session_recording: { maskAllInputs: true, recordCrossOriginIframes: false },
      disable_surveys: true,
      // The chat widget keeps state in localStorage; this site stores nothing.
      disable_conversations: true,
    });
    posthog.register({ site: "marketing" });
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
