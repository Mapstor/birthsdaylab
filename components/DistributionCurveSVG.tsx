"use client";

import { useRef } from "react";
import { RARITY, type DateEntry } from "@/lib/rarity";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  /** Date to mark with a vertical needle + label (used in result reveal). */
  markedDate?: DateEntry;
  /** Override the default body-context aria description. */
  ariaDescription?: string;
  className?: string;
  /** External stage gate for the line + area + annotations. When undefined
   *  (the body-chart caller), falls back to the internal useScrollReveal
   *  boolean — behavior unchanged. The reveal-result caller passes
   *  `stage >= 2` to choreograph the line draw separately from the marker. */
  lineRevealed?: boolean;
  /** External stage gate for the user's marker. When undefined, falls back
   *  to the internal useScrollReveal boolean. The reveal-result caller
   *  passes `stage >= 3` so the marker drops AFTER the line completes. */
  markerRevealed?: boolean;
};

/**
 * Year-long daily birth-rate curve.
 *
 * X axis: day-of-year 1–365 (Feb 29 is excluded from the path — it's shown in
 * the result as a separate annotation when relevant).
 * Y axis: avg births / year on that date.
 *
 * Animations:
 *   - On scroll-into-view, the curve path (line + filled area) draws in via
 *     stroke-dashoffset / opacity transitions. One-shot per mount.
 *   - When `markedDate` becomes set, the marker group fades + slides in.
 *   - Both honor prefers-reduced-motion (final state immediately).
 */
export default function DistributionCurveSVG({
  markedDate,
  ariaDescription,
  className,
  lineRevealed,
  markerRevealed,
}: Props) {
  const W = 1000;
  const H = 360;
  const PAD = { top: 28, right: 28, bottom: 36, left: 56 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  // Build (dayOfYear, value) ignoring Feb 29.
  const monthOffsets = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  type Pt = { doy: number; avg: number; month: number; day: number };
  const pts: Pt[] = RARITY.dates
    .filter((d) => !d.isLeap)
    .map((d) => ({
      doy: monthOffsets[d.month - 1] + d.day,
      avg: d.avgPerYear,
      month: d.month,
      day: d.day,
    }))
    .sort((a, b) => a.doy - b.doy);

  const yMin = 6000;
  const yMax = 13000;
  const xOf = (doy: number) => PAD.left + ((doy - 1) / 364) * innerW;
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  // Path: line through all 365 points; area = same closed to baseline.
  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${xOf(p.doy).toFixed(2)} ${yOf(p.avg).toFixed(2)}`)
    .join(" ");
  const areaPath =
    `M${xOf(pts[0].doy).toFixed(2)} ${yOf(yMin).toFixed(2)} ` +
    pts
      .map((p) => `L${xOf(p.doy).toFixed(2)} ${yOf(p.avg).toFixed(2)}`)
      .join(" ") +
    ` L${xOf(pts.at(-1)!.doy).toFixed(2)} ${yOf(yMin).toFixed(2)} Z`;

  const monthTicks = monthOffsets.map((off, i) => ({
    doy: off + 1,
    name: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i],
  }));

  const yTicks = [7000, 9000, 11000, 13000];

  // Annotated peaks/dips — verified figures from the dossier.
  const annotations: { mmdd: string; label: string; align: "above" | "below" }[] = [
    { mmdd: "09-09", label: "Sep 9 · peak", align: "above" },
    { mmdd: "12-25", label: "Dec 25 · Christmas", align: "below" },
    { mmdd: "01-01", label: "Jan 1", align: "below" },
    { mmdd: "07-04", label: "Jul 4", align: "below" },
  ];

  function pointFor(mmdd: string): Pt | undefined {
    const [m, d] = mmdd.split("-").map(Number);
    return pts.find((p) => p.month === m && p.day === d);
  }

  const markedPt =
    markedDate && !markedDate.isLeap ? pointFor(markedDate.mmdd) : undefined;

  const ariaDesc =
    ariaDescription ??
    "Curve of average U.S. births per day across the year, peaking in mid-September around 12,300 and dipping below 7,000 on December 25.";

  // Scroll-reveal: estimate line length for stroke-dasharray. Using an
  // upper bound (the path is roughly innerW + verticalVariance long).
  const LINE_LEN = innerW + 200;

  const containerRef = useRef<HTMLDivElement>(null);
  // If a markedDate is set, the chart is shown as a result reveal —
  // skip the scroll-in animation (user already triggered the result).
  const internalRevealed = useScrollReveal(containerRef, {
    skip: !!markedDate,
  });
  // External stage gates win when provided (the result reveal); otherwise
  // both line and marker share the internal scroll-reveal state.
  const lineShown = lineRevealed ?? internalRevealed;
  const markerShown = markerRevealed ?? internalRevealed;

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="dist-title dist-desc"
        className="w-full h-auto"
      >
        <title id="dist-title">
          U.S. birth frequency across the year (1994–2014)
        </title>
        <desc id="dist-desc">{ariaDesc}</desc>

        {/* Y gridlines + ticks */}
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

        {/* Y axis label */}
        <text
          transform={`translate(16 ${PAD.top + innerH / 2}) rotate(-90)`}
          fontSize={12}
          fill="#6b7383"
          textAnchor="middle"
          fontFamily="ui-sans-serif, system-ui"
        >
          Avg births / year
        </text>

        {/* Area — fades in. */}
        <path
          d={areaPath}
          fill="#13a3b3"
          fillOpacity={0.14}
          style={{
            opacity: lineShown ? 1 : 0,
            transition: "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: "200ms",
          }}
        />
        {/* Line — draws in via stroke-dashoffset. */}
        <path
          d={linePath}
          fill="none"
          stroke="#0e6b78"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{
            strokeDasharray: LINE_LEN,
            strokeDashoffset: lineShown ? 0 : LINE_LEN,
            transition:
              "stroke-dashoffset 1400ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Month ticks */}
        {monthTicks.map((t) => (
          <g key={t.doy}>
            <line
              x1={xOf(t.doy)}
              x2={xOf(t.doy)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#9aa1ae"
              strokeWidth={1}
            />
            <text
              x={xOf(t.doy + 14)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {t.name}
            </text>
          </g>
        ))}

        {/* Annotated peaks/dips — fade in after the line draws. */}
        <g
          style={{
            opacity: lineShown ? 1 : 0,
            transition: "opacity 600ms ease",
            transitionDelay: "1100ms",
          }}
        >
          {annotations.map((a) => {
            const p = pointFor(a.mmdd);
            if (!p) return null;
            const x = xOf(p.doy);
            const y = yOf(p.avg);
            const ly = a.align === "above" ? y - 16 : y + 26;
            return (
              <g key={a.mmdd}>
                <circle cx={x} cy={y} r={3.5} fill="#0e6b78" />
                <text
                  x={x}
                  y={ly}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#1a2030"
                  fontWeight={600}
                  fontFamily="ui-sans-serif, system-ui"
                >
                  {a.label}
                </text>
              </g>
            );
          })}
        </g>

        {/* Marked date (user input) — fades and slides in when set. The
            choreographed result reveal passes markerRevealed=true at stage 3,
            AFTER the line completes drawing (~1820ms vs the line's ~1760ms
            completion) — so the marker never lands in not-yet-drawn space. */}
        {markedPt && (
          <g
            style={{
              opacity: markerShown ? 1 : 0,
              transform: markerShown ? "translateY(0)" : "translateY(-8px)",
              transition:
                "opacity 360ms ease, transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <line
              x1={xOf(markedPt.doy)}
              x2={xOf(markedPt.doy)}
              y1={PAD.top - 4}
              y2={H - PAD.bottom}
              stroke="#ff5a3c"
              strokeWidth={2}
              strokeDasharray="4 4"
            />
            <circle
              cx={xOf(markedPt.doy)}
              cy={yOf(markedPt.avg)}
              r={6}
              fill="#ff5a3c"
              stroke="#ffffff"
              strokeWidth={2}
            />
            <text
              x={xOf(markedPt.doy)}
              y={PAD.top - 10}
              textAnchor="middle"
              fontSize={12}
              fill="#e94a2c"
              fontWeight={700}
              fontFamily="ui-sans-serif, system-ui"
            >
              your date · {markedPt.avg.toLocaleString()}
            </text>
          </g>
        )}
      </svg>
    </figure>
  );
}
