"use client";

import { useRef } from "react";
import { RARITY } from "@/lib/rarity";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * The Jan→Dec seasonal curve. Calendar-order line chart with a filled area
 * underneath; the late-summer hump is annotated.
 *
 * Animations (docs/08):
 *  - Scroll-into-view: the line strokes itself in via stroke-dashoffset,
 *    the area fades in behind, the annotation appears after the line lands.
 *  - SSR-final-state via useScrollReveal — crawlers + no-JS see the final
 *    chart; the brief revealed=false flip only happens below-the-fold +
 *    motion-OK.
 *  - prefers-reduced-motion: skips the entrance, final state immediately.
 *
 * Y-baseline = 10,400 (matches the static / page chart's convention; a
 * 0-baseline would compress the ~10% spread into invisibility).
 */
export default function SeasonalCurveSVG() {
  const W = 1000;
  const H = 320;
  const PAD = { top: 44, right: 28, bottom: 36, left: 56 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const months = RARITY.monthly; // already sorted Jan…Dec
  const yMin = 10_400;
  const yMax = 12_000;
  const xOf = (i: number) =>
    PAD.left + (i + 0.5) * (innerW / months.length);
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  const points = months.map((m, i) => ({
    x: xOf(i),
    y: yOf(m.avgPerDay),
    label: m.name.slice(0, 3),
    avg: m.avgPerDay,
    month: m.month,
  }));

  // Smooth Catmull-Rom-ish bezier between successive points.
  const linePath = (() => {
    const segs: string[] = [`M ${points[0].x} ${points[0].y}`];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      segs.push(`C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`);
    }
    return segs.join(" ");
  })();

  const baseline = PAD.top + innerH;
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${baseline} L ${points[0].x} ${baseline} Z`;

  const peakIdx = months.reduce(
    (best, m, i) => (m.avgPerDay > months[best].avgPerDay ? i : best),
    0
  );
  const peak = points[peakIdx];

  // Cover plausible path length (innerW ≈ 916 plus vertical wobble) — using
  // a generous dasharray means we don't need a runtime getTotalLength().
  const PATH_LEN = 1200;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  const yTicks = [10_500, 11_000, 11_500, 12_000];

  return (
    <figure ref={containerRef} className="mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="curve-title curve-desc"
        className="w-full h-auto"
      >
        <title id="curve-title">
          U.S. births per day by month, January–December, 1994–2014
        </title>
        <desc id="curve-desc">
          A smooth Jan-to-Dec line plotting average U.S. births per day. A
          broad late-summer hump centred on July–September, a winter floor
          in January.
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
              fontSize={11}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {v.toLocaleString()}
            </text>
          </g>
        ))}

        {/* Area fill */}
        <path
          d={areaPath}
          fill="#0e6b78"
          fillOpacity={0.12}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 700ms ease 300ms",
          }}
        />

        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke="#0e6b78"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={PATH_LEN}
          style={{
            strokeDashoffset: revealed ? 0 : PATH_LEN,
            transition: "stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Month dots */}
        {points.map((p, i) => (
          <circle
            key={p.month}
            cx={p.x}
            cy={p.y}
            r={i === peakIdx ? 5 : 3.5}
            fill={i === peakIdx ? "#e94a2c" : "#0e6b78"}
            stroke="#fff"
            strokeWidth={1.5}
            style={{
              opacity: revealed ? 1 : 0,
              transition: `opacity 360ms ease ${600 + i * 30}ms`,
            }}
          />
        ))}

        {/* X-axis labels */}
        {points.map((p) => (
          <text
            key={`lbl-${p.month}`}
            x={p.x}
            y={H - PAD.bottom + 18}
            textAnchor="middle"
            fontSize={12}
            fill="#4a5366"
            fontFamily="ui-sans-serif, system-ui"
          >
            {p.label}
          </text>
        ))}

        {/* Peak annotation */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 1500ms",
          }}
        >
          <line
            x1={peak.x}
            y1={peak.y - 8}
            x2={peak.x}
            y2={peak.y - 22}
            stroke="#0b0f1a"
            strokeWidth={1}
          />
          <text
            x={peak.x}
            y={peak.y - 28}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            Late-summer peak
          </text>
        </g>

        <text
          transform={`translate(16 ${PAD.top + innerH / 2}) rotate(-90)`}
          fontSize={11}
          fill="#6b7383"
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui"
        >
          Avg births / day
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Average U.S. births per day by calendar month, 1994–2014. The
        late-summer hump centred on Jul–Sep is the seasonal pattern; January
        is the floor. Source: FiveThirtyEight (CDC/NCHS, SSA), CC BY 4.0.
      </figcaption>
    </figure>
  );
}
