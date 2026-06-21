/**
 * Per-year weekend-gap-evolution check for /day-of-week-born.
 *
 * Reads the same raw FTE CSVs that drive scripts/build-rarity-data.ts (same
 * stitching: CDC 1994–2003 + SSA 2004–2014, the 2000–2003 SSA overlap
 * dropped) and computes, FOR EACH OF THE 21 YEARS, the gap
 *   ((weekday_avg_per_day − weekend_avg_per_day) / weekday_avg_per_day) × 100%.
 *
 * Emits data/day-of-week-stability.json for SSR consumption. Sanity-gated
 * against the dossier's stability anchors. The page's "Has the weekend gap
 * widened over time?" section rests on this script; if any anchor drifts,
 * the build fails.
 *
 * The trend on this page is genuinely real (Δ early-vs-late = +8.6 pp = 2×
 * the year-to-year stdev; R² = 0.77) — the OPPOSITE finding from
 * /birth-month's stability section. Both pages apply the same rule
 * (trendline only if the trend is statistically real); the calls differ
 * because the data differs.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const CDC_PATH = resolve(ROOT, "data/raw/US_births_1994-2003_CDC_NCHS.csv");
const SSA_PATH = resolve(ROOT, "data/raw/US_births_2000-2014_SSA.csv");
const OUT_PATH = resolve(ROOT, "data/day-of-week-stability.json");

type RawRow = { year: number; dow: number; births: number };

function parseCsv(path: string): RawRow[] {
  const text = readFileSync(path, "utf8");
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const [header, ...body] = lines;
  if (header !== "year,month,date_of_month,day_of_week,births") {
    throw new Error(`Unexpected header in ${path}: ${header}`);
  }
  return body.map((line) => {
    const [y, , , w, b] = line.split(",");
    return { year: Number(y), dow: Number(w), births: Number(b) };
  });
}

const cdc = parseCsv(CDC_PATH);
const ssa = parseCsv(SSA_PATH);
const daily = [
  ...cdc.filter((r) => r.year >= 1994 && r.year <= 2003),
  ...ssa.filter((r) => r.year >= 2004 && r.year <= 2014),
];

// Aggregate to (year, dow).
type Agg = { births: number; days: number };
const yd = new Map<string, Agg>();
const yk = (y: number, w: number) => `${y}-${w}`;
for (const r of daily) {
  const k = yk(r.year, r.dow);
  const cur = yd.get(k) ?? { births: 0, days: 0 };
  cur.births += r.births;
  cur.days += 1;
  yd.set(k, cur);
}

// Per-year weekday/weekend gap.
const YEARS = Array.from({ length: 21 }, (_, i) => 1994 + i);
type YearRow = {
  year: number;
  weekdayAvgPerDay: number;
  weekendAvgPerDay: number;
  gapPct: number;
};
const yearly: YearRow[] = YEARS.map((y) => {
  let wkdayBirths = 0;
  let wkdayDays = 0;
  let wkendBirths = 0;
  let wkendDays = 0;
  for (let w = 1; w <= 7; w++) {
    const a = yd.get(yk(y, w));
    if (!a) throw new Error(`Missing aggregate for ${y}/${w}`);
    if (w <= 5) {
      wkdayBirths += a.births;
      wkdayDays += a.days;
    } else {
      wkendBirths += a.births;
      wkendDays += a.days;
    }
  }
  const weekdayAvgPerDay = wkdayBirths / wkdayDays;
  const weekendAvgPerDay = wkendBirths / wkendDays;
  const gapPct = ((weekdayAvgPerDay - weekendAvgPerDay) / weekdayAvgPerDay) * 100;
  return { year: y, weekdayAvgPerDay, weekendAvgPerDay, gapPct };
});

// Aggregate stats.
const gaps = yearly.map((y) => y.gapPct);
const mean = gaps.reduce((s, x) => s + x, 0) / gaps.length;
const variance =
  gaps.reduce((s, x) => s + (x - mean) ** 2, 0) / (gaps.length - 1);
const stdev = Math.sqrt(variance);
const min = Math.min(...gaps);
const max = Math.max(...gaps);
const minYear = yearly.find((y) => y.gapPct === min)!.year;
const maxYear = yearly.find((y) => y.gapPct === max)!.year;
const early7Mean = yearly.slice(0, 7).reduce((s, y) => s + y.gapPct, 0) / 7;
const late7Mean = yearly.slice(-7).reduce((s, y) => s + y.gapPct, 0) / 7;
const earlyLateDelta = late7Mean - early7Mean;

// Linear regression: gap ~ a * yearIdx + b, where yearIdx = year - 1994.
const xs = yearly.map((y) => y.year - 1994);
const n = xs.length;
const sumX = xs.reduce((s, x) => s + x, 0);
const sumY = gaps.reduce((s, y) => s + y, 0);
const sumXY = xs.reduce((s, x, i) => s + x * gaps[i], 0);
const sumXX = xs.reduce((s, x) => s + x * x, 0);
const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
const intercept = (sumY - slope * sumX) / n;
const meanY = sumY / n;
const ssRes = gaps.reduce(
  (s, y, i) => s + (y - (slope * xs[i] + intercept)) ** 2,
  0
);
const ssTot = gaps.reduce((s, y) => s + (y - meanY) ** 2, 0);
const rSquared = 1 - ssRes / ssTot;

// ─── Sanity gate ─────────────────────────────────────────────────────────
type Anchor = { label: string; expected: number; actual: number; tol: number };
const anchors: Anchor[] = [
  { label: "1994 gap %", expected: 26.63, actual: yearly[0].gapPct, tol: 0.05 },
  { label: "2014 gap %", expected: 35.55, actual: yearly[20].gapPct, tol: 0.05 },
  { label: "Peak gap %", expected: 38.88, actual: max, tol: 0.05 },
  { label: "Peak year", expected: 2009, actual: maxYear, tol: 1 }, // 2009 or 2010 acceptable
  { label: "21-year mean %", expected: 34.22, actual: mean, tol: 0.05 },
  { label: "Year-to-year stdev pp", expected: 4.22, actual: stdev, tol: 0.1 },
  { label: "Early-7 mean (1994-2000) %", expected: 29.00, actual: early7Mean, tol: 0.05 },
  { label: "Late-7 mean (2008-2014) %", expected: 37.63, actual: late7Mean, tol: 0.05 },
  { label: "Early→late delta pp", expected: 8.63, actual: earlyLateDelta, tol: 0.1 },
  { label: "Linear slope pp/year", expected: 0.60, actual: slope, tol: 0.02 },
  { label: "R²", expected: 0.77, actual: rSquared, tol: 0.02 },
];

console.log("Day-of-week stability sanity gate (per-year weekend gap):");
let failed = 0;
for (const a of anchors) {
  const d = Math.abs(a.actual - a.expected);
  const pass = d <= a.tol;
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(34)}  expected ${a.expected}  actual ${a.actual.toFixed(4)}  (Δ${d.toFixed(3)})`
  );
}
if (failed > 0) {
  throw new Error(
    `${failed} day-of-week stability anchor(s) drifted — raw FTE data disagrees with dossier. STOP — bring this to the human.`
  );
}

// Cross-consistency: 21-year mean should match the rarity-data's static
// weekendGapPct anchor of ~34% within ±0.5 pp.
const STATIC_GAP = 34.0;
const xConsistDiff = Math.abs(mean - STATIC_GAP);
const xConsistPass = xConsistDiff <= 0.5;
console.log(
  `  ${xConsistPass ? "PASS" : "FAIL"}  cross-consistency vs static ~${STATIC_GAP}%  per-year mean ${mean.toFixed(3)}%  (Δ${xConsistDiff.toFixed(3)} pp)`
);
if (!xConsistPass) {
  throw new Error(
    `Per-year mean ${mean.toFixed(3)}% disagrees with static rarity anchor ~${STATIC_GAP}% by more than ±0.5pp.`
  );
}

// ─── Write output ────────────────────────────────────────────────────────
const out = {
  source:
    "Per-year weekday/weekend aggregation from data/raw/US_births_1994-2003_CDC_NCHS.csv (1994-2003) + data/raw/US_births_2000-2014_SSA.csv (2004-2014). Same stitching as scripts/build-rarity-data.ts.",
  generated: new Date().toISOString().slice(0, 10),
  yearly: yearly.map((y) => ({
    year: y.year,
    weekdayAvgPerDay: Math.round(y.weekdayAvgPerDay),
    weekendAvgPerDay: Math.round(y.weekendAvgPerDay),
    gapPct: Number(y.gapPct.toFixed(3)),
  })),
  stats: {
    n: yearly.length,
    meanPct: Number(mean.toFixed(3)),
    stdevPct: Number(stdev.toFixed(3)),
    minPct: Number(min.toFixed(3)),
    maxPct: Number(max.toFixed(3)),
    minYear,
    maxYear,
    early7MeanPct: Number(early7Mean.toFixed(3)),
    late7MeanPct: Number(late7Mean.toFixed(3)),
    earlyLateDeltaPp: Number(earlyLateDelta.toFixed(3)),
    linearSlopePpPerYear: Number(slope.toFixed(4)),
    linearInterceptPct: Number(intercept.toFixed(3)),
    rSquared: Number(rSquared.toFixed(4)),
  },
};

writeFileSync(OUT_PATH, JSON.stringify(out, null, 2));
const sizeKb = (JSON.stringify(out).length / 1024).toFixed(1);
console.log(`\nWrote ${OUT_PATH} (${sizeKb} KB, ${yearly.length} years).`);
