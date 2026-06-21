"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * Provenance flow — boxes-and-arrows showing how raw primary-source data
 * becomes a page render on BirthdayLab. Three rows = three real pipelines:
 *
 *   PRIMARY SOURCE  →  VENDORED CSV  →  BUILD SCRIPT  →  JSON OUTPUT  →  PAGE RENDER
 *   CDC + SSA          data/raw/*.csv   build-rarity     rarity-by-      / + /birth-month
 *                                       -data.ts         date.json       + /day-of-week
 *                                                                        + /birthday-twins
 *   CDC NVSR + VSRR    data/us-births-  build-birth-     (inline data    /birth-rate-trends
 *                      by-year.csv      rate-trends.ts   block)          + /birth-statistics
 *   SSA Trustees       data/ssa-period- build-life-      life-table      /age-calculator
 *                      life-table.csv   table.ts         -2023.json
 *
 * Animations (docs/08): columns fade in left-to-right on scroll, arrows
 * draw after the boxes land. Reduced-motion: final state.
 */
export default function ProvenanceFlowSVG() {
  const W = 1000;
  const H = 360;
  const PAD = { top: 50, right: 16, bottom: 30, left: 16 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const COL_LABELS = [
    "Primary source",
    "Vendored CSV",
    "Build script",
    "JSON output",
    "Page render",
  ];
  const colCount = COL_LABELS.length;
  const colW = innerW / colCount;
  const colCx = (i: number) => PAD.left + (i + 0.5) * colW;

  // 3 rows = the 3 actual pipelines. Each cell shows ~3 short lines.
  const rows: { lines: string[][] }[] = [
    {
      lines: [
        ["CDC/NCHS + SSA", "1994–2014", "(via FiveThirtyEight)"],
        ["data/raw/", "US_births_*.csv", "(daily)"],
        ["scripts/build-", "rarity-data.ts"],
        ["rarity-by-date.json", "sanity-gate.json"],
        ["/", "/birth-month", "/day-of-week-born", "/birthday-twins"],
      ],
    },
    {
      lines: [
        ["CDC Natality Trends", "+ NVSR + VSRR 43", "1909–2025"],
        ["data/", "us-births-by-", "year.csv"],
        ["scripts/build-", "birth-rate-", "trends.ts"],
        ["lib/birthRateTrends.ts", "(inline data block)"],
        ["/birth-rate-trends", "/birth-statistics"],
      ],
    },
    {
      lines: [
        ["SSA Period Life", "Table, 2023", "(2026 Trustees)"],
        ["data/ssa-period-", "life-table-", "2023.csv"],
        ["scripts/build-", "life-table.ts"],
        ["data/life-table-", "2023.json"],
        ["/age-calculator"],
      ],
    },
  ];
  const rowCount = rows.length;
  const rowH = innerH / rowCount;
  const rowCy = (i: number) => PAD.top + (i + 0.5) * rowH;

  const boxW = colW * 0.86;
  const boxH = rowH * 0.78;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className="mt-4">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="prov-title prov-desc"
        className="w-full h-auto"
      >
        <title id="prov-title">Provenance flow — sources to page</title>
        <desc id="prov-desc">
          A five-column flow diagram showing how primary-source data
          becomes a rendered page on BirthdayLab. Columns left to right:
          primary source, vendored CSV in repo, build-time script, JSON
          output, page render. Three rows show the three concrete
          pipelines on the site — the daily natality series, the
          1909–2025 annual series, and the SSA period life table.
        </desc>

        {/* Column headers */}
        {COL_LABELS.map((label, i) => (
          <text
            key={label}
            x={colCx(i)}
            y={PAD.top - 22}
            textAnchor="middle"
            fontSize={11}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
            style={{
              opacity: revealed ? 1 : 0,
              transition: `opacity 400ms ease ${i * 80}ms`,
            }}
          >
            {label.toUpperCase()}
          </text>
        ))}

        {/* Rows */}
        {rows.map((row, rowIdx) => {
          const cy = rowCy(rowIdx);
          return (
            <g key={rowIdx}>
              {/* Boxes per column */}
              {row.lines.map((textLines, colIdx) => {
                const cx = colCx(colIdx);
                const x = cx - boxW / 2;
                const y = cy - boxH / 2;
                const lineCount = textLines.length;
                const lineH = 12;
                const totalH = lineCount * lineH;
                const firstY = cy - totalH / 2 + lineH * 0.75;
                return (
                  <g
                    key={colIdx}
                    style={{
                      opacity: revealed ? 1 : 0,
                      transition: `opacity 500ms ease ${colIdx * 130 + rowIdx * 70}ms`,
                    }}
                  >
                    <rect
                      x={x}
                      y={y}
                      width={boxW}
                      height={boxH}
                      rx={6}
                      fill={
                        colIdx === 0
                          ? "#ffe2d9"
                          : colIdx === 4
                            ? "#cfe7ea"
                            : "#ffffff"
                      }
                      stroke="#0b0f1a"
                      strokeWidth={1}
                    />
                    {textLines.map((line, li) => (
                      <text
                        key={li}
                        x={cx}
                        y={firstY + li * lineH}
                        textAnchor="middle"
                        fontSize={10.5}
                        fill="#1a2030"
                        fontFamily="ui-sans-serif, system-ui"
                      >
                        {line}
                      </text>
                    ))}
                  </g>
                );
              })}
              {/* Arrows between boxes */}
              {[0, 1, 2, 3].map((i) => {
                const fromX = colCx(i) + boxW / 2;
                const toX = colCx(i + 1) - boxW / 2;
                return (
                  <g
                    key={`a-${i}`}
                    style={{
                      opacity: revealed ? 1 : 0,
                      transition: `opacity 400ms ease ${i * 130 + rowIdx * 70 + 200}ms`,
                    }}
                  >
                    <line
                      x1={fromX}
                      x2={toX - 4}
                      y1={cy}
                      y2={cy}
                      stroke="#0b0f1a"
                      strokeWidth={1.2}
                    />
                    <polygon
                      points={`${toX},${cy} ${toX - 6},${cy - 3.5} ${toX - 6},${cy + 3.5}`}
                      fill="#0b0f1a"
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        The three concrete pipelines on the site. Every page traces back
        to one of these flows, with the build-time scripts in{" "}
        <code>scripts/</code> and the resulting JSON in{" "}
        <code>data/</code> visible in the repo.
      </figcaption>
    </figure>
  );
}
