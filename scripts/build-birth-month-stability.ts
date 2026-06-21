/**
 * Per-year seasonal-stability check for /birth-month.
 *
 * Reads the same raw FTE CSVs that drive scripts/build-rarity-data.ts and
 * computes the Sept-vs-January premium ((sept_avg − jan_avg) / jan_avg ×
 * 100%) FOR EACH OF THE 21 YEARS. Emits data/birth-month-stability.json for
 * SSR consumption. Sanity-gated against the dossier's stability anchors.
 *
 * The finding the page makes ("stable in mean across the 21-year window
 * despite documented fertility decline") rests on this script. If any
 * anchor drifts, the build fails.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const CDC_PATH = resolve(ROOT, "data/raw/US_births_1994-2003_CDC_NCHS.csv");
const SSA_PATH = resolve(ROOT, "data/raw/US_births_2000-2014_SSA.csv");
const OUT_PATH = resolve(ROOT, "data/birth-month-stability.json");

type Row = { year: number; month: number; births: number; days: number };

function parseCsv(path: string): { year: number; month: number; births: number }[] {
  const text = readFileSync(path, "utf8");
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const [header, ...body] = lines;
  if (header !== "year,month,date_of_month,day_of_week,births") {
    throw new Error(`Unexpected header in ${path}: ${header}`);
  }
  return body.map((line) => {
    const [y, m, , , b] = line.split(",");
    return { year: Number(y), month: Number(m), births: Number(b) };
  });
}

// Same stitching as build-rarity-data.ts: CDC for 1994–2003, SSA for 2004–2014
// (the SSA 2000–2003 overlap is dropped).
const cdc = parseCsv(CDC_PATH);
const ssa = parseCsv(SSA_PATH);
const daily = [
  ...cdc.filter((r) => r.year >= 1994 && r.year <= 2003),
  ...ssa.filter((r) => r.year >= 2004 && r.year <= 2014),
];

// Aggregate to year × month with day count.
const ymKey = (y: number, m: number) => `${y}-${m}`;
const ym = new Map<string, { year: number; month: number; births: number; days: number }>();
for (const r of daily) {
  const k = ymKey(r.year, r.month);
  const cur = ym.get(k) ?? { year: r.year, month: r.month, births: 0, days: 0 };
  cur.births += r.births;
  cur.days += 1;
  ym.set(k, cur);
}

// Compute per-year Sept/Jan averages and the premium.
const YEARS = Array.from({ length: 21 }, (_, i) => 1994 + i);
type YearRow = {
  year: number;
  septAvgPerDay: number;
  janAvgPerDay: number;
  premiumPct: number;
};
const yearly: YearRow[] = YEARS.map((y) => {
  const sept = ym.get(ymKey(y, 9));
  const jan = ym.get(ymKey(y, 1));
  if (!sept || !jan) throw new Error(`Missing month aggregate for ${y}`);
  const septAvgPerDay = sept.births / sept.days;
  const janAvgPerDay = jan.births / jan.days;
  const premiumPct = ((septAvgPerDay - janAvgPerDay) / janAvgPerDay) * 100;
  return { year: y, septAvgPerDay, janAvgPerDay, premiumPct };
});

// Aggregate stats.
const premiums = yearly.map((y) => y.premiumPct);
const mean = premiums.reduce((s, x) => s + x, 0) / premiums.length;
const variance = premiums.reduce((s, x) => s + (x - mean) ** 2, 0) / premiums.length;
const stdev = Math.sqrt(variance);
const min = Math.min(...premiums);
const max = Math.max(...premiums);
const minYear = yearly.find((y) => y.premiumPct === min)!.year;
const maxYear = yearly.find((y) => y.premiumPct === max)!.year;
const early7Mean =
  yearly.slice(0, 7).reduce((s, y) => s + y.premiumPct, 0) / 7;
const late7Mean =
  yearly.slice(-7).reduce((s, y) => s + y.premiumPct, 0) / 7;
const earlyLateDelta = late7Mean - early7Mean;

// ─── Sanity gate ─────────────────────────────────────────────────────────
type Anchor = { label: string; expected: number; actual: number; tol: number; kind: "abs" | "rel" };
const anchors: Anchor[] = [
  { label: "21-year mean premium %", expected: 10.20, actual: mean, tol: 0.1, kind: "abs" },
  { label: "Premium min %", expected: 5.60, actual: min, tol: 0.1, kind: "abs" },
  { label: "Premium max %", expected: 13.85, actual: max, tol: 0.1, kind: "abs" },
  { label: "Premium min year", expected: 2001, actual: minYear, tol: 0, kind: "abs" },
  { label: "Premium max year", expected: 2006, actual: maxYear, tol: 0, kind: "abs" },
  { label: "Early-7 mean (1994-2000) %", expected: 10.36, actual: early7Mean, tol: 0.1, kind: "abs" },
  { label: "Late-7 mean (2008-2014) %", expected: 9.95, actual: late7Mean, tol: 0.1, kind: "abs" },
  { label: "Early→late delta pp", expected: -0.40, actual: earlyLateDelta, tol: 0.1, kind: "abs" },
];

console.log("Birth-month stability sanity gate (per-year Sept/Jan premium):");
let failed = 0;
for (const a of anchors) {
  let pass: boolean;
  let diffLabel: string;
  if (a.kind === "abs") {
    const d = Math.abs(a.actual - a.expected);
    pass = d <= a.tol;
    diffLabel = `${d.toFixed(3)}`;
  } else {
    const d = Math.abs(a.actual - a.expected) / a.expected;
    pass = d <= a.tol;
    diffLabel = `${(d * 100).toFixed(3)}%`;
  }
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(32)}  expected ${a.expected}  actual ${typeof a.actual === "number" ? a.actual.toFixed(4) : a.actual}  (Δ${diffLabel})`
  );
}
if (failed > 0) {
  throw new Error(
    `${failed} stability anchor(s) drifted — raw FTE data disagrees with dossier.`
  );
}

// Cross-consistency check: aggregate mean must match the dossier-locked
// per-day figures within the existing rarity gate.
// (Sept 11,764/day, Jan 10,678/day → premium 10.18%)
const agg = ((11764 - 10678) / 10678) * 100;
if (Math.abs(agg - mean) > 0.05) {
  throw new Error(
    `Aggregate-vs-year-mean inconsistency: aggregate-implied premium ${agg.toFixed(3)}% vs year-mean ${mean.toFixed(3)}%.`
  );
}
console.log(
  `  PASS  aggregate-implied premium (${agg.toFixed(3)}%) matches per-year mean (${mean.toFixed(3)}%)`
);

// ─── Write output ────────────────────────────────────────────────────────
const out = {
  source:
    "Per-year Sept/Jan aggregation from data/raw/US_births_1994-2003_CDC_NCHS.csv (1994-2003) + data/raw/US_births_2000-2014_SSA.csv (2004-2014). Same stitching as scripts/build-rarity-data.ts.",
  generated: new Date().toISOString().slice(0, 10),
  yearly: yearly.map((y) => ({
    year: y.year,
    septAvgPerDay: Math.round(y.septAvgPerDay),
    janAvgPerDay: Math.round(y.janAvgPerDay),
    premiumPct: Number(y.premiumPct.toFixed(3)),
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
  },
};

writeFileSync(OUT_PATH, JSON.stringify(out, null, 2));
const sizeKb = (JSON.stringify(out).length / 1024).toFixed(1);
console.log(`\nWrote ${OUT_PATH} (${sizeKb} KB, ${yearly.length} years).`);
