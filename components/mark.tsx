import type { GlyphName } from "@/lib/services";

const RING = ["..XXX..", ".XXXXX.", "XX...XX", "XX...XX", "XX...XX", ".XXXXX.", "..XXX.."];

/** The Optivian mark: a pixel ring with one pupil. Colour comes from `currentColor`. */
export function Mark() {
  return (
    <svg viewBox="0 0 7 7" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      {RING.flatMap((row, y) => [...row].map((c, x) => (c === "X" ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" /> : null)))}
      <rect className="pupil" x="3" y="3" width="1" height="1" />
    </svg>
  );
}

/** Service glyphs, drawn on the same pixel grid as the mark. "o" is the lit pixel. */
const GLYPHS: Record<GlyphName, string[]> = {
  compute: ["XXXXX", "X...X", "X.o.X", "X...X", "XXXXX"],
  database: ["XXXXX", ".....", "XXoXX", ".....", "XXXXX"],
  cache: ["..XX.", ".XX..", "XXoXX", "..XX.", ".XX.."],
  queue: [".....", "XX.X.", "XX.oX", "XX.X.", "....."],
  storage: ["XX...", "XXXXX", "X...X", "X.o.X", "XXXXX"],
  monitoring: ["....o", "..X.X", "..X.X", "X.X.X", "X.X.X"],
};

export function Glyph({ name, className = "glyph" }: { name: GlyphName; className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 5 5" width="100%" height="100%" fill="currentColor" shapeRendering="crispEdges" focusable="false">
        {GLYPHS[name].flatMap((row, y) =>
          [...row].map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} className={c === "o" ? "lit" : undefined} x={x} y={y} width="1.02" height="1.02" />)),
        )}
      </svg>
    </span>
  );
}

/** 7x7 pixel icons for the hero strip, in the same language as the mark. "o" is the lit pixel. */
const ICONS = {
  file: [".XXXX..", ".X..XX.", ".X...X.", ".X.o.X.", ".X...X.", ".X...X.", ".XXXXX."],
  layers: ["..XXX..", ".XXXXX.", ".......", ".XXoXX.", ".......", ".XXXXX.", "..XXX.."],
  box: ["XXXXXXX", "X.....X", "X.XXX.X", "X.XoX.X", "X.XXX.X", "X.....X", "XXXXXXX"],
  window: ["XXXXXXX", "X.o.X.X", "XXXXXXX", "X.....X", "X.....X", "X.....X", "XXXXXXX"],
  bolt: ["....XX.", "...XX..", "..XX...", ".XXoXX.", "...XX..", "..XX...", ".XX...."],
  shield: ["XXXXXXX", "X.....X", "X.....X", "X..o..X", ".X...X.", "..X.X..", "...X..."],
  crown: ["X..X..X", "X..X..X", "XX.X.XX", "XXXoXXX", "XXXXXXX", ".......", "XXXXXXX"],
  exit: ["XXXX...", "X....X.", "X.....X", "X.oXXXX", "X.....X", "X....X.", "XXXX..."],
} as const;
export type IconName = keyof typeof ICONS;

export function PixelIcon({ name }: { name: IconName }) {
  return (
    <svg className="px-icon" viewBox="0 0 7 7" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      {ICONS[name].flatMap((row, y) =>
        [...row].map((c, x) => (c === "." ? null : <rect key={`${x}-${y}`} className={c === "o" ? "lit" : undefined} x={x} y={y} width="1.02" height="1.02" />)),
      )}
    </svg>
  );
}
