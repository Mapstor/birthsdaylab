import { RARITY } from "@/lib/rarity";

/**
 * Horizontal bars: average births by day of the week. Ordered Tue→Sun (peak
 * → trough) for visual clarity. The 34% weekend-vs-weekday gap is annotated.
 */
export default function WeekdayBarsSVG() {
  const W = 1000;
  const H = 360;
  const PAD = { top: 24, right: 120, bottom: 24, left: 110 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const bars = [...RARITY.weekday.bars].sort(
    (a, b) => b.avgPerOccurrence - a.avgPerOccurrence
  );
  const max = Math.max(...bars.map((b) => b.avgPerOccurrence));
  const min = 0;
  const xOf = (v: number) => PAD.left + ((v - min) / (max - min)) * innerW;
  const rowH = innerH / bars.length;
  const barH = rowH * 0.6;

  const weekendGapPct = RARITY.weekday.weekendGapPct;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="wday-title wday-desc"
        className="w-full h-auto"
      >
        <title id="wday-title">U.S. births by day of week, 1994–2014</title>
        <desc id="wday-desc">
          Horizontal bar chart of average U.S. births by day of the week.
          Tuesday peaks at about 12,800, Sunday trails at about 7,600;
          weekends average roughly {weekendGapPct.toFixed(0)}% fewer births
          than weekdays.
        </desc>

        {bars.map((b, i) => {
          const y = PAD.top + i * rowH + (rowH - barH) / 2;
          const w = xOf(b.avgPerOccurrence) - PAD.left;
          const isWeekend = b.dow >= 6;
          return (
            <g key={b.dow}>
              <text
                x={PAD.left - 14}
                y={y + barH / 2 + 5}
                textAnchor="end"
                fontSize={15}
                fontWeight={600}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {b.fullName}
              </text>
              <rect
                x={PAD.left}
                y={y}
                width={w}
                height={barH}
                rx={4}
                fill={isWeekend ? "#e94a2c" : "#0e6b78"}
                opacity={isWeekend ? 0.85 : 0.9}
              />
              <text
                x={PAD.left + w + 8}
                y={y + barH / 2 + 5}
                textAnchor="start"
                fontSize={14}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
                fontWeight={500}
              >
                {Math.round(b.avgPerOccurrence).toLocaleString()}
              </text>
            </g>
          );
        })}

        {/* Annotation for weekend gap */}
        <line
          x1={PAD.left}
          x2={PAD.left}
          y1={PAD.top}
          y2={H - PAD.bottom}
          stroke="#1a2030"
          strokeWidth={1}
        />
      </svg>
    </figure>
  );
}
