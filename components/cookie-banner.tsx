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
        background: "linear-gradient(180deg, rgba(15,17,12,.98), rgba(10,11,8,.98))",
        border: "1px solid rgba(255,255,255,.07)",
        backdropFilter: "saturate(140%) blur(20px)",
        WebkitBackdropFilter: "saturate(140%) blur(20px)",
        boxShadow: "0 30px 70px -20px rgba(0,0,0,.85)",
      }}
    >
      <h3 className="text-[14px] font-semibold text-[var(--color-text)] mb-2">
        Cookies
      </h3>
      <p className="text-[12.5px] text-[var(--color-text-3)] leading-[1.55] mb-4">
        We use essential cookies for the site to work. With your consent, we also use analytics
        cookies to understand how the site is used. You can change this any time on{" "}
        <Link href="/legal/cookie-preferences/" className="text-[var(--color-lime)] hover:text-[var(--color-lime-2)]">
          Cookie Preferences
        </Link>
        .
      </p>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => decide("accepted")}
          className="px-4 py-2 rounded-[9px] text-[12.5px] font-semibold text-[#0a0d05]"
          style={{
            background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
            boxShadow: "0 8px 20px -8px rgba(168,199,60,.5)",
          }}
        >
          Accept all
        </button>
        <button
          onClick={() => decide("essential-only")}
          className="px-4 py-2 rounded-[9px] text-[12.5px] font-semibold text-[var(--color-text)] bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08]"
        >
          Essential only
        </button>
        <Link
          href="/legal/cookie-policy/"
          className="px-4 py-2 rounded-[9px] text-[12.5px] font-medium text-[var(--color-text-2)] hover:text-[var(--color-text)]"
        >
          Learn more
        </Link>
      </div>
    </div>
  );
}
