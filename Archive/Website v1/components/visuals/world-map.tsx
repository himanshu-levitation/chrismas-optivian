/**
 * World map — pre-rendered server component.
 *
 * The dot-grid that traces continent silhouettes is computed at build time
 * (or per-request, not on the client). No JavaScript ships to the browser.
 * Algorithm matches the original homepage HTML so the visual is identical.
 */

type Blob = readonly [cx: number, cy: number, rx: number, ry: number];

const CONTINENTS: ReadonlyArray<Blob> = [
  // North America
  [0.18, 0.3, 0.1, 0.13],
  [0.21, 0.4, 0.07, 0.05],
  [0.23, 0.46, 0.025, 0.05],
  // Greenland
  [0.31, 0.18, 0.035, 0.05],
  // South America
  [0.27, 0.58, 0.06, 0.06],
  [0.28, 0.66, 0.04, 0.08],
  [0.29, 0.74, 0.025, 0.05],
  // Europe
  [0.49, 0.3, 0.05, 0.05],
  [0.51, 0.34, 0.045, 0.05],
  // Africa
  [0.53, 0.5, 0.07, 0.07],
  [0.55, 0.6, 0.05, 0.07],
  [0.56, 0.68, 0.03, 0.04],
  // Asia
  [0.66, 0.3, 0.16, 0.1],
  [0.74, 0.36, 0.08, 0.06],
  // India
  [0.65, 0.45, 0.04, 0.06],
  // SE Asia / Indonesia
  [0.74, 0.5, 0.05, 0.04],
  [0.78, 0.54, 0.03, 0.025],
  // Australia
  [0.83, 0.7, 0.06, 0.045],
  // UK / Scandinavia
  [0.47, 0.25, 0.025, 0.035],
];

function isInsideContinent(nx: number, ny: number): boolean {
  for (const [cx, cy, rx, ry] of CONTINENTS) {
    const dx = (nx - cx) / rx;
    const dy = (ny - cy) / ry;
    if (dx * dx + dy * dy <= 1) return true;
  }
  return false;
}

function buildDots(width: number, height: number, spacing: number): Array<{ x: number; y: number }> {
  const dots: Array<{ x: number; y: number }> = [];
  for (let y = spacing; y < height; y += spacing) {
    for (let x = spacing; x < width; x += spacing) {
      const nx = x / width;
      const ny = y / height;
      if (isInsideContinent(nx, ny)) dots.push({ x, y });
    }
  }
  return dots;
}

/**
 * Land dots default to the warm-paper line tone so the silhouette reads as a
 * quiet substrate on #FAF9F6. Pass `fill="#6644E8"` (accent) or `"#A78BFA"`
 * (lavender) for highlighted regions, arcs, or active pins layered on top.
 */
export function WorldMapDots({
  width,
  height,
  spacing = 9,
  radius = 1.3,
  fill = "#D8D5CC",
  opacity = 0.95,
}: {
  width: number;
  height: number;
  spacing?: number;
  radius?: number;
  fill?: string;
  opacity?: number;
}) {
  const dots = buildDots(width, height, spacing);
  return (
    <g fill={fill} opacity={opacity}>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={radius} />
      ))}
    </g>
  );
}
