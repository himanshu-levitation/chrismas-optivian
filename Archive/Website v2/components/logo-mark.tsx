"use client";

import { useEffect, useRef, useState } from "react";

// 7x7 "Iris" mark: a pixel O with one lit pupil (the agent that watches your app).
const RING = ["..XXX..", ".XXXXX.", "XX...XX", "XX...XX", "XX...XX", ".XXXXX.", "..XXX.."];
const CELLS = RING.flatMap((row, y) => [...row].flatMap((c, x) => (c === "X" ? [[x, y] as const] : [])));
const GLANCES = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1], [0, 0]] as const;

export default function LogoMark({ size = 20, animated = true }: { size?: number; animated?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [look, setLook] = useState<readonly [number, number]>([0, 0]);
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (!animated || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const later = (fn: () => void, ms: number) => {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
      return t;
    };
    let idle: ReturnType<typeof setTimeout> | undefined;
    const wander = () => {
      idle = later(() => {
        setLook(GLANCES[Math.floor(Math.random() * GLANCES.length)] ?? [0, 0]);
        later(() => setLook([0, 0]), 900);
        wander();
      }, 1800 + Math.random() * 1800);
    };
    const blinkLoop = () =>
      later(() => {
        setBlink(true);
        later(() => {
          setBlink(false);
          blinkLoop();
        }, 140);
      }, 3500 + Math.random() * 3500);
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      if (idle) clearTimeout(idle);
      const q = (v: number) => (Math.abs(v) < 24 ? 0 : Math.sign(v));
      setLook([q(e.clientX - (r.left + r.width / 2)), q(e.clientY - (r.top + r.height / 2))]);
      wander();
    };
    wander();
    blinkLoop();
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      removeEventListener("pointermove", onMove);
      timers.forEach(clearTimeout);
    };
  }, [animated]);

  return (
    <svg ref={ref} width={size} height={size} viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="var(--fg)" />
      ))}
      <rect
        x={3 + look[0]}
        y={3 + look[1]}
        width={1}
        height={1}
        fill="var(--accent)"
        opacity={blink ? 0 : 1}
      />
    </svg>
  );
}
