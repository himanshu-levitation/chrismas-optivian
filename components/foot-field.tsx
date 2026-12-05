"use client";

import { useEffect, useRef } from "react";
import { MISS_LIMIT, fieldStore } from "@/lib/field-store";

/**
 * The footer's pixel field, alive. Yellow packets drift across the dithered
 * ground behind the wordmark and the Optivian mark catches them on its own.
 * Move a pointer over the field and the mark follows it instead: the visitor
 * is playing before they have decided to. Nothing is stored.
 *
 * Decorative: hidden from assistive tech, still under reduced motion, paused off screen.
 */
const B = [
  [0, 32, 8, 40, 2, 34, 10, 42], [48, 16, 56, 24, 50, 18, 58, 26], [12, 44, 4, 36, 14, 46, 6, 38], [60, 28, 52, 20, 62, 30, 54, 22],
  [3, 35, 11, 43, 1, 33, 9, 41], [51, 19, 59, 27, 49, 17, 57, 25], [15, 47, 7, 39, 13, 45, 5, 37], [63, 31, 55, 23, 61, 29, 53, 21],
] as const;
const RING = ["..XXX..", ".XXXXX.", "XX...XX", "XX...XX", "XX...XX", ".XXXXX.", "..XXX.."];
const SIGNAL = "#FFF200";
const BONE = "#F4F3EE";
const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

type Packet = { x: number; y: number; vx: number; seed: number };
type Spark = { x: number; y: number; dx: number; dy: number; born: number; life: number; color: string; fall: number };

export function FootField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ground = document.createElement("canvas");
    let W = 0;
    let H = 0;
    let c = 5;
    let dpr = 1;

    // The dithered ground is drawn once per size, then copied each frame.
    const layout = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      if (!W || !H) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c = W < 700 ? 4 : 5;
      for (const k of [cv, ground]) {
        k.width = W * dpr;
        k.height = H * dpr;
      }
      const g = ground.getContext("2d");
      if (!g) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(W / c);
      const rows = Math.ceil(H / c);
      for (let i = 0; i < cols; i++) {
        const x = i * c + c / 2;
        const edge = H * 0.3 + H * 0.12 * Math.sin(x / 330 + 2.2) + H * 0.05 * Math.sin(x / 97) - Math.floor(hash(i * 5.3) * 3) * c;
        for (let j = Math.max(0, Math.floor(edge / c)); j < rows; j++) {
          const d = 0.08 + 0.5 * Math.min(1, (j * c + c / 2 - edge) / (H * 0.6));
          if (d * 64 > (B[j & 7]?.[i & 7] ?? 0)) {
            g.fillStyle = "#30312F";
            g.fillRect(i * c, j * c, c, c);
          }
        }
      }
    };

    const packets: Packet[] = [];
    const sparks: Spark[] = [];
    const mark = { x: 0, y: 0, lookX: 0, lookY: 0 };
    const pointer = { x: 0, y: 0, at: -1e9 };
    let autoCaught = 0;
    let lastSpawn = 0;
    let last = 0;
    // One run: from the moment the visitor takes the mark until they stop or miss too many.
    let inRun = false;
    let score = 0;
    let missed = 0;
    let level = 1;
    let blockedUntil = 0;
    let runStart = 0;
    let recordBroken = false;
    let flashUntil = 0;
    let lastRunUntil = 0;
    void fieldStore.loadBest();

    const burst = (x: number, y: number, n: number, speed: number, life: number) => {
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        sparks.push({ x, y, dx: Math.cos(a) * speed, dy: Math.sin(a) * speed, born: performance.now(), life, color: SIGNAL, fall: 0 });
      }
    };
    // Pixel confetti across the whole field.
    const confetti = (n: number, life: number) => {
      for (let k = 0; k < n; k++) {
        sparks.push({ x: Math.random() * W, y: -10 - Math.random() * H * 0.25, dx: (Math.random() - 0.5) * 60, dy: 60 + Math.random() * 120, born: performance.now() + Math.random() * 400, life, color: k % 3 === 0 ? BONE : SIGNAL, fall: 160 });
      }
    };
    const endRun = (now: number) => {
      if (!inRun) return;
      inRun = false;
      blockedUntil = now + 2600;
      const best = fieldStore.get().best?.score ?? 0;
      if (score > best) {
        confetti(140, 2.6);
        fieldStore.set({ mode: "auto", pending: { score, ms: Math.round(now - runStart) }, lastRun: null, flash: false });
      } else if (score > 0) {
        lastRunUntil = now + 5000;
        fieldStore.set({ mode: "auto", lastRun: score, flash: false });
      } else fieldStore.set({ mode: "auto", flash: false });
    };

    const zone = () => ({ top: H * 0.06, bottom: H * 0.5 });

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const z = zone();
      const size = 7 * c;
      const waitingForName = fieldStore.get().pending !== null;
      const playing = !waitingForName && now > blockedUntil && now - pointer.at < 2500;
      if (playing && !inRun) {
        inRun = true;
        runStart = now;
        recordBroken = false;
        score = 0;
        missed = 0;
        level = 1;
        fieldStore.set({ mode: "play", score: 0, missed: 0, level: 1, lastRun: null, record: false });
      } else if (!playing && inRun) endRun(now);
      if (lastRunUntil && now > lastRunUntil) {
        lastRunUntil = 0;
        fieldStore.set({ lastRun: null });
      }
      if (flashUntil && now > flashUntil) {
        flashUntil = 0;
        fieldStore.set({ flash: false });
      }

      // Every ten catches is a level: packets come faster and more often.
      const hard = playing ? level - 1 : 0;
      if (now - lastSpawn > 850 / (1 + 0.2 * hard) && packets.length < Math.min(22, 9 + 2 * hard)) {
        lastSpawn = now;
        packets.push({ x: -12, y: z.top + Math.random() * (z.bottom - z.top), vx: (46 + Math.random() * 64) * (1 + 0.22 * hard), seed: Math.random() * 10 });
      }
      for (const p of packets) p.x += p.vx * dt;

      // Where the mark is heading: the pointer when someone is playing, otherwise the nearest packet.
      let tx = mark.x;
      let ty = mark.y;
      let speed = 270;
      if (playing) {
        tx = pointer.x;
        ty = Math.max(z.top, Math.min(z.bottom, pointer.y));
        speed = 1400;
      } else {
        let best = Infinity;
        for (const p of packets) {
          const d = Math.hypot(p.x + p.vx * 0.5 - mark.x, p.y - mark.y);
          if (d < best) {
            best = d;
            tx = p.x + p.vx * 0.5;
            ty = p.y;
          }
        }
      }
      const dx = tx - mark.x;
      const dy = ty - mark.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1) {
        const step = Math.min(dist, speed * dt);
        mark.x += (dx / dist) * step;
        mark.y += (dy / dist) * step;
      }
      mark.lookX = dist > 6 ? Math.sign(Math.round(dx / Math.max(1, dist))) : 0;
      mark.lookY = dist > 6 ? Math.sign(Math.round(dy / Math.max(1, dist))) : 0;

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        if (!p) continue;
        const py = p.y + Math.sin(now / 520 + p.seed) * 6;
        if (Math.hypot(p.x - mark.x, py - mark.y) < size * 0.62) {
          packets.splice(i, 1);
          burst(p.x, py, 6, 90, 0.35);
          if (inRun) {
            score++;
            // The moment the standing record falls, mid-run, not at the end.
            const standing = fieldStore.get().best?.score ?? 0;
            if (!recordBroken && standing > 0 && score > standing) {
              recordBroken = true;
              burst(mark.x, mark.y, 28, 300, 0.8);
              confetti(180, 3);
              fieldStore.set({ record: true, recordBurst: fieldStore.get().recordBurst + 1 });
            }
            if (score % 10 === 0) {
              level++;
              flashUntil = now + 1400;
              burst(mark.x, mark.y, 18, 220, 0.6);
              confetti(score % 50 === 0 ? 120 : 40, score % 50 === 0 ? 2.4 : 1.6);
              fieldStore.set({ score, level, flash: true });
            } else fieldStore.set({ score });
          } else {
            autoCaught++;
            fieldStore.set({ autoCaught });
          }
        } else if (p.x > W + 14) {
          packets.splice(i, 1);
          if (inRun) {
            missed++;
            fieldStore.set({ missed });
            if (missed >= MISS_LIMIT) endRun(now);
          }
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(ground, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cell = (x: number, y: number, s: number) => ctx.fillRect(Math.round(x / c) * c - Math.floor(s / 2 / c) * c, Math.round(y / c) * c - Math.floor(s / 2 / c) * c, s, s);

      for (const p of packets) {
        const py = p.y + Math.sin(now / 520 + p.seed) * 6;
        for (let k = 3; k >= 1; k--) {
          ctx.fillStyle = `rgba(255,242,0,${0.34 - k * 0.09})`;
          cell(p.x - k * c * 2, py, c);
        }
        ctx.fillStyle = SIGNAL;
        cell(p.x, py, c * 2);
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        if (!s) continue;
        const age = (now - s.born) / 1000;
        if (age < 0) continue;
        if (age > s.life) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - age / s.life;
        ctx.fillStyle = s.color;
        cell(s.x + s.dx * age, s.y + s.dy * age + 0.5 * s.fall * age * age, c);
        ctx.globalAlpha = 1;
      }

      const ox = Math.round((mark.x - size / 2) / c) * c;
      const oy = Math.round((mark.y - size / 2) / c) * c;
      ctx.fillStyle = BONE;
      RING.forEach((row, ry) => {
        for (let rx = 0; rx < 7; rx++) if (row[rx] === "X") ctx.fillRect(ox + rx * c, oy + ry * c, c, c);
      });
      ctx.fillStyle = SIGNAL;
      ctx.fillRect(ox + (3 + mark.lookX) * c, oy + (3 + mark.lookY) * c, c, c);

      raf = requestAnimationFrame(frame);
    };

    let raf = 0;
    let running = false;
    const start = () => {
      if (running || still) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const paintStill = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(ground, 0, 0);
    };
    const resize = () => {
      layout();
      mark.x = W * 0.5;
      mark.y = H * 0.28;
      if (still) paintStill();
    };
    resize();

    const host = cv.closest("footer") ?? cv;
    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const r = cv.getBoundingClientRect();
      const y = pe.clientY - r.top;
      if (y < -30 || y > r.height) return;
      pointer.x = pe.clientX - r.left;
      pointer.y = y;
      pointer.at = performance.now();
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("resize", resize);
    const io = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()));
    io.observe(cv);

    return () => {
      stop();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
