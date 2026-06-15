type Props = {
  value: number;
  max: number;
  highlight?: boolean;
  label?: string;
};

/**
 * Tiny inline bar used in the result comparison table. Bare SVG; the
 * surrounding row carries the textual value, so this is decoration of a
 * value already in prose (not a stat-without-context).
 */
export default function ComparisonMiniBar({ value, max, highlight, label }: Props) {
  const W = 120;
  const H = 12;
  const w = Math.max(2, (value / max) * W);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label ?? `${value.toLocaleString()} of ${max.toLocaleString()}`}
      className="inline-block w-[120px] h-3 align-middle"
    >
      <rect x={0} y={0} width={W} height={H} rx={3} fill="#e6e8ec" />
      <rect
        x={0}
        y={0}
        width={w}
        height={H}
        rx={3}
        fill={highlight ? "#ff5a3c" : "#0e6b78"}
        opacity={0.9}
      />
    </svg>
  );
}
