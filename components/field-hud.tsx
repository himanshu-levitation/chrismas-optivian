"use client";

import { useState, useSyncExternalStore } from "react";
import { PixelIcon } from "@/components/mark";
import { MISS_LIMIT, fieldStore } from "@/lib/field-store";

const serverState = fieldStore.get();

/** The footer game's readout: one line in the copyright row. */
export function FieldHud() {
  const s = useSyncExternalStore(fieldStore.subscribe, fieldStore.get, () => serverState);
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (s.pending !== null) {
    return (
      <form
        className="field-note field-form"
        noValidate
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const problem = await fieldStore.saveBest(name, link);
          setBusy(false);
          setError(problem);
        }}
      >
        <strong>New best: {s.pending.score}.</strong>
        <input value={name} onChange={(e) => { setName(e.target.value); setError(null); }} maxLength={24} placeholder="Your name" aria-label="Your name" autoComplete="name" />
        <input className="wide" value={link} onChange={(e) => { setLink(e.target.value); setError(null); }} maxLength={140} placeholder="LinkedIn profile link" aria-label="Your LinkedIn profile link" inputMode="url" autoComplete="url" />
        <button type="submit" disabled={busy}>
          {busy ? "Saving" : "Save"}
        </button>
        <button type="button" className="quiet" onClick={() => fieldStore.dismiss()}>
          Skip
        </button>
        <span className="field-fine" role={error ? "alert" : undefined}>
          {error ?? (s.shared ? "Your name and link are shown to every visitor." : "Saved on this device only.")}
        </span>
      </form>
    );
  }

  if (s.mode === "play") {
    return (
      <p className={`field-note field-live${s.flash ? " flash" : ""}`}>
        <span>Level {s.level}</span>
        <span>{s.score} caught</span>
        <span>
          {s.missed} of {MISS_LIMIT} missed
        </span>
        {s.record ? <span className="rec">New record</span> : null}
      </p>
    );
  }

  return (
    <p className="field-note">
      {s.lastRun !== null ? `Run over: ${s.lastRun} caught. ` : `The O has caught ${s.autoCaught}. `}
      Point at the field to take over.
    </p>
  );
}

/** The record holder, always on show: before, during and after a run. */
export function FieldLeader() {
  const s = useSyncExternalStore(fieldStore.subscribe, fieldStore.get, () => serverState);
  return (
    <p className="field-leader">
      <PixelIcon name="crown" />
      {s.best ? (
        <>
          <span>{s.shared ? "Record" : "Record on this device"}</span>
          {s.best.linkedin ? (
            <a className="field-champ" href={s.best.linkedin} target="_blank" rel="noopener noreferrer nofollow ugc">
              {s.best.name}
            </a>
          ) : (
            <b>{s.best.name}</b>
          )}
          <span>{s.best.score}</span>
        </>
      ) : (
        <span>No record yet. Set one.</span>
      )}
    </p>
  );
}

/** A banner across the field at the moment the standing record falls. */
export function FieldBanner() {
  const s = useSyncExternalStore(fieldStore.subscribe, fieldStore.get, () => serverState);
  if (s.recordBurst === 0) return null;
  return (
    <p key={s.recordBurst} className="record-banner" role="status">
      New record
    </p>
  );
}
