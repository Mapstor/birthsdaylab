type Props = {
  years: number;
  months: number; // total months alive (years * 12 + months)
  weeks: number;
  days: number;
  hours: number;
  minutes: number;
};

/**
 * "Your age in units" — stacked horizontal bars showing the user's age in six
 * units of measure, each labelled with the exact figure. The bars are not
 * to scale with each other (hours and minutes would dwarf years) — instead,
 * each bar fills its own row from a different perspective. The chart is a
 * legibility tool for the underlying table, which is the authoritative data.
 */
export default function AgeUnitsBarsSVG({
  years,
  months,
  weeks,
  days,
  hours,
  minutes,
}: Props) {
  const W = 1000;
  const H = 320;
  const PAD = { top: 16, right: 32, bottom: 16, left: 140 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const units: { label: string; value: number; color: string; suffix: string }[] = [
    { label: "Years", value: years, color: "#e94a2c", suffix: "yr" },
    { label: "Months", value: months, color: "#ff5a3c", suffix: "mo" },
    { label: "Weeks", value: weeks, color: "#13a3b3", suffix: "wk" },
    { label: "Days", value: days, color: "#0e6b78", suffix: "d" },
    { label: "Hours", value: hours, color: "#1a2030", suffix: "hr" },
    { label: "Minutes", value: minutes, color: "#4a5366", suffix: "min" },
  ];
  // Bar widths — each unit's bar fills 70% of innerW (just a visual marker
  // since the units aren't comparable on a single linear scale).
  const rowH = innerH / units.length;
  const barH = rowH * 0.6;
  const max = units[0].value > 0 ? units[0].value : 1;
  const widthFor = (v: number) => {
    // Use a log-scale-ish proportion so each unit appears as a meaningful
    // bar; clamp to [0.15 * innerW, 0.95 * innerW]. Not a precise plot, just
    // a per-row visual that the figure caption explains.
    const ratio = Math.max(0.15, Math.min(0.95, Math.log10(v + 1) / Math.log10(max * 60 + 1)));
    return ratio * innerW;
  };

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="units-title units-desc"
        className="w-full h-auto"
      >
        <title id="units-title">Your age expressed in different units</title>
        <desc id="units-desc">
          Six horizontal bars labelled with your age in years, months, weeks,
          days, hours, and minutes. Each unit is shown on its own row — the
          bars are illustrative, not on a single comparable scale, since
          minutes would dwarf years.
        </desc>
        {units.map((u, i) => {
          const y = PAD.top + i * rowH + (rowH - barH) / 2;
          return (
            <g key={u.label}>
              <text
                x={PAD.left - 14}
                y={y + barH / 2 + 5}
                textAnchor="end"
                fontSize={15}
                fontWeight={600}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {u.label}
              </text>
              <rect
                x={PAD.left}
                y={y}
                width={widthFor(u.value)}
                height={barH}
                rx={4}
                fill={u.color}
                opacity={0.9}
              />
              <text
                x={PAD.left + widthFor(u.value) + 12}
                y={y + barH / 2 + 5}
                fontSize={15}
                fontWeight={500}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {u.value.toLocaleString()} {u.suffix}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
