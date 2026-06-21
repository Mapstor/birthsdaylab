/**
 * Build the static JSON for /birth-rate-trends from the vendored
 * NCHS Natality Trends CSV.
 *
 * Input:
 *   data/us-births-by-year.csv   columns: year, births,
 *                                general_fertility_rate,
 *                                crude_birth_rate
 *   GFR / CBR cells may be blank where not primary-verified
 *   (e.g. 2022–2025 CBR; 2023 GFR). NULLS allowed; downstream chart
 *   hides gaps.
 *
 * Outputs:
 *   data/us-births-by-year.json  consumed by the page
 *   public/data/us-births-by-year.csv  served as DataDownload
 *
 * Sanity gate against the dossier §3 anchors (corrected values per
 * primary NVSR): refuses to ship on drift.
 *   Births: 2007 = 4,316,233 (exact); 2023 = 3,596,017 (exact —
 *     primary NVSR, not the secondary 3,591,328 that appeared in
 *     an earlier draft); 2024 = 3,628,934 (exact); 2025 = 3,606,400
 *     (exact, provisional); 1957 ≈ 4.30M; 1973 ≈ 3.10M; 1990 ≈ 4.16M
 *   GFR: 1957 = 122.9; 2024 = 53.8
 *   2024 ~16% below the 2007 peak (derivation)
 *
 * Note: TFR is NOT in this dataset (it's a separate NCHS series we
 * did not vendor). All TFR claims on the page are sourced prose
 * milestone facts, not CSV-derived — the build does not gate them.
 */

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const CSV_PATH = resolve(ROOT, "data/us-births-by-year.csv");
const JSON_PATH = resolve(ROOT, "data/us-births-by-year.json");
const PUBLIC_DIR = resolve(ROOT, "public/data");
const PUBLIC_CSV = resolve(PUBLIC_DIR, "us-births-by-year.csv");

type Row = {
  year: number;
  births: number;
  gfr: number | null;
  cbr: number | null;
};

// ─── Parse ──────────────────────────────────────────────────────────
const text = readFileSync(CSV_PATH, "utf8");
const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
const header = lines[0];
if (header !== "year,births,general_fertility_rate,crude_birth_rate") {
  throw new Error(`Unexpected CSV header: ${header}`);
}
const rows: Row[] = lines.slice(1).map((line) => {
  const parts = line.split(",");
  const [y, b, g, c] = parts;
  const year = Number(y);
  const births = Number(b);
  const gfr = g === "" || g === undefined ? null : Number(g);
  const cbr = c === "" || c === undefined ? null : Number(c);
  if (!Number.isFinite(year) || !Number.isFinite(births)) {
    throw new Error(`Bad row: ${line}`);
  }
  return { year, births, gfr, cbr };
});

rows.sort((a, b) => a.year - b.year);
const yearMin = rows[0].year;
const yearMax = rows[rows.length - 1].year;

// Continuity check — no gaps in years.
for (let i = 1; i < rows.length; i++) {
  if (rows[i].year !== rows[i - 1].year + 1) {
    throw new Error(
      `Year gap between ${rows[i - 1].year} and ${rows[i].year}`
    );
  }
}

function get(year: number): Row {
  const r = rows.find((x) => x.year === year);
  if (!r) throw new Error(`No row for year ${year}`);
  return r;
}

// ─── Sanity gate ────────────────────────────────────────────────────
type Anchor =
  | { kind: "exact"; label: string; expected: number; actual: number }
  | { kind: "approx"; label: string; expected: number; actual: number; tol: number }
  | { kind: "approxPp"; label: string; expected: number; actual: number; tol: number };

const anchors: Anchor[] = [];
function exact(label: string, expected: number, actual: number) {
  anchors.push({ kind: "exact", label, expected, actual });
}
function approx(label: string, expected: number, actual: number, tol: number) {
  anchors.push({ kind: "approx", label, expected, actual, tol });
}
function approxPp(label: string, expected: number, actual: number, tol: number) {
  anchors.push({ kind: "approxPp", label, expected, actual, tol });
}

// Births — exact anchors
exact("Births 2007", 4_316_233, get(2007).births);
exact("Births 2023", 3_596_017, get(2023).births);
exact("Births 2024", 3_628_934, get(2024).births);
exact("Births 2025 (provisional)", 3_606_400, get(2025).births);

// Births — approximate anchors (dossier says "~")
approx("Births 1957 (~4.30M)", 4_300_000, get(1957).births, 150_000);
approx("Births 1973 (~3.10M)", 3_100_000, get(1973).births, 150_000);
approx("Births 1990 (~4.16M)", 4_160_000, get(1990).births, 150_000);

// GFR anchors
{
  const gfr1957 = get(1957).gfr;
  if (gfr1957 === null) throw new Error("GFR 1957 must be non-null");
  approx("GFR 1957", 122.9, gfr1957, 0.5);
}
{
  const gfr2024 = get(2024).gfr;
  if (gfr2024 === null) throw new Error("GFR 2024 must be non-null");
  approx("GFR 2024", 53.8, gfr2024, 0.5);
}

// Derived: 2024 is ~16% below 2007
const peakDrop =
  ((get(2007).births - get(2024).births) / get(2007).births) * 100;
approxPp("2024 below 2007 peak (% pp)", 16, peakDrop, 1);

// ─── Event-overlay anchors (commit a) ──────────────────────────────
// These ground the historical-event annotations on the chart against
// the CSV's own values, so a typo in the CSV that shifted one of these
// would fail the build before shipping the chart.
//
// All values exact from the vendored CSV; no derivations beyond the
// 2019→2020 delta.
exact("Births 1918 (flu pandemic year)", 2_948_000, get(1918).births);
exact("Births 1936 (Depression trough)", 2_355_000, get(1936).births);
exact("Births 1946 (post-WWII rebound)", 3_411_000, get(1946).births);
exact("Births 2008 (post-peak decline starts)", 4_247_694, get(2008).births);
exact("Births 2019 (pre-COVID)", 3_747_540, get(2019).births);
exact("Births 2020 (COVID year)", 3_613_647, get(2020).births);

// Derived: COVID-year drop (2019 → 2020) ≈ −133,893 births.
const covidDelta = get(2020).births - get(2019).births;
exact("2019→2020 COVID delta (births)", -133_893, covidDelta);

// Coverage check — series spans at least 1909 through 2025.
if (yearMin > 1909) throw new Error(`Series starts at ${yearMin}, expected ≤1909`);
if (yearMax < 2025) throw new Error(`Series ends at ${yearMax}, expected ≥2025`);

console.log("Birth-rate-trends sanity gate:");
let failed = 0;
for (const a of anchors) {
  let pass = false;
  let detail = "";
  switch (a.kind) {
    case "exact": {
      pass = a.actual === a.expected;
      detail = pass ? "(exact)" : `(off by ${(a.actual - a.expected).toLocaleString()})`;
      break;
    }
    case "approx": {
      const diff = Math.abs(a.actual - a.expected);
      pass = diff <= a.tol;
      detail = `(Δ ${diff.toLocaleString()}, tol ±${a.tol.toLocaleString()})`;
      break;
    }
    case "approxPp": {
      const diff = Math.abs(a.actual - a.expected);
      pass = diff <= a.tol;
      detail = `(Δ ${diff.toFixed(2)}pp, tol ±${a.tol}pp)`;
      break;
    }
  }
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(36)}  expected ${a.expected.toLocaleString()}  actual ${typeof a.actual === "number" ? a.actual.toLocaleString() : a.actual}  ${detail}`
  );
}
if (failed > 0) {
  throw new Error(
    `${failed} anchor(s) outside tolerance — vendored CSV and dossier disagree.`
  );
}

// ─── Computed derivations the page can read directly ───────────────
const maxBirthsRow = [...rows].sort((a, b) => b.births - a.births)[0];
const minBirthsRow = [...rows].sort((a, b) => a.births - b.births)[0];

const sortedByGfr = rows
  .filter((r) => r.gfr !== null)
  .sort((a, b) => (b.gfr as number) - (a.gfr as number));
const maxGfrRow = sortedByGfr[0];
const minGfrRow = sortedByGfr[sortedByGfr.length - 1];

const recent = get(2024);
const peak = get(2007);
const provisional = get(2025);

// ─── Write outputs ─────────────────────────────────────────────────
mkdirSync(PUBLIC_DIR, { recursive: true });
copyFileSync(CSV_PATH, PUBLIC_CSV);

const out = {
  source: {
    name: "U.S. births, general fertility rate, and crude birth rate by year",
    creator: "U.S. National Center for Health Statistics (CDC)",
    license: "public-domain",
    licenseUrl: "https://www.cdc.gov/nchs/data_access/restrictions.htm",
    sourceUrl:
      "https://www.cdc.gov/nchs/data-visualization/natality-trends/index.htm",
    csvUrl: "/data/us-births-by-year.csv",
    attribution:
      "U.S. births and rates: CDC/NCHS, National Vital Statistics System.",
    coverage:
      "Annual U.S. births 1909–2025; general fertility rate and crude birth rate where primary-verified. 2025 is provisional (CDC VSRR No. 43, April 2026). GFR / crude birth rate cells are blank where not primary-verified.",
    notes: [
      "1909–1958 births are adjusted for under-registration; 1959+ are registered live births (NCHS Natality Trends).",
      "Total fertility rate (TFR) is not included in this dataset — it's a separate NCHS series. TFR milestones on the page are sourced prose, not CSV-derived.",
    ],
  },
  generated: new Date().toISOString().slice(0, 10),
  yearRange: { min: yearMin, max: yearMax },
  provisionalYear: 2025,
  rows,
  derived: {
    maxBirths: { year: maxBirthsRow.year, births: maxBirthsRow.births },
    minBirths: { year: minBirthsRow.year, births: minBirthsRow.births },
    maxGfr: maxGfrRow
      ? { year: maxGfrRow.year, gfr: maxGfrRow.gfr }
      : null,
    minGfr: minGfrRow
      ? { year: minGfrRow.year, gfr: minGfrRow.gfr }
      : null,
    peak2024PctBelow: peakDrop,
    currentBirthsYear: recent.year,
    currentBirths: recent.births,
    currentGfr: recent.gfr,
    provisionalBirths: provisional.births,
    peakBirthsYear: peak.year,
    peakBirths: peak.births,
  },
};

writeFileSync(JSON_PATH, JSON.stringify(out, null, 2));
const sizeKb = (JSON.stringify(out).length / 1024).toFixed(1);
console.log(
  `\nWrote ${JSON_PATH} (${sizeKb} KB, ${rows.length} rows ${yearMin}–${yearMax}).`
);
console.log(`Copied ${CSV_PATH} → ${PUBLIC_CSV}.`);
