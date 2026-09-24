"use client";

import { useEffect, useRef } from "react";

/** Ordered (Bayer 4x4) dither of a slow-moving colour field. Decorative only. */
type Variant = "hero" | "post" | "cta" | "platform" | "agents" | "infra" | "templates";
type RGB = readonly [number, number, number];

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
const SPECTRUM: readonly RGB[] = [[255, 242, 0], [255, 138, 0], [255, 72, 120], [190, 70, 255], [70, 120, 255], [40, 220, 230], [12, 12, 11]];
const HORIZON: readonly RGB[] = [[12, 12, 11], [28, 27, 24], [70, 60, 20], [190, 140, 0], [255, 220, 0], [255, 242, 0], [255, 252, 220]];

const VARIANTS: Record<Variant, { palette: readonly RGB[]; pixel: number; seed: number; field: (u: number, v: number, t: number) => number }> = {
  // A slow sheet of light rising from the lower right, like a horizon over a dark globe.
  hero: {
    palette: HORIZON,
    pixel: 4,
    seed: 0,
    field: (u, v, t) => {
      const r = Math.hypot((u - 0.78) * 1.25, v - 1.35);
      const rim = Math.exp(-Math.pow((r - 0.78) * 7, 2));
      const glow = Math.max(0, 1 - r) * 0.9;
      const band = 0.1 * Math.sin(u * 9 - t * 1.6 + v * 3) + 0.06 * Math.sin(u * 17 + t * 2.2);
      return Math.max(0, rim * 0.95 + glow * 0.5 + band * (rim + glow) - 0.02);
    },
  },
  post: {
    palette: SPECTRUM,
    pixel: 3,
    seed: 2,
    field: (u, v, t) => {
      const wave = 0.5 + 0.35 * Math.sin(u * 5 + t * 2);
      return v < wave - 0.18 ? 0.98 : 0.25 + (1 - v) * 0.5 + 0.12 * Math.sin(u * 9 + t * 3);
    },
  },
  cta: { palette: SPECTRUM, pixel: 4, seed: 5, field: (u, v, t) => 0.1 + v * 0.75 + 0.15 * Math.sin(u * 6 + t * 2.5) },
  // A diagonal sheet sweeping up and to the right: a release moving through the pipeline.
  platform: {
    palette: HORIZON,
    pixel: 4,
    seed: 1,
    field: (u, v, t) => {
      const d = u * 0.7 - v * 0.55 + 0.25 + 0.05 * Math.sin(t);
      const band = Math.exp(-Math.pow((d - 0.42) * 6, 2));
      const ripple = 0.08 * Math.sin(u * 22 - t * 3) + 0.05 * Math.sin(v * 14 + t * 2);
      return Math.max(0, band * (0.8 + ripple) + Math.max(0, d - 0.3) * 0.25 - 0.02);
    },
  },
  // Rings radiating from a point at the right: a pulse being watched.
  agents: {
    palette: HORIZON,
    pixel: 4,
    seed: 3,
    field: (u, v, t) => {
      const r = Math.hypot((u - 0.86) * 1.5, (v - 0.5) * 1.1);
      const rings = 0.5 + 0.5 * Math.sin(r * 26 - t * 2.6);
      return Math.max(0, rings * Math.exp(-r * 2.6) * 1.1 - 0.02);
    },
  },
  // A wall of cells lit like a rack, brightness drifting slowly.
  infra: {
    palette: HORIZON,
    pixel: 4,
    seed: 7,
    field: (u, v, t) => {
      const cx = Math.floor(u * 22), cy = Math.floor(v * 11);
      const cell = 0.5 + 0.5 * Math.sin(cx * 1.7 + cy * 2.3 + t * 1.4) * Math.cos(cx * 0.9 - t * 0.7);
      const fall = Math.max(0, (u - 0.3) * 1.3) * (0.45 + 0.55 * v);
      return Math.max(0, cell * fall - 0.02);
    },
  },
  // Horizontal shelves fading in from the right: a catalogue.
  templates: {
    palette: HORIZON,
    pixel: 4,
    seed: 9,
    field: (u, v, t) => {
      const shelf = 0.5 + 0.5 * Math.sin(v * 30 + 0.6 * Math.sin(u * 4 + t));
      const sweep = Math.max(0, u - 0.25) * 1.2 * (0.35 + 0.65 * Math.abs(Math.sin(v * 3 + t * 0.6)));
      return Math.max(0, shelf * sweep - 0.02);
    },
  },
};

export default function Dither({ variant, id }: { variant: Variant; id?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { palette, pixel, seed, field } = VARIANTS[variant];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 1, h = 1, img = ctx.createImageData(1, 1), t = seed, raf = 0, last = 0, visible = true;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.ceil(r.width / pixel));
      h = Math.max(1, Math.ceil(r.height / pixel));
      canvas.width = w;
      canvas.height = h;
      img = ctx.createImageData(w, h);
    };
    const frame = () => {
      const d = img.data;
      const top = palette.length - 1;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const f = Math.min(0.999, Math.max(0, field(x / w, y / h, t))) * top;
          const i = Math.floor(f);
          const threshold = BAYER[(y & 3) * 4 + (x & 3)] ?? 0.5;
          const c = (f - i > threshold ? palette[i + 1] : palette[i]) ?? palette[0]!;
          const k = (y * w + x) * 4;
          d[k] = c[0];
          d[k + 1] = c[1];
          d[k + 2] = c[2];
          d[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    const loop = (ts: number) => {
      if (visible && ts - last > 50) {
        t += 0.012;
        frame();
        last = ts;
      }
      raf = requestAnimationFrame(loop);
    };
    const onResize = () => {
      size();
      frame();
    };
    const io = new IntersectionObserver(([e]) => (visible = e?.isIntersecting ?? true));
    io.observe(canvas);
    size();
    frame();
    addEventListener("resize", onResize);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      io.disconnect();
    };
  }, [variant]);

  return <canvas ref={ref} id={id} aria-hidden="true" />;
}
