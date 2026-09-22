/**
 * Line icons from the approved homepage design (Claude Design project,
 * export/v2-standalone-src.dc.html). 24px grid, 1.7 stroke, round caps.
 */
export type IconName =
  | "monitor"
  | "db"
  | "cpu"
  | "clock"
  | "branch"
  | "file"
  | "zap"
  | "terminal"
  | "receipt"
  | "phone"
  | "swap"
  | "spark"
  | "grid";

const PARTS: Record<IconName, React.ReactNode> = {
  monitor: (
    <>
      <rect x={3} y={4} width={18} height={13} rx={2} />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
    </>
  ),
  db: (
    <>
      <ellipse cx={12} cy={5} rx={8} ry={3} />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  cpu: (
    <>
      <rect x={6} y={6} width={12} height={12} rx={2} />
      <rect x={10} y={10} width={4} height={4} />
      <path d="M9 3v3" />
      <path d="M15 3v3" />
      <path d="M9 18v3" />
      <path d="M15 18v3" />
      <path d="M3 9h3" />
      <path d="M3 15h3" />
      <path d="M18 9h3" />
      <path d="M18 15h3" />
    </>
  ),
  clock: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  branch: (
    <>
      <circle cx={6} cy={5} r={2.4} />
      <circle cx={6} cy={19} r={2.4} />
      <circle cx={18} cy={5} r={2.4} />
      <path d="M6 7.4v9.2" />
      <path d="M18 7.4c0 4.6-4.5 6-9.4 6.4" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </>
  ),
  zap: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />,
  terminal: (
    <>
      <path d="M4 17l6-5-6-5" />
      <path d="M12 19h8" />
    </>
  ),
  receipt: (
    <>
      <path d="M5 3h14v18l-2.4-1.5L14 21l-2-1.4L10 21l-2.6-1.5L5 21z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
    </>
  ),
  phone: (
    <>
      <rect x={7} y={2} width={10} height={20} rx={2.5} />
      <path d="M11 18h2" />
    </>
  ),
  swap: (
    <>
      <path d="M20 7H4l4-4" />
      <path d="M4 17h16l-4 4" />
    </>
  ),
  spark: <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" />,
  grid: (
    <>
      <rect x={3} y={3} width={7} height={7} rx={1.5} />
      <rect x={14} y={3} width={7} height={7} rx={1.5} />
      <rect x={3} y={14} width={7} height={7} rx={1.5} />
      <rect x={14} y={14} width={7} height={7} rx={1.5} />
    </>
  ),
};

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PARTS[name]}
    </svg>
  );
}
