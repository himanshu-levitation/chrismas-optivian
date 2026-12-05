"use client";

/**
 * Smooth, multicolour hero backdrops: one geometry and one palette per page.
 * Procedural canvas 2D, no assets. Slow drift under motion, a single frame
 * under prefers-reduced-motion. Decorative only; the hero's left fade keeps
 * the copy readable on top of it.
 */
import { useEffect, useRef } from "react";

export type BackdropVariant = "fan" | "stack" | "ribbon" | "layers" | "waves";

type RGB = readonly [number, number, number];
const hex = (s: string): RGB => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
const rgba = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const at = (pal: readonly RGB[], t: number): RGB => {
  const x = Math.min(0.9999, Math.max(0, t)) * (pal.length - 1);
  const i = Math.floor(x);
  return mix(pal[i]!, pal[i + 1] ?? pal[i]!, x - i);
};
const dark = (c: RGB, k: number): RGB => [c[0] * k, c[1] * k, c[2] * k];

const PAL: Record<BackdropVariant, readonly RGB[]> = {
  fan: ["#fff200", "#ff8a00", "#ff3d8a", "#8b3dff", "#2b1a7a"].map(hex),
  stack: ["#ff6a3d", "#ff3d8a", "#d04bff", "#6a3dff", "#3524c9", "#171445"].map(hex),
  ribbon: ["#4ade80", "#2dd4bf", "#3b82f6", "#a78bfa", "#f472b6", "#4ade80"].map(hex),
  layers: ["#22082f", "#55145c", "#8e2468", "#c2405f", "#ee7a4a", "#ffb35a"].map(hex),
  waves: ["#0b3b5c", "#0ea5e9", "#14b8a6", "#4ade80", "#d7ff64"].map(hex),
};

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

function rrect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* Home: stripes radiating from the left, hue shifting with distance. */
const fan: Draw = (ctx, w, h, t) => {
  const pal = PAL.fan;
  const ox = w * 0.04, oy = h * 0.58;
  const R = Math.hypot(w, h) * 1.15;
  const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, R);
  g.addColorStop(0, rgba(pal[0]!));
  g.addColorStop(0.16, rgba(pal[1]!));
  g.addColorStop(0.34, rgba(pal[2]!));
  g.addColorStop(0.58, rgba(pal[3]!));
  g.addColorStop(0.8, rgba(pal[4]!, 0.6));
  g.addColorStop(1, "rgba(12,12,11,0)");
  const N = 26, a0 = -1.05, a1 = 0.42, step = (a1 - a0) / N;
  for (let i = 0; i < N; i++) {
    const wob = 0.012 * Math.sin(t * 0.6 + i * 0.7);
    const a = a0 + i * step + wob, b = a + step * 0.82;
    ctx.globalAlpha = i % 2 ? 0.42 : 0.95;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + R * Math.cos(a), oy + R * Math.sin(a));
    ctx.lineTo(ox + R * Math.cos(b), oy + R * Math.sin(b));
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

/* Platform: rounded tiles fanning around one corner, small and warm in front. */
const stack: Draw = (ctx, w, h, t) => {
  const pal = PAL.stack;
  const px = w * 0.6, py = h * 0.8;
  const N = 11;
  for (let i = N - 1; i >= 0; i--) {
    const f = i / (N - 1);
    const s = h * (0.2 + f * 1.05);
    const r = -1.05 + i * 0.16 + 0.04 * Math.sin(t * 0.45 + i * 0.35);
    const c = at(pal, f);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(r);
    const g = ctx.createLinearGradient(0, -s, s, 0);
    g.addColorStop(0, rgba(c));
    g.addColorStop(1, rgba(dark(c, 0.62)));
    ctx.fillStyle = g;
    rrect(ctx, 0, -s, s, s, s * 0.16);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.10)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }
};

/* Agents: a glossy band looping through itself, shaded across its width. */
const ribbon: Draw = (ctx, w, h, t) => {
  const pal = PAL.ribbon;
  const cx = w * 0.73, cy = h * 0.5, A = Math.min(w * 0.3, h * 0.7), rot = -0.2;
  const P = (u: number) => {
    const d = 1 + Math.sin(u) ** 2;
    const x = (A * Math.cos(u)) / d, y = (A * Math.sin(u) * Math.cos(u)) / d;
    return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)] as const;
  };
  const M = 420, TAU = Math.PI * 2;
  for (let k = 0; k < M; k++) {
    const u0 = (k / M) * TAU, u1 = ((k + 2) / M) * TAU;
    const [x0, y0] = P(u0), [x1, y1] = P(u1);
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    // Width breathes along the loop so the band appears to twist.
    const half = h * 0.085 * (0.55 + 0.45 * Math.abs(Math.cos(u0 + t * 0.35)));
    const c = at(pal, (u0 / TAU + t * 0.03) % 1);
    const g = ctx.createLinearGradient(x0 + nx * half, y0 + ny * half, x0 - nx * half, y0 - ny * half);
    g.addColorStop(0, rgba(mix(c, [255, 255, 255], 0.45)));
    g.addColorStop(0.35, rgba(c));
    g.addColorStop(1, rgba(dark(c, 0.3)));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x0 + nx * half, y0 + ny * half);
    ctx.lineTo(x1 + nx * half, y1 + ny * half);
    ctx.lineTo(x1 - nx * half, y1 - ny * half);
    ctx.lineTo(x0 - nx * half, y0 - ny * half);
    ctx.closePath();
    ctx.fill();
  }
};

/* Infrastructure: terraced layers stepping toward the bottom right, warm in front. */
const layers: Draw = (ctx, w, h, t) => {
  const pal = PAL.layers;
  const N = 6;
  for (let k = 0; k < N; k++) {
    const f = k / (N - 1);
    const ys = h * (-0.1 + 0.16 * k) + h * 0.02 * Math.sin(t * 0.5 + k);
    const xe = w * (0.3 + 0.1 * k) + w * 0.015 * Math.cos(t * 0.4 + k * 1.3);
    const c = at(pal, f);
    const g = ctx.createLinearGradient(xe, h, w, ys);
    g.addColorStop(0, rgba(c));
    g.addColorStop(1, rgba(dark(c, 0.55)));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(w + 2, ys);
    ctx.bezierCurveTo(w - w * 0.3, ys + h * 0.05, xe + w * 0.02, h - h * 0.55, xe, h + 2);
    ctx.lineTo(w + 2, h + 2);
    ctx.closePath();
    ctx.fill();
  }
};

/* Templates: flowing bands, cool in the back, bright in front. */
const waves: Draw = (ctx, w, h, t) => {
  const pal = PAL.waves;
  const N = 7;
  for (let k = 0; k < N; k++) {
    const f = k / (N - 1);
    const base = h * (0.28 + 0.1 * k);
    const amp = h * (0.06 + 0.03 * f);
    const c = at(pal, f);
    ctx.fillStyle = rgba(c, 0.92);
    ctx.beginPath();
    ctx.moveTo(-2, h + 2);
    for (let x = -2; x <= w + 2; x += 8) {
      const y = base + amp * Math.sin(x / (w * 0.22) + t * 0.6 + k * 0.9) + amp * 0.5 * Math.sin(x / (w * 0.07) - t * 0.4 + k);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w + 2, h + 2);
    ctx.closePath();
    ctx.fill();
  }
};

const DRAW: Record<BackdropVariant, Draw> = { fan, stack, ribbon, layers, waves };

export default function Backdrop({ variant, className = "backdrop" }: { variant: BackdropVariant; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const draw = DRAW[variant];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 1, h = 1, t = 0, raf = 0, last = 0, visible = true;
    // Grain, generated once.
    const grain = document.createElement("canvas");
    grain.width = grain.height = 160;
    const gctx = grain.getContext("2d");
    if (gctx) {
      const img = gctx.createImageData(160, 160);
      for (let i = 0; i < img.data.length; i += 4) { const v = 200 + Math.random() * 55; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = Math.random() * 255; }
      gctx.putImageData(img, 0, 0);
    }
    const pattern = ctx.createPattern(grain, "repeat");
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = Math.max(1, r.width); h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h, t);
      if (pattern) { ctx.globalAlpha = 0.05; ctx.fillStyle = pattern; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; }
    };
    const loop = (ts: number) => {
      if (visible && ts - last > 33) { t += 0.02; frame(); last = ts; }
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(() => { size(); frame(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e?.isIntersecting ?? true));
    io.observe(canvas);
    size(); frame();
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [variant]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
