/**
 * Build the static life-table JSON consumed by /age-calculator.
 *
 * Input  (US Gov public domain, vendored):
 *   data/ssa-period-life-table-2023.csv
 *
 * Output:
 *   data/life-table-2023.json
 *
 * Sanity gate: refuses to write if any dossier-verified anchor drifts beyond
 * tolerance (±0.1 absolute on LE values, ±0.1% relative on survivor counts).
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const CSV_PATH = resolve(ROOT, "data/ssa-period-life-table-2023.csv");
const OUT_PATH = resolve(ROOT, "data/life-table-2023.json");

type Row = {
  age: number;
  maleLE: number;
  femaleLE: number;
  maleSurv: number;
  femaleSurv: number;
};

const text = readFileSync(CSV_PATH, "utf8");
const lines = text
  .split(/\r?\n/)
  .filter((l) => l.length > 0 && !l.startsWith("#"));
const [header, ...body] = lines;
if (header !== "age,male_life_expectancy,female_life_expectancy,male_survivors,female_survivors") {
  throw new Error(`Unexpected header: ${header}`);
}

const rows: Row[] = body.map((line) => {
  const [a, mLE, fLE, mS, fS] = line.split(",");
  return {
    age: Number(a),
    maleLE: Number(mLE),
    femaleLE: Number(fLE),
    maleSurv: Number(mS),
    femaleSurv: Number(fS),
  };
});

if (rows.length === 0) throw new Error("No rows parsed");
if (rows[0].age !== 0) throw new Error(`First row age should be 0, got ${rows[0].age}`);
const maxAge = rows[rows.length - 1].age;
if (maxAge !== 100) throw new Error(`Expected last row age 100, got ${maxAge}`);
// Continuity check
for (let i = 0; i < rows.length; i++) {
  if (rows[i].age !== i) throw new Error(`Row ${i} has age ${rows[i].age}, expected ${i}`);
}

// ---------- Sanity gate ----------
type Anchor =
  | { kind: "abs"; label: string; expected: number; actual: number; tol: number }
  | { kind: "rel"; label: string; expected: number; actual: number; tol: number };

const anchors: Anchor[] = [];

function at(age: number): Row {
  const r = rows[age];
  if (!r) throw new Error(`No row for age ${age}`);
  return r;
}

function abs(label: string, expected: number, actual: number, tol = 0.11) {
  anchors.push({ kind: "abs", label, expected, actual, tol });
}
function rel(label: string, expected: number, actual: number, tol = 0.001) {
  anchors.push({ kind: "rel", label, expected, actual, tol });
}

// Dossier §3 anchors
abs("Age 0 male LE", 75.79, at(0).maleLE);
abs("Age 0 female LE", 81.06, at(0).femaleLE);
abs("Age 18 male LE", 58.6, at(18).maleLE);
abs("Age 18 female LE", 63.7, at(18).femaleLE);
abs("Age 30 male LE", 47.5, at(30).maleLE);
abs("Age 30 female LE", 52.1, at(30).femaleLE);
abs("Age 40 male LE", 38.6, at(40).maleLE);
abs("Age 40 female LE", 42.6, at(40).femaleLE);
abs("Age 50 male LE", 29.9, at(50).maleLE);
abs("Age 50 female LE", 33.5, at(50).femaleLE);
abs("Age 65 male LE", 18.1, at(65).maleLE);
abs("Age 65 female LE", 20.7, at(65).femaleLE);
abs("Age 80 male LE", 8.5, at(80).maleLE);
abs("Age 80 female LE", 9.8, at(80).femaleLE);
rel("Survivors to 65, male", 79084, at(65).maleSurv);
rel("Survivors to 65, female", 87399, at(65).femaleSurv);
rel("Survivors to 90, male", 19063, at(90).maleSurv);
rel("Survivors to 90, female", 30504, at(90).femaleSurv);

let failed = 0;
for (const a of anchors) {
  let pass: boolean;
  let diffLabel: string;
  if (a.kind === "abs") {
    const diff = Math.abs(a.actual - a.expected);
    pass = diff <= a.tol;
    diffLabel = `${diff.toFixed(2)} abs`;
  } else {
    const diff = Math.abs(a.actual - a.expected) / a.expected;
    pass = diff <= a.tol;
    diffLabel = `${(diff * 100).toFixed(3)}%`;
  }
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(28)}  expected ${a.expected.toLocaleString()}  actual ${a.actual.toLocaleString()}  (${diffLabel})`
  );
}
if (failed > 0) {
  throw new Error(
    `${failed} anchor(s) outside tolerance — dossier and SSA CSV disagree.`
  );
}

// ---------- Survivor percentages for prose convenience ----------
const total = at(0).maleSurv; // 100,000
const survival = {
  age65: {
    malePct: (at(65).maleSurv / total) * 100,
    femalePct: (at(65).femaleSurv / total) * 100,
  },
  age90: {
    malePct: (at(90).maleSurv / total) * 100,
    femalePct: (at(90).femaleSurv / total) * 100,
  },
};

// ---------- Write output ----------
const out = {
  source: {
    name: "U.S. Social Security Period Life Table, 2023 (2026 Trustees Report)",
    creator: "Social Security Administration",
    url: "https://www.ssa.gov/oact/STATS/table4c6.html",
    license: "public-domain",
    licenseUrl: "https://www.ssa.gov/policy/about/disclaimer.html",
    retrieved: "2026-06-14",
    temporalCoverage: "2023/2023",
    geographicCoverage: "United States",
    attribution:
      "Life-expectancy figures: SSA Period Life Table, 2023 (2026 Trustees Report).",
    note: "Period basis — assumes 2023 mortality rates hold for life. Population average for the Social Security area; not a personal prediction.",
  },
  generated: new Date().toISOString().slice(0, 10),
  maxAge,
  rows,
  survival,
};

writeFileSync(OUT_PATH, JSON.stringify(out, null, 2));
const sizeKb = (JSON.stringify(out).length / 1024).toFixed(1);
console.log(
  `\nWrote ${OUT_PATH} (${sizeKb} KB, ${rows.length} rows ages 0–${maxAge}).`
);
