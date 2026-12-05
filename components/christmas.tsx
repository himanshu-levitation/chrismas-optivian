"use client";

/**
 * The Christmas stockings.
 *
 * The artwork is drawn as a vector, then pixelated: the sheet is rendered to
 * a canvas and every cell of a coarse grid is flattened to the colour that
 * dominates it. The result is drawn back as hard-edged blocks, in the same
 * pixel language as the Optivian mark and the service glyphs.
 *
 * The size on the page is the size of the source artwork - only its
 * interior changes.
 *
 * Decorative only: hidden from assistive tech, inert to the pointer, and
 * still under reduced motion.
 */
import { useEffect, useRef } from "react";

/** The size of one pixel of the finished artwork, in the sheet's own units. */
const CELL = 5;

/** The sheet this is drawn from. */
const SOURCE = "/chirstmas optivan (2).svg";

/**
 * Flattens a rendered image into hard-edged blocks: each cell of the grid
 * takes the colour that covers most of it, and cells that fall on a mostly
 * empty area are left out entirely.
 */
function pixelate(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const cols = Math.ceil(w / CELL);
  const rows = Math.ceil(h / CELL);
  const step = Math.ceil(CELL * CELL / 4);
  const read = ctx.getImageData(0, 0, w, h);
  const out = ctx.createImageData(w, h);

  for (let cy = 0; cy < rows; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      // Gather the cell's pixels, dropping the ones that are nearly clear.
      const counts = new Map<number, number>();
      let painted = 0;
      for (let y = cy * CELL; y < Math.min(h, (cy + 1) * CELL); y++) {
        for (let x = cx * CELL; x < Math.min(w, (cx + 1) * CELL); x++) {
          const i = (y * w + x) * 4;
          const alpha = read.data[i + 3] ?? 0;
          if (alpha < 40) continue;
          const key = ((read.data[i] ?? 0) << 16) | ((read.data[i + 1] ?? 0) << 8) | (read.data[i + 2] ?? 0);
          counts.set(key, (counts.get(key) ?? 0) + 1);
          painted++;
        }
      }
      // A cell that is mostly empty stays empty.
      if (!painted || painted < step) continue;
      // The colour that covers most of the cell wins.
      let best = -1;
      let bestCount = 0;
      for (const [key, n] of counts) {
        if (n > bestCount) {
          best = key;
          bestCount = n;
        }
      }
      const r = (best >> 16) & 255;
      const g = (best >> 8) & 255;
      const b = best & 255;
      for (let y = cy * CELL; y < Math.min(h, (cy + 1) * CELL); y++) {
        for (let x = cx * CELL; x < Math.min(w, (cx + 1) * CELL); x++) {
          const i = (y * w + x) * 4;
          out.data[i] = r;
          out.data[i + 1] = g;
          out.data[i + 2] = b;
          out.data[i + 3] = 255;
        }
      }
    }
  }
  ctx.putImageData(out, 0, 0);
}

export function Christmas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      cv.width = w;
      cv.height = h;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0);
      pixelate(ctx, w, h);
    };
    img.src = SOURCE;

    return () => {
      cancelled = true;
    };
  }, []);

  return <canvas ref={ref} className="christmas" aria-hidden="true" />;
}
