import { RARITY } from "@/lib/rarity";

/**
 * Vertical bars: average births per day, by month. Highlights September as
 * the per-day peak and January as the per-day low.
 */
export default function MonthlyBarsSVG() {
  const W = 1000;
  const H = 360;
  const PAD = { top: 24, right: 16, bottom: 56, left: 56 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const months = RARITY.monthly;

  const yMin = 10400;
  const yMax = 12000;
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  const colW = innerW / months.length;
  const barW = colW * 0.62;

  const maxMonth = months.reduce((a, b) =>
    a.avgPerDay > b.avgPerDay ? a : b
  );

  const yTicks = [10500, 11000, 11500, 12000];

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="mo-title mo-desc"
        className="w-full h-auto"
      >
        <title id="mo-title">U.S. births per day by month, 1994–2014</title>
        <desc id="mo-desc">
          Vertical bar chart of average U.S. births per day by month.
          September leads at about {Math.round(maxMonth.avgPerDay).toLocaleString()} per day; January is the lowest.
        </desc>

        {yTicks.map((v) => (
          <g key={v}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(v)}
              y2={yOf(v)}
              stroke="#e6e8ec"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 8}
              y={yOf(v) + 4}
              textAnchor="end"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {v.toLocaleString()}
            </text>
          </g>
        ))}

        {months.map((m, i) => {
          const x = PAD.left + i * colW + (colW - barW) / 2;
          const y = yOf(m.avgPerDay);
          const h = H - PAD.bottom - y;
          const peak = m.month === maxMonth.month;
          return (
            <g key={m.month}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                rx={4}
                fill={peak ? "#ff5a3c" : "#0e6b78"}
                opacity={peak ? 0.95 : 0.85}
              />
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {Math.round(m.avgPerDay).toLocaleString()}
              </text>
              <text
                x={x + barW / 2}
                y={H - PAD.bottom + 18}
                textAnchor="middle"
                fontSize={12}
                fill="#4a5366"
                fontFamily="ui-sans-serif, system-ui"
              >
                {m.name.slice(0, 3)}
              </text>
            </g>
          );
        })}

        <text
          transform={`translate(16 ${PAD.top + innerH / 2}) rotate(-90)`}
          fontSize={12}
          fill="#6b7383"
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui"
        >
          Avg births / day
        </text>
      </svg>
    </figure>
  );
}
