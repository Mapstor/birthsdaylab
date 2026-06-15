import type { DateEntry } from "@/lib/rarity";

type Props = { entry: DateEntry };

/**
 * Semicircular gauge: where the date sits between "rarer" (left) and "more
 * common" (right). For Feb 29 the rank is null — we render the gauge pinned
 * to the rare end with the share framing instead.
 */
export default function RankGaugeSVG({ entry }: Props) {
  const W = 520;
  const H = 280;
  const CX = W / 2;
  const CY = 220;
  const R = 170;

  // Percentile drives the needle angle. Higher percentile → more common → right.
  let pct: number;
  if (entry.isLeap) {
    pct = 0.5; // pin to rarest extreme
  } else {
    pct = (entry.percentile ?? 0) / 100;
  }

  const start = Math.PI; // 180°
  const end = 0; //   0°
  const angle = start + (end - start) * pct; // start→end as pct: 0→1

  const px = CX + R * Math.cos(angle);
  const py = CY - R * Math.sin(angle);

  // Arc segments: rare (left, red), middle, common (right, teal)
  function arcPath(t0: number, t1: number, r: number) {
    const a0 = start + (end - start) * t0;
    const a1 = start + (end - start) * t1;
    const x0 = CX + r * Math.cos(a0);
    const y0 = CY - r * Math.sin(a0);
    const x1 = CX + r * Math.cos(a1);
    const y1 = CY - r * Math.sin(a1);
    return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }

  const ticks = [0, 0.25, 0.5, 0.75, 1];

  const headline = entry.isLeap
    ? "Off-scale rare"
    : `Top ${(100 - (entry.percentile ?? 0)).toFixed(0)}%`;
  const sub = entry.isLeap
    ? "Feb 29 — once every 4 years"
    : `Rank ${entry.rank} of 365 (Feb 29 = 366th)`;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="gauge-title gauge-desc"
        className="w-full h-auto max-w-md mx-auto"
      >
        <title id="gauge-title">Birthday rarity gauge</title>
        <desc id="gauge-desc">
          {entry.isLeap
            ? "Gauge pinned to the rarest extreme — February 29 is the rarest birthday in the United States."
            : `Gauge needle at the ${(entry.percentile ?? 0).toFixed(0)}th percentile of how common this date is among the 365 non-leap dates.`}
        </desc>

        {/* Backing arc */}
        <path
          d={arcPath(0, 1, R)}
          stroke="#e6e8ec"
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
        {/* Coloured segments (legible without colour: labels below mark left/right meaning) */}
        <path
          d={arcPath(0, 0.33, R)}
          stroke="#e94a2c"
          strokeWidth={22}
          fill="none"
          strokeLinecap="butt"
          opacity={0.85}
        />
        <path
          d={arcPath(0.33, 0.66, R)}
          stroke="#c4c9d2"
          strokeWidth={22}
          fill="none"
          strokeLinecap="butt"
        />
        <path
          d={arcPath(0.66, 1, R)}
          stroke="#13a3b3"
          strokeWidth={22}
          fill="none"
          strokeLinecap="butt"
          opacity={0.9}
        />

        {/* Tick marks */}
        {ticks.map((t) => {
          const a = start + (end - start) * t;
          const x0 = CX + (R - 16) * Math.cos(a);
          const y0 = CY - (R - 16) * Math.sin(a);
          const x1 = CX + (R + 16) * Math.cos(a);
          const y1 = CY - (R + 16) * Math.sin(a);
          return (
            <line
              key={t}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke="#1a2030"
              strokeWidth={2}
            />
          );
        })}

        {/* End labels */}
        <text
          x={CX - R - 6}
          y={CY + 28}
          textAnchor="end"
          fontSize={13}
          fill="#1a2030"
          fontFamily="ui-sans-serif, system-ui"
          fontWeight={600}
        >
          ← rarer
        </text>
        <text
          x={CX + R + 6}
          y={CY + 28}
          textAnchor="start"
          fontSize={13}
          fill="#1a2030"
          fontFamily="ui-sans-serif, system-ui"
          fontWeight={600}
        >
          more common →
        </text>

        {/* Needle */}
        <line
          x1={CX}
          y1={CY}
          x2={px}
          y2={py}
          stroke="#0b0f1a"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <circle cx={CX} cy={CY} r={9} fill="#0b0f1a" />

        {/* Headline */}
        <text
          x={CX}
          y={CY - R / 2}
          textAnchor="middle"
          fontSize={28}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          {headline}
        </text>
        <text
          x={CX}
          y={CY - R / 2 + 24}
          textAnchor="middle"
          fontSize={14}
          fill="#4a5366"
          fontFamily="ui-sans-serif, system-ui"
        >
          {sub}
        </text>
      </svg>
    </figure>
  );
}
