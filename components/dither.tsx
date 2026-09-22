"use client";

import { useEffect, useRef } from "react";

/** Ordered (Bayer 4x4) dither of a slow-moving colour field. Decorative only. */
type Variant = "hero" | "post" | "cta";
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
