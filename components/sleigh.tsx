"use client";

/**
 * Santa's sleigh, as the cursor.
 *
 * Drawn on a canvas that covers the page, the way the footer's field is: the
 * pointer is tracked on the host, the sleigh is eased toward it, and it banks
 * into the turn as it goes.
 *
 * Decorative only: hidden from assistive tech, and put away for anyone who
 * prefers reduced motion.
 */
import { useEffect, useRef } from "react";

/** The sheet. */
const SOURCE = "/Santa Moving.svg";

/** How far behind the pointer it sits, in pixels. */
const TRAIL_X = 26;
/** How far below the pointer it sits, in pixels. */
const TRAIL_Y = 18;
/** The most it will bank, in degrees. */
const BANK = 12;
/** How wide the sleigh is drawn, in pixels. */
const WIDTH = 104;

export function Sleigh() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pic = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Where the sleigh is, and where it is heading.
    let x = -9999;
    let y = -9999;
    let tx = -9999;
    let ty = -9999;
    let bank = 0;
    let raf = 0;
    let last = 0;
    let seen = false;

    const layout = () => {
      cv.width = Math.round(window.innerWidth * dpr);
      cv.height = Math.round(window.innerHeight * dpr);
      cv.style.width = `${window.innerWidth}px`;
      cv.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    layout();

    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      tx = pe.clientX;
      ty = pe.clientY;
      if (!seen) {
        // The first move: start behind the pointer, not in the corner.
        x = tx - TRAIL_X;
        y = ty - TRAIL_Y;
        seen = true;
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;

      // Ease toward the spot it trails.
      x += (tx - x) * Math.min(1, dt * 12);
      y += (ty - y) * Math.min(1, dt * 12);

      // Bank into the turn: the harder it steers, the more it leans.
      const want = still ? 0 : Math.max(-BANK, Math.min(BANK, ((tx - x) / 220) * BANK));
      bank += (want - bank) * Math.min(1, dt * 6);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const img = pic.current;
      if (img && img.complete && img.naturalWidth > 0) {
        const h = (WIDTH * img.naturalHeight) / img.naturalWidth;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((bank * Math.PI) / 180);
        ctx.drawImage(img, 0, 0, WIDTH, h);
        ctx.restore();
      }

      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("resize", layout);
    raf = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("resize", layout);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className="sleigh" aria-hidden="true" />
      <img ref={pic} src={SOURCE} alt="" className="sleigh-src" aria-hidden="true" />
    </>
  );
}
