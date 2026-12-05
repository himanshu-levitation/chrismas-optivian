/**
 * Shared state between the footer game canvas and its one-line readout.
 * The canvas writes only when a value changes, never per frame.
 *
 * The best score is shared by every visitor through /api/leaderboard (see
 * worker/index.ts). Where that API is not running (a plain static preview),
 * the game falls back to a best score kept in this browser only, and says so.
 */
export type Best = { name: string; linkedin: string | null; score: number };
export type FieldState = {
  mode: "auto" | "play";
  autoCaught: number;
  score: number;
  level: number;
  missed: number;
  /** A finished run that did not beat the best, shown briefly. */
  lastRun: number | null;
  /** A finished run that beat the best and is waiting for a name. */
  pending: { score: number; ms: number } | null;
  /** True for a moment after a level-up, so the readout can flash. */
  flash: boolean;
  /** True once this run has passed the standing record. */
  record: boolean;
  /** Counts record breaks, so the banner can replay each time. */
  recordBurst: number;
  best: Best | null;
  /** False when the shared board cannot be reached and the best is local to this browser. */
  shared: boolean;
};

export const MISS_LIMIT = 5;
export const LINKEDIN = /^https:\/\/(?:[a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%]{3,100}\/?$/;
const KEY = "optivian-field-best";
const API = "/api/leaderboard";

let state: FieldState = { mode: "auto", autoCaught: 0, score: 0, level: 1, missed: 0, lastRun: null, pending: null, flash: false, record: false, recordBurst: 0, best: null, shared: true };
const listeners = new Set<() => void>();

function asBest(value: unknown): Best | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  if (typeof v.name !== "string" || typeof v.score !== "number") return null;
  const linkedin = typeof v.linkedin === "string" && LINKEDIN.test(v.linkedin) ? v.linkedin : null;
  return { name: v.name.slice(0, 24), linkedin, score: v.score };
}

function localBest(): Best | null {
  try {
    return asBest(JSON.parse(window.localStorage.getItem(KEY) ?? "null"));
  } catch {
    return null;
  }
}

export const fieldStore = {
  get: () => state,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  set(patch: Partial<FieldState>) {
    const keys = Object.keys(patch) as (keyof FieldState)[];
    if (keys.every((k) => state[k] === patch[k])) return;
    state = { ...state, ...patch };
    listeners.forEach((fn) => fn());
  },
  async loadBest() {
    try {
      const res = await fetch(API, { headers: { Accept: "application/json" } });
      if (!res.ok || !res.headers.get("content-type")?.includes("json")) throw new Error("no board");
      const data = (await res.json()) as { best?: unknown };
      fieldStore.set({ best: asBest(data.best), shared: true });
    } catch {
      fieldStore.set({ best: localBest(), shared: false });
    }
  },
  /** Returns an error sentence to show, or null when the score was saved. */
  async saveBest(name: string, linkedin: string): Promise<string | null> {
    const pending = state.pending;
    if (!pending) return null;
    const clean = name.trim().replace(/\s+/g, " ");
    const link = linkedin.trim();
    if (clean.length < 2) return "Add your name.";
    if (link && !LINKEDIN.test(link)) return "Use a link like https://www.linkedin.com/in/your-name";

    if (!state.shared) {
      const best = { name: clean.slice(0, 24), linkedin: link || null, score: pending.score };
      try {
        window.localStorage.setItem(KEY, JSON.stringify(best));
      } catch {
        // Not remembered across visits, but still shown for this one.
      }
      fieldStore.set({ best, pending: null });
      return null;
    }
    try {
      const res = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: clean, linkedin: link, score: pending.score, ms: pending.ms }) });
      const data = (await res.json()) as { best?: unknown; error?: string };
      if (!res.ok) return data.error ?? "Could not save that. Try again.";
      fieldStore.set({ best: asBest(data.best), pending: null });
      return null;
    } catch {
      return "Could not save that. Try again.";
    }
  },
  dismiss() {
    fieldStore.set({ pending: null });
  },
};
