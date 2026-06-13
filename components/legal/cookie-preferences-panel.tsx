"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "optivian:cookie-consent:v1";

type Choice = "accepted" | "essential-only" | "unset";

function readChoice(): Choice {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return "unset";
    const parsed = JSON.parse(raw) as { choice?: Choice };
    return parsed.choice ?? "unset";
  } catch {
    return "unset";
  }
}

export function CookiePreferencesPanel() {
  const [choice, setChoice] = useState<Choice>("unset");
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    setChoice(readChoice());
  }, []);

  const persist = (next: Choice) => {
    if (next === "unset") return;
    try {
      const ts = new Date().toISOString();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice: next, ts }));
      setChoice(next);
      setSavedAt(ts);
    } catch {
      /* storage unavailable */
    }
  };

  const reset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setChoice("unset");
      setSavedAt(null);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <Row
        title="Essential"
        body="Required for the site to work. Stores your consent choice and any session token if you log in."
        controls={
          <span className="text-[12px] uppercase tracking-[0.14em] text-[var(--color-text-3)] font-semibold px-3 py-1.5 rounded-md border border-white/[0.08]">
            Always on
          </span>
        }
      />
      <Row
        title="Analytics"
        body="Helps us understand how the site is used so we can improve it. Pseudonymised — no advertising identifiers."
        controls={
          <Toggle
            on={choice === "accepted"}
            onLabel="On"
            offLabel="Off"
            onClick={() => persist(choice === "accepted" ? "essential-only" : "accepted")}
          />
        }
      />

      <div className="mt-4 flex gap-3 flex-wrap items-center">
        <button
          onClick={() => persist("accepted")}
          className="px-5 py-2.5 rounded-[9px] text-[13px] font-semibold text-[#0a0d05]"
          style={{
            background: "linear-gradient(180deg,#D7FF64,#A8C73C)",
            boxShadow: "0 8px 20px -8px rgba(168,199,60,.5)",
          }}
        >
          Accept all
        </button>
        <button
          onClick={() => persist("essential-only")}
          className="px-5 py-2.5 rounded-[9px] text-[13px] font-semibold text-[var(--color-text)] bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08]"
        >
          Essential only
        </button>
        <button
          onClick={reset}
          className="px-5 py-2.5 rounded-[9px] text-[13px] font-medium text-[var(--color-text-2)] hover:text-[var(--color-text)]"
        >
          Reset choice
        </button>
      </div>

      {choice !== "unset" ? (
        <p className="text-[12.5px] text-[var(--color-text-3)] mt-1">
          Current choice: <span className="text-[var(--color-text-2)]">{choice}</span>
          {savedAt ? (
            <>
              {" "}
              · saved at{" "}
              <span className="text-[var(--color-text-3)]">{savedAt.replace("T", " ").replace("Z", " UTC")}</span>
            </>
          ) : null}
        </p>
      ) : (
        <p className="text-[12.5px] text-[var(--color-text-3)] mt-1">
          You haven&apos;t made a choice yet. Pick one above.
        </p>
      )}
    </div>
  );
}

function Row({
  title,
  body,
  controls,
}: {
  title: string;
  body: string;
  controls: React.ReactNode;
}) {
  return (
    <div
      className="flex justify-between items-start gap-4 p-5 rounded-[12px]"
      style={{
        background: "rgba(13,15,10,.7)",
        border: "1px solid rgba(255,255,255,.06)",
      }}
    >
      <div className="flex-1">
        <h3 className="text-[14px] font-semibold text-[var(--color-text)] mb-1">{title}</h3>
        <p className="text-[12.5px] text-[var(--color-text-3)] leading-[1.55]">{body}</p>
      </div>
      <div className="flex-none">{controls}</div>
    </div>
  );
}

function Toggle({
  on,
  onClick,
  onLabel,
  offLabel,
}: {
  on: boolean;
  onClick: () => void;
  onLabel: string;
  offLabel: string;
}) {
  return (
    <button
      onClick={onClick}
      role="switch"
      aria-checked={on}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-[12px] font-semibold border transition-colors"
      style={
        on
          ? {
              background: "rgba(168,199,60,.15)",
              borderColor: "rgba(168,199,60,.35)",
              color: "var(--color-lime)",
            }
          : {
              background: "rgba(255,255,255,.03)",
              borderColor: "rgba(255,255,255,.08)",
              color: "var(--color-text-3)",
            }
      }
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          background: on ? "var(--color-lime)" : "var(--color-text-3)",
          boxShadow: on ? "0 0 6px var(--color-lime)" : "none",
        }}
        aria-hidden="true"
      />
      {on ? onLabel : offLabel}
    </button>
  );
}
