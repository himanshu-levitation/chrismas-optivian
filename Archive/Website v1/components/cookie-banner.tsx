"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "optivian:cookie-consent:v1";

type Consent = "accepted" | "essential-only";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (choice: Consent) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, ts: new Date().toISOString() }),
      );
    } catch {
      /* storage blocked — accept-only by default */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 max-w-[480px] mx-auto z-[80] rounded-[14px] p-5"
      style={{
        background: "var(--color-panel)",
        border: "1px solid var(--color-line)",
        backdropFilter: "saturate(140%) blur(20px)",
        WebkitBackdropFilter: "saturate(140%) blur(20px)",
        boxShadow: "0 24px 56px -16px rgba(23,23,27,0.18)",
      }}
    >
      <h3 className="text-[14px] font-semibold text-[var(--color-text)] mb-2">
        Cookies
      </h3>
      <p className="text-[12.5px] text-[var(--color-text-2)] leading-[1.55] mb-4">
        We use essential cookies for the site to work. With your consent, we also use analytics
        cookies to understand how the site is used. You can change this any time on{" "}
        <Link
          href="/legal/cookie-preferences/"
          className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)] transition-colors"
        >
          Cookie Preferences
        </Link>
        .
      </p>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => decide("accepted")}
          className="px-4 py-2 rounded-full text-[12.5px] font-semibold bg-[var(--color-text)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] transition-colors [box-shadow:0_10px_24px_-12px_rgba(23,23,27,0.18)]"
        >
          Accept all
        </button>
        <button
          onClick={() => decide("essential-only")}
          className="px-4 py-2 rounded-full text-[12.5px] font-semibold text-[var(--color-text)] bg-[var(--color-panel)] border border-[var(--color-line-3)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
        >
          Essential only
        </button>
        <Link
          href="/legal/cookie-policy/"
          className="px-4 py-2 rounded-full text-[12.5px] font-medium text-[var(--color-text-2)] hover:text-[var(--color-text)] transition-colors"
        >
          Learn more
        </Link>
      </div>
    </div>
  );
}
