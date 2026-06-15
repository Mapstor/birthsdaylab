/**
 * Worked example from the dossier: a person born December 2000 was, in late
 * 2022, 22 by international age, 23 by counting age, 24 by Korean age. Three
 * stacked horizontal bars span birth → late 2022; the +1 step at each
 * January 1 is marked on the latter two.
 */
export default function AgeReckoningTimelineSVG() {
  const W = 1000;
  const H = 320;
  const PAD = { top: 60, right: 40, bottom: 60, left: 200 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  // x = year (2000.92 = late Dec 2000) to 2022.92 (late 2022, dossier example).
  const xMin = 2000;
  const xMax = 2023;
  const xOf = (y: number) => PAD.left + ((y - xMin) / (xMax - xMin)) * innerW;

  // Year ticks
  const yearTicks = [
    2000, 2002, 2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022,
  ];

  // Bars (top → bottom): International (22) · Counting (23) · Korean (24)
  type Bar = {
    label: string;
    finalAge: number;
    barColor: string;
    stepStartsAtBirth: boolean;
  };
  const bars: Bar[] = [
    { label: "International age", finalAge: 22, barColor: "#0e6b78", stepStartsAtBirth: false },
    { label: "Counting age", finalAge: 23, barColor: "#13a3b3", stepStartsAtBirth: false },
    { label: "Korean age", finalAge: 24, barColor: "#ff5a3c", stepStartsAtBirth: true },
  ];

  const rowH = innerH / bars.length;
  const barH = rowH * 0.45;

  const dob = 2000 + 11 / 12; // Dec 2000 ~ 2000.92
  const asOf = 2022 + 11 / 12; // late 2022

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="reckoning-title reckoning-desc"
        className="w-full h-auto"
      >
        <title id="reckoning-title">
          Three ways of counting age, illustrated
        </title>
        <desc id="reckoning-desc">
          Worked example: a person born December 2000, counted as 22 by
          international age, 23 by counting age, and 24 by Korean age in late
          2022. Each row is a horizontal timeline from birth to late 2022.
        </desc>

        {/* DOB and asOf markers (vertical guides) */}
        <line
          x1={xOf(dob)}
          x2={xOf(dob)}
          y1={PAD.top - 28}
          y2={H - PAD.bottom + 8}
          stroke="#9aa1ae"
          strokeDasharray="3 4"
        />
        <text
          x={xOf(dob)}
          y={PAD.top - 34}
          textAnchor="middle"
          fontSize={12}
          fill="#1a2030"
          fontWeight={600}
          fontFamily="ui-sans-serif, system-ui"
        >
          Born Dec 2000
        </text>
        <line
          x1={xOf(asOf)}
          x2={xOf(asOf)}
          y1={PAD.top - 28}
          y2={H - PAD.bottom + 8}
          stroke="#9aa1ae"
          strokeDasharray="3 4"
        />
        <text
          x={xOf(asOf)}
          y={PAD.top - 34}
          textAnchor="middle"
          fontSize={12}
          fill="#1a2030"
          fontWeight={600}
          fontFamily="ui-sans-serif, system-ui"
        >
          Late 2022
        </text>

        {/* Year ticks */}
        {yearTicks.map((y) => (
          <g key={y}>
            <line
              x1={xOf(y)}
              x2={xOf(y)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#c4c9d2"
            />
            <text
              x={xOf(y)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={11}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {y}
            </text>
          </g>
        ))}

        {/* Rows */}
        {bars.map((bar, i) => {
          const y = PAD.top + i * rowH + (rowH - barH) / 2;
          return (
            <g key={bar.label}>
              {/* Row label */}
              <text
                x={PAD.left - 14}
                y={y + barH / 2 + 5}
                textAnchor="end"
                fontSize={15}
                fontWeight={600}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {bar.label}
              </text>
              {/* Track */}
              <rect
                x={PAD.left}
                y={y}
                width={innerW}
                height={barH}
                rx={4}
                fill="#f5f6f8"
              />
              {/* Bar from DOB to asOf */}
              <rect
                x={xOf(dob)}
                y={y}
                width={xOf(asOf) - xOf(dob)}
                height={barH}
                rx={4}
                fill={bar.barColor}
                opacity={0.85}
              />
              {/* Final-age label */}
              <text
                x={xOf(asOf) + 10}
                y={y + barH / 2 + 5}
                fontSize={20}
                fontWeight={700}
                fill={bar.barColor}
                fontFamily="ui-sans-serif, system-ui"
              >
                = {bar.finalAge}
              </text>
              {/* "+1" markers at each Jan 1 between birth and asOf for
                  Counting and Korean. Korean: starts at 1 at birth; Counting:
                  starts at 0 at birth, +1 each Jan 1. International doesn't
                  show these markers — it only steps at the birthday. */}
              {bar.label !== "International age" &&
                Array.from({ length: 22 }, (_, k) => 2001 + k).map((yr) => (
                  <line
                    key={yr}
                    x1={xOf(yr)}
                    x2={xOf(yr)}
                    y1={y - 4}
                    y2={y + barH + 4}
                    stroke="#fff"
                    strokeWidth={1.5}
                    opacity={0.6}
                  />
                ))}
              {/* Birth-+1 marker for Korean only */}
              {bar.stepStartsAtBirth && (
                <text
                  x={xOf(dob) + 6}
                  y={y + barH / 2 + 4}
                  fontSize={11}
                  fontWeight={700}
                  fill="#fff"
                  fontFamily="ui-sans-serif, system-ui"
                >
                  starts at 1
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
