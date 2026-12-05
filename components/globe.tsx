"use client";

import { useEffect, useRef } from "react";

/**
 * A rotating pixel globe with traffic moving between points. Drawn on a canvas
 * in the same square-pixel language as the logo and the landscape.
 * Decorative: the points are not real locations and carry no labels.
 * Pauses when off screen; draws one still frame under reduced motion.
 */
// Coarse land mask: 18 rows of 10 degrees latitude (north to south), 36 columns of 10 degrees longitude from 180W.
const MASK = [
  "........XXX.XXXX...........XX.......",
  "XXXXXXXXXXXX.XXX...XXXXXXXXXXXXXXXXX",
  "..XXXXXXX.XXX...XX.XXXXXXXXXXXXXXXX.",
  ".....XXXXXXXX.....XXXXXXXXXXXXXXXX..",
  "......XXXXXX.....X.XXXXXXXXXXXXXX...",
  ".......XXXX......XXXXXXXXXXXXXX.....",
  ".......XX.X.....XXXXXXXX.XX.XX......",
  ".........X.XX....XXXXXX..X..X.X.....",
  "..........XXXX.....XXXX.....XXXX....",
  "..........XXXXX....XXXX.......XXX...",
  "...........XXXX....XXXX......XXXXX..",
  "...........XX......XX........XXXXX..",
  "...........X....................X..X",
  "...........X........................",
  "....................................",
  "...........XX.......................",
  "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
];
const NODES: [number, number][] = [[37, -122], [41, -74], [51, 0], [50, 9], [19, 73], [1, 104], [35, 139], [-33, 151], [-23, -46], [25, 55]];
const ROUTES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 9], [9, 4], [4, 5], [5, 6], [5, 7], [1, 8], [2, 8], [0, 6], [3, 4]];
const INK = "#131413";
const SIGNAL = "#FFF200";
const RAD = Math.PI / 180;
const TILT = 20 * RAD;
type V = [number, number, number];

const toVec = (lat: number, lon: number): V => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const isLand = (lat: number, lon: number) => MASK[Math.min(17, Math.floor((90 - lat) / 10))]?.[Math.min(35, Math.floor((lon + 180) / 10))] === "X";

// Sample points spread evenly over the sphere, computed once.
const POINTS: { v: V; land: boolean }[] = [];
for (let lat = -86; lat <= 86; lat += 4) {
  const n = Math.max(1, Math.round(90 * Math.cos(lat * RAD)));
  for (let i = 0; i < n; i++) {
    const lon = -180 + (360 * i) / n;
    POINTS.push({ v: toVec(lat, lon), land: isLand(lat, lon) });
  }
}
const NODE_V = NODES.map(([lat, lon]) => toVec(lat, lon));

function slerp(a: V, b: V, u: number): V {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const th = Math.acos(dot);
  if (th < 1e-4) return a;
  const s = Math.sin(th);
  const p = Math.sin((1 - u) * th) / s;
  const q = Math.sin(u * th) / s;
  return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
}

function paint(cv: HTMLCanvasElement, time: number) {
  const ctx = cv.getContext("2d");
  const size = cv.clientWidth;
  if (!ctx || !size) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== size * dpr) {
    cv.width = size * dpr;
    cv.height = size * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);
  const R = size * 0.42;
  const cx = size / 2;
  const cy = size / 2;
  const rot = time * 0.00011;
  const cr = Math.cos(rot);
  const sr = Math.sin(rot);
  const ct = Math.cos(TILT);
  const st = Math.sin(TILT);
  // Rotate about the vertical axis, then tilt toward the viewer. Returns [x, y, depth].
  const project = (v: V, lift = 1): V => {
    const x = (v[0] * cr + v[2] * sr) * lift;
    const z = (-v[0] * sr + v[2] * cr) * lift;
    const y = v[1] * lift;
    return [x, y * ct - z * st, y * st + z * ct];
  };
  const square = (x: number, y: number, s: number) => ctx.fillRect(Math.round(cx + x * R - s / 2), Math.round(cy - y * R - s / 2), Math.ceil(s), Math.ceil(s));

  ctx.fillStyle = "#F8F8F6";
  ctx.beginPath();
  ctx.arc(cx, cy, R + 2, 0, Math.PI * 2);
  ctx.fill();

  const unit = Math.max(2, size / 150);
  for (const pt of POINTS) {
    const [x, y, z] = project(pt.v);
    if (z <= 0) continue;
    ctx.fillStyle = pt.land ? INK : "rgba(19,20,19,.16)";
    square(x, y, pt.land ? unit * (0.75 + 0.45 * z) : unit * 0.5);
  }

  const shown = (p: V) => p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;
  ROUTES.forEach(([a, b], r) => {
    const va = NODE_V[a];
    const vb = NODE_V[b];
    if (!va || !vb) return;
    const arc = (u: number) => project(slerp(va, vb, u), 1 + 0.26 * Math.sin(Math.PI * u));
    ctx.fillStyle = "rgba(19,20,19,.28)";
    for (let k = 1; k < 30; k++) {
      const p = arc(k / 30);
      if (shown(p)) square(p[0], p[1], unit * 0.55);
    }
    // One packet per route, each on its own beat.
    const t = (time * 0.00022 + r * 0.137) % 1.5;
    if (t <= 1) {
      for (let k = 6; k >= 0; k--) {
        const u = t - k * 0.02;
        if (u < 0) continue;
        const p = arc(u);
        if (!shown(p)) continue;
        if (k === 0) {
          ctx.fillStyle = INK;
          square(p[0], p[1], unit * 2.6);
          ctx.fillStyle = SIGNAL;
          square(p[0], p[1], unit * 1.5);
        } else {
          ctx.fillStyle = `rgba(19,20,19,${0.55 - k * 0.07})`;
          square(p[0], p[1], unit * 1.1);
        }
      }
    }
  });

  for (const v of NODE_V) {
    const p = project(v);
    if (p[2] <= 0.05) continue;
    ctx.fillStyle = INK;
    square(p[0], p[1], unit * 3.2);
    ctx.fillStyle = SIGNAL;
    square(p[0], p[1], unit * 1.5);
  }
}

export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    const tick = (now: number) => {
      paint(cv, now);
      if (!still && visible) frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry?.isIntersecting ?? true;
      if (visible && !was && !still) frame = requestAnimationFrame(tick);
    });
    io.observe(cv);
    const onResize = () => paint(cv, performance.now());
    window.addEventListener("resize", onResize);
    if (still) paint(cv, 9000);
    else frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="globe" role="img" aria-label="A rotating globe with traffic moving between points on it">
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
