"use client";

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";
import { TRENDS, type TrendRow } from "@/lib/birthRateTrends";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * Signature chart for /birth-rate-trends. 1909–2025 line with:
 *   - Births / GFR series toggle (both dense in the CSV; no TFR column).
 *   - Scroll-into-view path reveal via stroke-dashoffset (SSR-final
 *     state pattern; the chart is correct in the SSR HTML, the entrance
 *     animation only fires for below-fold + motion-OK users).
 *   - Interactive scrubber: pointer (mouse + touch + pen) and keyboard
 *     (←/→/Home/End). Tooltip reads the focused year's data; aria-live
 *     polite announces value changes.
 *   - 2025 is provisional — styled with a lighter stroke + asterisk
 *     in any year label that shows it.
 *
 * No live ticker (per docs/08 "live element where apt" — a historical
 * trend is not a rate). The scroll-draw + scrub + count-up satisfy the
 * standard.
 */

type Series = "births" | "gfr";

type Anno =
  | { kind: "point"; year: number; label: string; align: "above" | "below" }
  | { kind: "band"; yearStart: number; yearEnd: number; label: string };

const ANNOTATIONS: Anno[] = [
  // Point annotations — existing landmarks + 1972 below-replacement + 2020 COVID dip.
  { kind: "point", year: 1957, label: "1957 · Baby Boom peak", align: "above" },
  { kind: "point", year: 1972, label: "1972 · below replacement", align: "below" },
  { kind: "point", year: 1973, label: "1973 · 1970s trough", align: "below" },
  { kind: "point", year: 1990, label: "1990 · echo boom", align: "above" },
  { kind: "point", year: 2007, label: "2007 · all-time peak", align: "above" },
  { kind: "point", year: 2020, label: "2020 · COVID dip", align: "below" },
  { kind: "point", year: 2023, label: "2023", align: "below" },
  // Band annotations — events that affect a multi-year window. Rendered as
  // soft vertical shaded strips behind the line, with a label rotated up
  // top of the band.
  { kind: "band", yearStart: 1918, yearEnd: 1919, label: "1918-19 flu" },
  { kind: "band", yearStart: 1942, yearEnd: 1947, label: "WWII / Baby Boom start" },
  { kind: "band", yearStart: 2008, yearEnd: 2010, label: "2008-10 recession decline" },
];

const W = 1000;
const H = 380;
const PAD = { top: 28, right: 28, bottom: 44, left: 60 };
const innerW = W - PAD.left - PAD.right;
const innerH = H - PAD.top - PAD.bottom;

function nearestYear(rows: TrendRow[], year: number): TrendRow {
  return (
    rows.find((r) => r.year === year) ??
    rows.reduce((best, r) =>
      Math.abs(r.year - year) < Math.abs(best.year - year) ? r : best
    )
  );
}

export default function HistoricalTrendChart() {
  const [series, setSeries] = useState<Series>("births");
  const [focusYear, setFocusYear] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  const yMin = TRENDS.yearRange.min;
  const yMax = TRENDS.yearRange.max;
  const xOf = useCallback(
    (year: number) =>
      PAD.left + ((year - yMin) / (yMax - yMin)) * innerW,
    [yMin, yMax]
  );

  // Series-specific y-domain.
  const seriesRows: { year: number; value: number; provisional: boolean }[] = useMemo(() => {
    if (series === "births") {
      return TRENDS.rows.map((r) => ({
        year: r.year,
        value: r.births,
        provisional: r.year === TRENDS.provisionalYear,
      }));
    }
    return TRENDS.rows
      .filter((r) => r.gfr !== null)
      .map((r) => ({
        year: r.year,
        value: r.gfr as number,
        provisional: r.year === TRENDS.provisionalYear,
      }));
  }, [series]);

  const yDomain = useMemo(() => {
    if (series === "births") return { min: 0, max: 5_000_000 };
    // GFR range across the series. Padded to round numbers.
    return { min: 0, max: 140 };
  }, [series]);

  const yOf = useCallback(
    (v: number) =>
      PAD.top +
      innerH -
      ((v - yDomain.min) / (yDomain.max - yDomain.min)) * innerH,
    [yDomain]
  );

  // Build the line path. Split into a final-year segment so 2025
  // provisional can be styled distinctly (lighter, dashed).
  const { stablePath, provPath, pathLen } = useMemo(() => {
    const stable = seriesRows.filter((r) => !r.provisional);
    const prov = seriesRows.filter((r) => r.provisional);
    let stablePath = "";
    let len = 0;
    if (stable.length > 0) {
      stable.forEach((r, i) => {
        const x = xOf(r.year);
        const y = yOf(r.value);
        stablePath += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)} `;
        if (i > 0) {
          const px = xOf(stable[i - 1].year);
          const py = yOf(stable[i - 1].value);
          len += Math.hypot(x - px, y - py);
        }
      });
    }
    // Provisional segment: connect from last stable year to provisional.
    let prov2 = "";
    if (prov.length > 0 && stable.length > 0) {
      const lastStable = stable[stable.length - 1];
      const p = prov[0];
      prov2 =
        `M${xOf(lastStable.year).toFixed(2)} ${yOf(lastStable.value).toFixed(2)} ` +
        `L${xOf(p.year).toFixed(2)} ${yOf(p.value).toFixed(2)}`;
    }
    return { stablePath, provPath: prov2, pathLen: Math.ceil(len) };
  }, [seriesRows, xOf, yOf]);

  // X axis ticks at canonical years.
  const xTicks = [1909, 1930, 1950, 1970, 1990, 2010, 2025];
  const yTicks =
    series === "births"
      ? [0, 1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000]
      : [0, 20, 40, 60, 80, 100, 120, 140];

  // Pointer + keyboard scrubber.
  const svgRef = useRef<SVGSVGElement>(null);

  const handlePointer = (e: ReactPointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    if (relX < PAD.left || relX > W - PAD.right) {
      return;
    }
    const yearFloat =
      yMin + ((relX - PAD.left) / innerW) * (yMax - yMin);
    setFocusYear(Math.round(yearFloat));
  };
  const handleLeave = () => setFocusYear(null);

  const handleKey = (e: ReactKeyboardEvent<SVGSVGElement>) => {
    let target = focusYear ?? Math.round((yMin + yMax) / 2);
    if (e.key === "ArrowLeft") target = Math.max(yMin, target - 1);
    else if (e.key === "ArrowRight") target = Math.min(yMax, target + 1);
    else if (e.key === "Home") target = yMin;
    else if (e.key === "End") target = yMax;
    else return;
    e.preventDefault();
    setFocusYear(target);
  };

  const focusedRow =
    focusYear !== null ? nearestYear(TRENDS.rows, focusYear) : null;
  const focusedSeriesValue =
    series === "births" ? focusedRow?.births : focusedRow?.gfr ?? null;
  const showFocus =
    focusedRow !== null &&
    focusedSeriesValue !== null &&
    focusedSeriesValue !== undefined;

  const isProvisional = focusedRow?.year === TRENDS.provisionalYear;

  // Reduced-motion + below-fold: revealed flips false → animate; otherwise stays true.
  // dasharray/offset only applied when path-reveal is active.
  const stableStyle: CSSProperties = {
    strokeDasharray: pathLen,
    strokeDashoffset: revealed ? 0 : pathLen,
    transition: "stroke-dashoffset 1600ms cubic-bezier(0.22, 1, 0.36, 1)",
  };

  return (
    <figure ref={containerRef}>
      <div className="flex items-center justify-between gap-4 mb-3">
        <p className="text-sm font-semibold text-ink-900">
          U.S. births and general fertility rate, {yMin}–{yMax}
        </p>
        <div role="tablist" aria-label="Series" className="inline-flex rounded-lg border border-ink-200 bg-white text-sm overflow-hidden">
          <button
            type="button"
            role="tab"
            aria-selected={series === "births"}
            onClick={() => setSeries("births")}
            className={`px-3 py-2 min-h-[44px] sm:min-h-0 ${
              series === "births"
                ? "bg-accent text-white"
                : "text-ink-700 hover:bg-ink-50"
            }`}
          >
            Births
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={series === "gfr"}
            onClick={() => setSeries("gfr")}
            className={`px-3 py-2 min-h-[44px] sm:min-h-0 border-l border-ink-200 ${
              series === "gfr"
                ? "bg-accent text-white"
                : "text-ink-700 hover:bg-ink-50"
            }`}
          >
            GFR (per 1,000 women 15–44)
          </button>
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="trend-title trend-desc"
        tabIndex={0}
        className="w-full h-auto outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={handleLeave}
        onKeyDown={handleKey}
      >
        <title id="trend-title">
          U.S. births and general fertility rate by year, {yMin}–{yMax}
        </title>
        <desc id="trend-desc">
          Line chart of U.S. births from {yMin} to {yMax}, with a toggle
          to view the general fertility rate (births per 1,000 women aged
          15–44). Births peak at 4,316,233 in 2007 and decline to about
          3.6 million by the mid-2020s. Historical events are overlaid as
          shaded bands (1918-19 flu pandemic, WWII and the Baby Boom
          start from 1942 to 1947, 2008-10 post-recession decline) and
          point markers (1957 Baby Boom peak, 1972 below-replacement
          crossing, 1973 trough, 1990 echo boom, 2007 all-time peak,
          2020 COVID dip, 2023). 2025 is provisional. Use the arrow
          keys, Home, End, or pointer to scrub the curve and read any
          year's value.
        </desc>

        {/* Y gridlines + labels */}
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
              {series === "births"
                ? v === 0
                  ? "0"
                  : `${(v / 1_000_000).toFixed(0)}M`
                : `${v}`}
            </text>
          </g>
        ))}

        {/* X ticks */}
        {xTicks.map((yr) => (
          <g key={yr}>
            <line
              x1={xOf(yr)}
              x2={xOf(yr)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#9aa1ae"
            />
            <text
              x={xOf(yr)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={11}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {yr === TRENDS.provisionalYear ? `${yr}*` : yr}
            </text>
          </g>
        ))}

        {/* Series line — stable years */}
        <path
          d={stablePath}
          fill="none"
          stroke="#e94a2c"
          strokeWidth={2}
          strokeLinejoin="round"
          strokeLinecap="round"
          style={stableStyle}
        />
        {/* Provisional final segment — lighter + dashed */}
        {provPath && (
          <path
            d={provPath}
            fill="none"
            stroke="#e94a2c"
            strokeWidth={2}
            strokeDasharray="4 4"
            opacity={revealed ? 0.65 : 0}
            style={{
              transition: "opacity 600ms ease 1500ms",
            }}
          />
        )}

        {/* Band annotations — soft vertical shaded strips behind the line.
            Drawn BEFORE the line so they sit underneath. */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 700ms ease 1100ms",
          }}
        >
          {ANNOTATIONS.filter(
            (a): a is Extract<Anno, { kind: "band" }> => a.kind === "band"
          ).map((a) => {
            const x1 = xOf(a.yearStart);
            const x2 = xOf(a.yearEnd);
            const bandW = x2 - x1;
            return (
              <g key={`band-${a.yearStart}-${a.yearEnd}`}>
                <rect
                  x={x1}
                  y={PAD.top}
                  width={bandW}
                  height={innerH}
                  fill="#9aa1ae"
                  fillOpacity={0.12}
                />
                <text
                  x={x1 + bandW / 2}
                  y={PAD.top + 12}
                  textAnchor="middle"
                  fontSize={10}
                  fontWeight={600}
                  fill="#4b5160"
                  fontFamily="ui-sans-serif, system-ui"
                >
                  {a.label}
                </text>
              </g>
            );
          })}
        </g>

        {/* Point annotations — fade in after the line draws */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 600ms ease 1300ms",
          }}
        >
          {ANNOTATIONS.filter(
            (a): a is Extract<Anno, { kind: "point" }> => a.kind === "point"
          ).map((a) => {
            const r = TRENDS.rows.find((row) => row.year === a.year);
            if (!r) return null;
            const value = series === "births" ? r.births : r.gfr;
            if (value === null || value === undefined) return null;
            const x = xOf(a.year);
            const y = yOf(value);
            const ly = a.align === "above" ? y - 14 : y + 22;
            return (
              <g key={`point-${a.year}`}>
                <circle cx={x} cy={y} r={3.5} fill="#0e6b78" />
                <text
                  x={x}
                  y={ly}
                  textAnchor={x > W * 0.7 ? "end" : x < W * 0.2 ? "start" : "middle"}
                  fontSize={11}
                  fontWeight={600}
                  fill="#1a2030"
                  fontFamily="ui-sans-serif, system-ui"
                >
                  {a.label}
                </text>
              </g>
            );
          })}
        </g>

        {/* Scrubber needle + dot */}
        {showFocus && focusedRow && (
          <g>
            <line
              x1={xOf(focusedRow.year)}
              x2={xOf(focusedRow.year)}
              y1={PAD.top - 6}
              y2={H - PAD.bottom}
              stroke="#1a2030"
              strokeWidth={1}
              strokeDasharray="3 4"
            />
            <circle
              cx={xOf(focusedRow.year)}
              cy={yOf(focusedSeriesValue as number)}
              r={6}
              fill="#ff5a3c"
              stroke="#fff"
              strokeWidth={2}
            />
          </g>
        )}
      </svg>

      {/* Tooltip / scrub readout */}
      <div
        aria-live="polite"
        className="mt-2 min-h-[2.5rem] text-sm text-ink-700"
      >
        {showFocus && focusedRow ? (
          <>
            <strong className="text-ink-950 tabular-nums">
              {focusedRow.year}
              {isProvisional ? "*" : ""}
            </strong>
            {" — "}
            {series === "births" ? (
              <>
                <strong className="tabular-nums">
                  {focusedRow.births.toLocaleString()}
                </strong>{" "}
                births
                {focusedRow.gfr !== null ? (
                  <>
                    {" · GFR "}
                    <strong className="tabular-nums">
                      {focusedRow.gfr.toFixed(1)}
                    </strong>{" "}
                    per 1,000 women 15–44
                  </>
                ) : null}
              </>
            ) : (
              <>
                <strong className="tabular-nums">
                  {focusedRow.gfr?.toFixed(1)}
                </strong>{" "}
                births per 1,000 women 15–44 (GFR)
                {" · "}
                <strong className="tabular-nums">
                  {focusedRow.births.toLocaleString()}
                </strong>{" "}
                births that year
              </>
            )}
            {isProvisional ? (
              <span className="ml-2 text-xs text-ink-500">*provisional</span>
            ) : null}
          </>
        ) : (
          <span className="text-ink-500">
            Move the pointer over the chart, or focus it and use ← → Home
            End, to scrub any year's value.
          </span>
        )}
      </div>
    </figure>
  );
}
