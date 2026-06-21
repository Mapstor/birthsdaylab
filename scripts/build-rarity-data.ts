/**
 * Build the static rarity JSON consumed by the homepage tool.
 *
 * Inputs (vendored under CC BY 4.0):
 *   data/raw/US_births_1994-2003_CDC_NCHS.csv
 *   data/raw/US_births_2000-2014_SSA.csv
 *
 * Series: CDC/NCHS 1994–2003 + SSA 2004–2014 (the SSA 2000–2003 overlap is
 * dropped). 21 continuous years.
 *
 * Output: data/rarity-by-date.json
 *
 * Sanity gate: throws if any anchor figure from the dossier deviates by more
 * than 1% from the computed value. If it throws, we do not ship — the dossier
 * and the source no longer agree, and somebody (a human) needs to look at it.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const CDC_PATH = resolve(ROOT, "data/raw/US_births_1994-2003_CDC_NCHS.csv");
const SSA_PATH = resolve(ROOT, "data/raw/US_births_2000-2014_SSA.csv");
const OUT_PATH = resolve(ROOT, "data/rarity-by-date.json");

type Row = {
  year: number;
  month: number;
  day: number;
  dow: number; // 1=Mon … 7=Sun
  births: number;
};

function parseCsv(path: string): Row[] {
  const text = readFileSync(path, "utf8");
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const [header, ...body] = lines;
  if (header !== "year,month,date_of_month,day_of_week,births") {
    throw new Error(`Unexpected header in ${path}: ${header}`);
  }
  return body.map((line) => {
    const [y, m, d, w, b] = line.split(",");
    return {
      year: Number(y),
      month: Number(m),
      day: Number(d),
      dow: Number(w),
      births: Number(b),
    };
  });
}

const cdc = parseCsv(CDC_PATH); // 1994–2003
const ssa = parseCsv(SSA_PATH); // 2000–2014

// Take CDC for 1994–2003 and SSA for 2004–2014. Drop the 2000–2003 SSA overlap.
const rows: Row[] = [
  ...cdc.filter((r) => r.year >= 1994 && r.year <= 2003),
  ...ssa.filter((r) => r.year >= 2004 && r.year <= 2014),
];

if (rows.length === 0) {
  throw new Error("No rows after splice — check input files.");
}

// ---------- Aggregate by (month, day) ----------
type DateAgg = {
  month: number;
  day: number;
  total: number;
  occurrences: number;
};
const byDate = new Map<string, DateAgg>();
for (const r of rows) {
  const key = `${r.month}-${r.day}`;
  const existing = byDate.get(key);
  if (existing) {
    existing.total += r.births;
    existing.occurrences += 1;
  } else {
    byDate.set(key, {
      month: r.month,
      day: r.day,
      total: r.births,
      occurrences: 1,
    });
  }
}

// ---------- Totals & averages ----------
const totalBirths = rows.reduce((s, r) => s + r.births, 0);
const totalYears = 21; // 1994–2014 inclusive
const meanPerDay = totalBirths / rows.length;

const allDates = Array.from(byDate.values()).map((d) => ({
  ...d,
  mmdd: `${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`,
  avgPerYear: d.total / d.occurrences, // per-occurrence average
  share: d.total / totalBirths,
}));

// ---------- Ranking ----------
// Rank the 365 NON-LEAP dates by avgPerYear (1 = most common). Feb 29 is
// excluded from this ranking by design (its per-occurrence average is near-
// normal and would understate its actual rarity) — see lib/rarity.ts and the
// page prose. Feb 29 carries its own framing (share of all births, ~22% of a
// normal day's share).
const nonLeap = allDates.filter((d) => !(d.month === 2 && d.day === 29));
const leap = allDates.find((d) => d.month === 2 && d.day === 29);
if (!leap) throw new Error("Feb 29 missing from aggregated data — impossible.");

nonLeap.sort((a, b) => b.avgPerYear - a.avgPerYear);
const rankedNonLeap = nonLeap.map((d, i) => ({
  ...d,
  rank: i + 1,
  // Higher percentile = more common. Plain framing: "X% of dates are rarer".
  percentile: ((365 - (i + 1)) / 364) * 100,
  isLeap: false as const,
}));

const leapEntry = {
  ...leap,
  rank: null,
  percentile: null,
  isLeap: true as const,
  // Feb 29's "share of a normal day's share": its share / (1/365).
  shareOfNormalDay: leap.share / (1 / 365),
};

const dates = [...rankedNonLeap, leapEntry].sort((a, b) => {
  const am = a.month * 100 + a.day;
  const bm = b.month * 100 + b.day;
  return am - bm;
});

// ---------- Weekday aggregate ----------
type DowAgg = { count: number; births: number };
const dowMap = new Map<number, DowAgg>();
for (const r of rows) {
  const a = dowMap.get(r.dow) ?? { count: 0, births: 0 };
  a.count += 1;
  a.births += r.births;
  dowMap.set(r.dow, a);
}
const DOW_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DOW_FULL = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const weekday = Array.from(dowMap.entries())
  .map(([dow, a]) => ({
    dow,
    name: DOW_NAMES[dow - 1],
    fullName: DOW_FULL[dow - 1],
    avgPerOccurrence: a.births / a.count,
    totalBirths: a.births,
    occurrences: a.count,
  }))
  .sort((a, b) => a.dow - b.dow);

const weekdayPeak = [...weekday].sort(
  (a, b) => b.avgPerOccurrence - a.avgPerOccurrence
)[0];
const weekdayLow = [...weekday].sort(
  (a, b) => a.avgPerOccurrence - b.avgPerOccurrence
)[0];
const weekdayAvg =
  weekday.filter((d) => d.dow <= 5).reduce((s, d) => s + d.avgPerOccurrence, 0) /
  5;
const weekendAvg =
  weekday.filter((d) => d.dow >= 6).reduce((s, d) => s + d.avgPerOccurrence, 0) /
  2;
const weekendGapPct = ((weekdayAvg - weekendAvg) / weekdayAvg) * 100;

// ---------- Monthly aggregate ----------
type MoAgg = { count: number; births: number };
const moMap = new Map<number, MoAgg>();
for (const r of rows) {
  const a = moMap.get(r.month) ?? { count: 0, births: 0 };
  a.count += 1;
  a.births += r.births;
  moMap.set(r.month, a);
}
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const monthly = Array.from(moMap.entries())
  .map(([month, a]) => ({
    month,
    name: MONTH_NAMES[month - 1],
    avgPerDay: a.births / a.count,
    totalBirths: a.births,
    share: a.births / totalBirths,
  }))
  .sort((a, b) => a.month - b.month);

// ---------- Per-month detail: top-5, extrema, within-month spread ----------
// Feb 29 is excluded from per-month rankings (consistent with how the global
// ranking treats it). The spread metric is (max - min) / min, matching the
// page's existing "September is ~10% above January" framing.
type MonthDetail = {
  month: number;
  name: string;
  top5: { mmdd: string; day: number; avgPerYear: number }[];
  highest: { mmdd: string; day: number; avgPerYear: number };
  lowest: { mmdd: string; day: number; avgPerYear: number };
  spreadPct: number; // (max - min) / min × 100
};
const monthDetail: MonthDetail[] = [];
for (let m = 1; m <= 12; m++) {
  const monthDates = allDates
    .filter((d) => d.month === m && !(d.month === 2 && d.day === 29))
    .map((d) => ({
      mmdd: `${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`,
      day: d.day,
      avgPerYear: d.avgPerYear,
    }))
    .sort((a, b) => b.avgPerYear - a.avgPerYear);
  if (monthDates.length === 0) throw new Error(`No dates for month ${m}`);
  const top5 = monthDates.slice(0, 5);
  const highest = monthDates[0];
  const lowest = monthDates[monthDates.length - 1];
  const spreadPct =
    ((highest.avgPerYear - lowest.avgPerYear) / lowest.avgPerYear) * 100;
  monthDetail.push({
    month: m,
    name: MONTH_NAMES[m - 1],
    top5,
    highest,
    lowest,
    spreadPct,
  });
}

// ---------- Sanity gate ----------
// Default: ±1% relative. Some dossier figures are stated rounded to whole
// percentage points (e.g. "weekends average 34% fewer"); for those, an absolute
// percentage-point tolerance is the correct semantic match.
const REL_TOL = 0.01;
type Anchor = {
  label: string;
  expected: number;
  actual: number;
  tol?: { kind: "rel"; value: number } | { kind: "absPp"; value: number };
};
const anchors: Anchor[] = [];

function check(
  label: string,
  expected: number,
  actual: number,
  tol?: Anchor["tol"]
) {
  anchors.push({ label, expected, actual, tol });
}

function get(mmdd: string): number {
  const d = dates.find(
    (x) =>
      `${String(x.month).padStart(2, "0")}-${String(x.day).padStart(2, "0")}` ===
      mmdd
  );
  if (!d) throw new Error(`Missing date ${mmdd}`);
  return d.avgPerYear;
}

// Dossier-verified anchors (all in dossiers/rarity-hero.md §3)
check("Total births 1994–2014", 85_386_227, totalBirths);
check("Sep 9 avg/yr", 12_301, get("09-09"));
check("Sep 19 avg/yr", 12_229, get("09-19"));
check("Sep 12 avg/yr", 12_224, get("09-12"));
check("Sep 17 avg/yr", 12_148, get("09-17"));
check("Sep 10 avg/yr", 12_143, get("09-10"));
check("Jul 7 avg/yr", 12_108, get("07-07"));
check("Dec 25 avg/yr", 6_574, get("12-25"));
check("Jan 1 avg/yr", 7_792, get("01-01"));
check("Dec 24 avg/yr", 8_069, get("12-24"));
check("Jul 4 avg/yr", 8_796, get("07-04"));
check("Mean births/day", 11_132, meanPerDay);
check(
  "Tuesday avg",
  12_788,
  weekday.find((d) => d.dow === 2)!.avgPerOccurrence
);
check(
  "Sunday avg",
  7_610,
  weekday.find((d) => d.dow === 7)!.avgPerOccurrence
);
check(
  "Saturday avg",
  8_593,
  weekday.find((d) => d.dow === 6)!.avgPerOccurrence
);
// Dossier states "weekends average 34% fewer" — a rounded percentage. Compare
// in absolute percentage points (±1pp), not relative.
check("Weekend gap %", 34, weekendGapPct, { kind: "absPp", value: 1 });
check("Feb 29 share %", 0.0613, leapEntry.share * 100);
check(
  "September avg/day",
  11_764,
  monthly.find((m) => m.month === 9)!.avgPerDay
);
check(
  "January avg/day",
  10_678,
  monthly.find((m) => m.month === 1)!.avgPerDay
);
// Aug/Feb total-share figures are quoted to two decimals in dossiers/birth-month.md;
// compare in absolute percentage points (±0.05pp), not relative.
check(
  "August total share %",
  8.90,
  monthly.find((m) => m.month === 8)!.share * 100,
  { kind: "absPp", value: 0.05 }
);
check(
  "February total share %",
  7.60,
  monthly.find((m) => m.month === 2)!.share * 100,
  { kind: "absPp", value: 0.05 }
);

// Within-month detail anchors (dossier §3 "Within-month detail" block)
function detail(m: number): MonthDetail {
  const d = monthDetail.find((x) => x.month === m);
  if (!d) throw new Error(`No detail for month ${m}`);
  return d;
}
// Most-common-in-month anchors
check("Sep within-month #1 day", 9, detail(9).highest.day, { kind: "absPp", value: 0 });
check("Sep within-month #1 avg/yr", 12_301, detail(9).highest.avgPerYear);
check("Feb within-month #1 day", 14, detail(2).highest.day, { kind: "absPp", value: 0 });
check("Jul within-month #1 day", 7, detail(7).highest.day, { kind: "absPp", value: 0 });
check("Dec within-month #1 day", 20, detail(12).highest.day, { kind: "absPp", value: 0 });
// Least-common-in-month anchors
check("Sep within-month last day", 1, detail(9).lowest.day, { kind: "absPp", value: 0 });
check("Jul within-month last day", 4, detail(7).lowest.day, { kind: "absPp", value: 0 });
check("Jul within-month last avg/yr", 8_796, detail(7).lowest.avgPerYear);
check("Jan within-month last day", 1, detail(1).lowest.day, { kind: "absPp", value: 0 });
check("Jan within-month last avg/yr", 7_792, detail(1).lowest.avgPerYear);
check("Dec within-month last day", 25, detail(12).lowest.day, { kind: "absPp", value: 0 });
check("Dec within-month last avg/yr", 6_574, detail(12).lowest.avgPerYear);
// Spread (max-min)/min anchors — must match the dossier values
check("Sep within-month spread %", 12.5, detail(9).spreadPct, { kind: "absPp", value: 0.5 });
check("Dec within-month spread %", 82.7, detail(12).spreadPct, { kind: "absPp", value: 1.0 });
check("Jul within-month spread %", 37.7, detail(7).spreadPct, { kind: "absPp", value: 1.0 });
check("Jan within-month spread %", 41.8, detail(1).spreadPct, { kind: "absPp", value: 1.0 });
check("Aug within-month spread %", 5.5, detail(8).spreadPct, { kind: "absPp", value: 0.5 });
// Top-5 cross-checks: Sep top-5 must contain Sep 9, 19, 12, 17, 10 (and no others)
const sepTop5Days = detail(9).top5.map((d) => d.day).sort((a, b) => a - b);
const sepExpected = [9, 10, 12, 17, 19];
const sepMatch =
  sepTop5Days.length === sepExpected.length &&
  sepTop5Days.every((d, i) => d === sepExpected[i]);
if (!sepMatch) {
  throw new Error(
    `Sep top-5 days drifted from dossier: expected [9,10,12,17,19], got [${sepTop5Days.join(", ")}]`
  );
}
// Dec bottom-5 must contain Dec 23, 24, 25, 26, 31 (the holiday week)
const decBottom5Days = monthDetail
  .find((x) => x.month === 12)!
  .top5; // top5 array order, but we want bottom5 — recompute
const decAll = allDates
  .filter((d) => d.month === 12)
  .map((d) => d.day)
  .sort((a, b) => {
    const va = allDates.find((x) => x.month === 12 && x.day === a)!.avgPerYear;
    const vb = allDates.find((x) => x.month === 12 && x.day === b)!.avgPerYear;
    return va - vb;
  });
const decBottom5 = decAll.slice(0, 5).sort((a, b) => a - b);
const decExpected = [23, 24, 25, 26, 31];
const decMatch =
  decBottom5.length === decExpected.length &&
  decBottom5.every((d, i) => d === decExpected[i]);
if (!decMatch) {
  throw new Error(
    `Dec bottom-5 days drifted from dossier: expected [23,24,25,26,31], got [${decBottom5.join(", ")}]`
  );
}
console.log(`  PASS  Sep top-5 days = [9,10,12,17,19]`);
console.log(`  PASS  Dec bottom-5 days = [23,24,25,26,31]`);

let failed = 0;
type AnchorReport = {
  label: string;
  expected: number;
  actual: number;
  toleranceKind: "rel" | "absPp";
  toleranceValue: number;
  diffLabel: string;
  drift: number; // numeric drift for sorting in the UI (rel = % drift, absPp = absolute pp drift)
  status: "PASS" | "FAIL";
};
const report: AnchorReport[] = [];
for (const a of anchors) {
  const tol = a.tol ?? { kind: "rel", value: REL_TOL };
  let pass: boolean;
  let diffLabel: string;
  let drift: number;
  if (tol.kind === "rel") {
    const d = Math.abs(a.actual - a.expected) / a.expected;
    pass = d <= tol.value;
    drift = d * 100; // express as % for the table
    diffLabel = `${drift.toFixed(2)}%`;
  } else {
    const d = Math.abs(a.actual - a.expected);
    pass = d <= tol.value;
    drift = d;
    diffLabel = `${d.toFixed(2)}pp`;
  }
  if (!pass) failed += 1;
  report.push({
    label: a.label,
    expected: a.expected,
    actual: a.actual,
    toleranceKind: tol.kind,
    toleranceValue: tol.value,
    diffLabel,
    drift,
    status: pass ? "PASS" : "FAIL",
  });
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(28)}  expected ${a.expected.toLocaleString()}  actual ${a.actual.toLocaleString(undefined, { maximumFractionDigits: 4 })}  (${diffLabel})`
  );
}
if (failed > 0) {
  throw new Error(
    `${failed} anchor(s) outside tolerance — dossier and data disagree.`
  );
}

// ---------- Write the sanity-gate report for /methodology to render live ----------
const sanityGatePath = resolve(ROOT, "data/sanity-gate.json");
writeFileSync(
  sanityGatePath,
  JSON.stringify(
    {
      generated: new Date().toISOString().slice(0, 10),
      script: "scripts/build-rarity-data.ts",
      defaultTolerance: { kind: "rel", valuePct: REL_TOL * 100 },
      anchors: report,
    },
    null,
    2
  )
);
console.log(`Wrote ${sanityGatePath} (${report.length} anchors).`);

// ---------- Verify counts ----------
const expectedNonLeapDates = 365;
if (rankedNonLeap.length !== expectedNonLeapDates) {
  throw new Error(
    `Expected ${expectedNonLeapDates} non-leap dates, got ${rankedNonLeap.length}`
  );
}

// ---------- Round trip summary ----------
const top30 = [...rankedNonLeap].slice(0, 30);
const sepTop30 = top30.filter((d) => d.month === 9).length;
const decTop30 = top30.filter((d) => d.month === 12).length;
const julTop30 = top30.filter((d) => d.month === 7).length;
console.log(
  `\nTop-30 month composition: ${sepTop30} Sep, ${decTop30} Dec, ${julTop30} Jul (dossier: 17, 5, 4)`
);

// ---------- Write output ----------
const summary = {
  source: {
    name: "FiveThirtyEight U.S. births by date",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    underlying: ["CDC/NCHS (1994–2003)", "SSA (2004–2014)"],
    temporalCoverage: "1994/2014",
    geographicCoverage: "United States",
    attribution:
      "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Figures computed by BirthdayLab.",
  },
  generated: new Date().toISOString().slice(0, 10),
  totals: {
    totalBirths,
    totalYears,
    daysCovered: rows.length,
    meanPerDay,
  },
  weekday: {
    bars: weekday,
    peakDow: weekdayPeak.dow,
    peakAvg: weekdayPeak.avgPerOccurrence,
    lowDow: weekdayLow.dow,
    lowAvg: weekdayLow.avgPerOccurrence,
    weekdayAvg,
    weekendAvg,
    weekendGapPct,
  },
  monthly,
  monthDetail: monthDetail.map((d) => ({
    month: d.month,
    name: d.name,
    top5: d.top5.map((t) => ({ mmdd: t.mmdd, day: t.day, avgPerYear: Math.round(t.avgPerYear) })),
    highest: { mmdd: d.highest.mmdd, day: d.highest.day, avgPerYear: Math.round(d.highest.avgPerYear) },
    lowest: { mmdd: d.lowest.mmdd, day: d.lowest.day, avgPerYear: Math.round(d.lowest.avgPerYear) },
    spreadPct: Number(d.spreadPct.toFixed(2)),
  })),
  dates: dates.map((d) => ({
    mmdd: `${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`,
    month: d.month,
    day: d.day,
    avgPerYear: Math.round(d.avgPerYear),
    total: d.total,
    occurrences: d.occurrences,
    share: d.share,
    rank: "rank" in d ? d.rank : null,
    percentile: "percentile" in d ? d.percentile : null,
    isLeap: d.isLeap === true,
    ...(d.isLeap
      ? { shareOfNormalDay: (d as typeof leapEntry).shareOfNormalDay }
      : {}),
  })),
};

writeFileSync(OUT_PATH, JSON.stringify(summary, null, 2));

const sizeKb = (JSON.stringify(summary).length / 1024).toFixed(1);
console.log(
  `\nWrote ${OUT_PATH} (${sizeKb} KB, ${summary.dates.length} dates, ${summary.weekday.bars.length} weekdays, ${summary.monthly.length} months).`
);

// ---------- Write the 12-row derived monthly CSV ----------
// This is consumed by /birth-month as a DataDownload — a genuinely derived
// dataset (monthly aggregation; the upstream FiveThirtyEight file is daily).
const CSV_PATH = resolve(ROOT, "public/data/births-by-month.csv");
const csvHeader =
  "month,month_name,days_in_period,total_births,avg_births_per_day,share_pct";
const csvRows = monthly.map((m) => {
  const occ = rows.filter((r) => r.month === m.month).length;
  return [
    m.month,
    m.name,
    occ,
    m.totalBirths,
    Math.round(m.avgPerDay),
    (m.share * 100).toFixed(2),
  ].join(",");
});
const csv = [csvHeader, ...csvRows, ""].join("\n");
writeFileSync(CSV_PATH, csv);
console.log(`Wrote ${CSV_PATH} (${monthly.length} rows).`);
