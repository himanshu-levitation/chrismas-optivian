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
          <span className="text-[12px] uppercase tracking-[0.14em] text-[var(--color-text-2)] font-semibold px-3 py-1.5 rounded-md bg-[var(--color-panel-3)] border border-[var(--color-line-3)]">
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
          className="px-5 py-2.5 rounded-full text-[13px] font-semibold bg-[var(--color-text)] text-[var(--color-bg)] transition-colors duration-[250ms] [transition-timing-function:var(--ease-out-soft)] hover:bg-[var(--color-accent)] [box-shadow:0_10px_24px_-12px_rgba(23,23,27,0.18)]"
        >
          Accept all
        </button>
        <button
          onClick={() => persist("essential-only")}
          className="px-5 py-2.5 rounded-full text-[13px] font-semibold text-[var(--color-text)] bg-[var(--color-panel)] border border-[var(--color-line-3)] transition-colors duration-[250ms] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Essential only
        </button>
        <button
          onClick={reset}
          className="px-5 py-2.5 rounded-full text-[13px] font-medium text-[var(--color-text-2)] hover:text-[var(--color-text)] transition-colors"
        >
          Reset choice
        </button>
      </div>

      {choice !== "unset" ? (
        <p className="text-[12.5px] text-[var(--color-text-2)] mt-1">
          Current choice: <span className="text-[var(--color-text)] font-medium">{choice}</span>
          {savedAt ? (
            <>
              {" "}
              · saved at{" "}
              <span className="text-[var(--color-text-2)]">{savedAt.replace("T", " ").replace("Z", " UTC")}</span>
            </>
          ) : null}
        </p>
      ) : (
        <p className="text-[12.5px] text-[var(--color-text-2)] mt-1">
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
        background: "var(--color-panel)",
        boxShadow: "0 10px 28px -14px rgba(23,23,27,0.10)",
        border: "1px solid var(--color-line)",
      }}
    >
      <div className="flex-1">
        <h3 className="text-[14px] font-semibold text-[var(--color-text)] mb-1">{title}</h3>
        <p className="text-[12.5px] text-[var(--color-text-2)] leading-[1.55]">{body}</p>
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
              background: "var(--color-accent-soft)",
              borderColor: "var(--color-accent-chip)",
              color: "var(--color-accent-deep)",
            }
          : {
              background: "var(--color-panel-3)",
              borderColor: "var(--color-line-3)",
              color: "var(--color-text-2)",
            }
      }
    >
      <span
        className="w-1.5 h-1.5 rounded-full"
        style={{
          background: on ? "var(--color-accent)" : "var(--color-text-2)",
          boxShadow: on ? "0 0 6px rgba(102,68,232,0.45)" : "none",
        }}
        aria-hidden="true"
      />
      {on ? onLabel : offLabel}
    </button>
  );
}
