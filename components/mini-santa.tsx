/**
 * A small Santa, in the site's pixel language.
 *
 * He waves once, then goes still. Used on the call-to-action buttons, where
 * he climbs up from the left as the button is approached.
 *
 * `.` is empty, every other character is a colour in the palette below.
 */
const SANTA = [
  "...ww...",
  "..wwww..",
  "..rrrr..",
  ".rrrrrr.",
  ".rrRRrr.",
  "..rrrr..",
  "...rr...",
  ".rrrrrr.",
  "rrrrrrrr",
  "rrRRRRrr",
  ".rrrrrr.",
  "..rrrr..",
  "...rr...",
];

const PALETTE: Record<string, string> = {
  r: "#D0362C",
  w: "#F4F3EE",
  R: "#8D1012",
};

export function MiniSanta() {
  const w = SANTA[0]?.length ?? 0;
  const h = SANTA.length;
  return (
    <svg
      className="mini-santa"
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {SANTA.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={PALETTE[c]} />,
        ),
      )}
    </svg>
  );
}
