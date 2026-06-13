"use client";

import { useId, useState } from "react";

type Tab = {
  readonly id: string;
  readonly label: string;
  readonly panel: React.ReactNode;
};

/**
 * Accessible tabs that keep EVERY panel in the server-rendered HTML so all
 * prices are crawlable / indexable. The client component only toggles which
 * panel is visible (CSS show/hide via the `hidden` attribute) — it never
 * lazy-fetches tab content on click.
 *
 * Keyboard: arrow keys move between tabs, Home/End jump to first/last,
 * matching the WAI-ARIA tabs pattern. Visual transitions are CSS-only and
 * already respect the site's reduced-motion handling in globals.css.
 */
export function PricingTabs({ tabs }: { tabs: ReadonlyArray<Tab> }) {
  const [active, setActive] = useState(0);
  const baseId = useId();

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      document.getElementById(`${baseId}-tab-${next}`)?.focus();
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Pricing views"
        className="inline-flex p-1 rounded-[12px] gap-1 mb-10"
        style={{
          background: "rgba(13,15,10,.7)",
          border: "1px solid rgba(255,255,255,.06)",
        }}
      >
        {tabs.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="px-4 py-2 rounded-[9px] text-[13px] font-semibold tracking-[-0.005em] transition-colors duration-200"
              style={
                selected
                  ? {
                      background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
                      color: "#0a0d05",
                      boxShadow: "0 6px 18px -6px rgba(168,199,60,.5)",
                    }
                  : { color: "var(--color-text-2)" }
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          id={`${baseId}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${i}`}
          hidden={i !== active}
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
