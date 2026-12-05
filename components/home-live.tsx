"use client";

import { useEffect, useRef, useState } from "react";

/** A statement that fills in word by word as it scrolls through the viewport. */
export function Reveal({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = text.split(/\s+/);
  const [lit, setLit] = useState(words.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const measure = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.88 - r.top) / (window.innerHeight * 0.5);
      setLit(Math.round(Math.max(0, Math.min(1, p)) * words.length));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(measure);
      }
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [words.length]);

  return (
    <h2 className="h reveal" ref={ref} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className={`w${i < lit ? " on" : ""}`} aria-hidden="true">
          {w}{" "}
        </span>
      ))}
    </h2>
  );
}

/**
 * The first line of the hero headline cycles through what the platform is for.
 * The full, stable sentence stays on the <h1> as its accessible name; this is visual only.
 */
export function Rotator({ phrases }: { phrases: readonly string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % phrases.length), 2600);
    return () => clearInterval(t);
  }, [phrases.length]);

  return (
    <span className="q rot" aria-hidden="true">
      <span key={i} className="rot-word">
        {phrases[i]}
      </span>
    </span>
  );
}
