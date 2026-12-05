"use client";

import { useEffect, useRef } from "react";

/**
 * The pixel landscape. Three uses of one drawing routine:
 *  - "hero": hills with the Optivian mark keeping watch on top (home page)
 *  - "band": a low strip of dithered ground along the bottom of an inner-page hero
 *  - "foot": the dark ground behind the giant wordmark in the footer
 * Decorative only: hidden from assistive tech, static under reduced motion.
 */
const B = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
] as const;
const RING = ["..XXX..", ".XXXXX.", "XX...XX", "XX...XX", "XX...XX", ".XXXXX.", "..XXX.."];
const INK = "#131413";
const SIGNAL = "#FFF200";
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};
const bayer = (i: number, j: number) => B[j & 7]?.[i & 7] ?? 0;

type Variant = "hero" | "band" | "foot";

function paint(cv: HTMLCanvasElement, variant: Variant, look: number) {
  const ctx = cv.getContext("2d");
  const W = cv.clientWidth;
  const H = cv.clientHeight;
  if (!ctx || !W || !H) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * dpr;
  cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const small = W < 700;
  const c = small ? 4 : 5;
  const cols = Math.ceil(W / c);
  const rows = Math.ceil(H / c);

  if (variant !== "hero") {
    const foot = variant === "foot";
    for (let i = 0; i < cols; i++) {
      const x = i * c + c / 2;
      const edge = H * (foot ? 0.3 : 0.38) + H * 0.12 * Math.sin(x / 330 + 2.2) + H * 0.05 * Math.sin(x / 97) - Math.floor(hash(i * 5.3) * 3) * c;
      for (let j = Math.max(0, Math.floor(edge / c)); j < rows; j++) {
        const y = j * c + c / 2;
        const d = (foot ? 0.08 : 0.1) + (foot ? 0.5 : 0.62) * Math.min(1, (y - edge) / (H * 0.6));
        if (d * 64 > bayer(i, j)) {
          ctx.fillStyle = hash(i * 13.3 + j * 7.9) > 0.992 ? SIGNAL : foot ? "#30312F" : INK;
          ctx.fillRect(i * c, j * c, c, c);
        }
      }
    }
    return;
  }

  let base = small ? 120 : 140;
  let peak = small ? 90 : Math.min(190, H * 0.18);
  const cx = W * 0.5;
  const spread = W * (small ? 0.34 : 0.22);
  const m = small ? 1 : 2;
  const size = 7 * m * c;
  // When the layout stacks, the hill has to stay below the content above it.
  // The strip of text at the bottom sits on solid ground, however many lines it wraps to.
  const label = cv.parentElement?.querySelector(".hero-foot > *");
  const solid = label ? label.getBoundingClientRect().top - cv.getBoundingClientRect().top - 26 : H - 120;
  base = Math.max(base, H - solid + 34);
  const grid = cv.parentElement?.querySelector(".hero-grid");
  if (grid && W <= 1020) {
    const room = H - (grid.getBoundingClientRect().bottom - cv.getBoundingClientRect().top) - 24;
    peak = Math.max(0, Math.min(peak, room - base - size - 36));
  }
  const near = (x: number) => H - (base + peak * Math.exp(-(((x - cx) / spread) ** 2)) + 22 * Math.sin(x / 190 + 1.3) + 10 * Math.sin(x / 61));
  const far = (x: number) => H - (base + 90 + 50 * Math.sin(x / 420 + 4.1) + 28 * Math.sin(x / 170 + 0.6));

  const mx = Math.round((cx - size / 2) / c) * c;
  const my = Math.round((near(cx) - size + c) / c) * c;
  const glow = ctx.createRadialGradient(mx + size / 2, my + size / 2, 0, mx + size / 2, my + size / 2, small ? 150 : 260);
  glow.addColorStop(0, "rgba(255,242,0,.55)");
  glow.addColorStop(0.45, "rgba(255,242,0,.16)");
  glow.addColorStop(1, "rgba(255,242,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < cols; i++) {
    const x = i * c + c / 2;
    const eN = near(x) - Math.floor(hash(i * 3.7) * 4) * c;
    const eF = far(x) - Math.floor(hash(i * 9.1) * 2) * c;
    for (let j = Math.max(0, Math.floor(Math.min(eN, eF) / c)); j < rows; j++) {
      const y = j * c + c / 2;
      let d = 0;
      if (y > eF) d = 0.16 + 0.2 * Math.min(1, (y - eF) / 160);
      if (y > eN) d = 0.56 + 0.44 * Math.min(1, (y - eN) / 150);
      d = Math.max(d, Math.min(1, (y - (solid - 80)) / 80));
      if (d * 64 > bayer(i, j)) {
        const flower = y > eN && y < eN + 70 && y < solid - 80 && hash(i * 13.3 + j * 7.9) > 0.985;
        ctx.fillStyle = flower ? SIGNAL : INK;
        ctx.fillRect(i * c, j * c, c, c);
      }
    }
  }

  const u = m * c;
  ctx.fillStyle = "#F1F1EF";
  ctx.fillRect(mx + 2 * u, my + 2 * u, 3 * u, 3 * u);
  ctx.fillStyle = INK;
  RING.forEach((row, ry) => {
    for (let rx = 0; rx < 7; rx++) if (row[rx] === "X") ctx.fillRect(mx + rx * u, my + ry * u, u, u);
  });
  ctx.fillRect(mx + (3 + look) * u, my + 3 * u, u, u);
  ctx.fillStyle = SIGNAL;
  ctx.fillRect(mx + (3 + look) * u + 1, my + 3 * u + 1, u - 2, u - 2);
}

export function Land({ variant }: { variant: Variant }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let look = 0;
    const draw = () => paint(cv, variant, look);
    draw();
    let t: ReturnType<typeof setTimeout> | undefined;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(draw, 120);
    };
    window.addEventListener("resize", onResize);
    void document.fonts?.ready.then(draw);

    let glance: ReturnType<typeof setInterval> | undefined;
    let back: ReturnType<typeof setTimeout> | undefined;
    if (variant === "hero" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      glance = setInterval(() => {
        look = [-1, 1, 0][Math.floor(Math.random() * 3)] ?? 0;
        draw();
        back = setTimeout(() => {
          look = 0;
          draw();
        }, 900);
      }, 3600);
    }
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(t);
      clearTimeout(back);
      if (glance) clearInterval(glance);
    };
  }, [variant]);

  return <canvas ref={ref} className={variant === "hero" ? "terrain" : variant === "band" ? "terrain-band" : undefined} aria-hidden="true" />;
}
