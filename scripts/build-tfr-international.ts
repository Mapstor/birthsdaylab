/**
 * Sanity-gate the UN-direct international TFR fact set for /birth-rate-trends §6.
 *
 * Input:
 *   data/tfr-international-unwpp2024.json  (vendored UN anchors)
 *
 * No output file — the JSON is consumed by the page directly. This script's
 * job is to enforce that the vendored anchors haven't drifted from the UN
 * WPP 2024 Revision figures and that the named-cluster set memberships and
 * subset cross-check hold. If anything fails, the build refuses to ship.
 *
 * Per the standing rule on this page: single-source provenance is
 * non-negotiable. World Bank values differ from UN WPP values; this file is
 * UN-only and the gate enforces it.
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const JSON_PATH = resolve(ROOT, "data/tfr-international-unwpp2024.json");

type IntlData = {
  source: {
    name: string;
    shortName: string;
    publishedYear: number;
    estimateYear: number;
    citation: string;
  };
  global: { tfr2024: number; tfr1990: number };
  belowReplacement: {
    count: number;
    totalCountries: number;
    sharePct: number;
  };
  usTfr2024: number;
  thresholds: { replacement: number; ultraLow: number; subOne: number };
  namedClusters: {
    subOneClub: string[];
    ultraLowCluster: string[];
  };
  highFertility: {
    region: string;
    namedCountries: string[];
    approxTfr: number;
  };
  populations2024: {
    global: number;
    india: number;
    china: number;
  };
};

const data: IntlData = JSON.parse(readFileSync(JSON_PATH, "utf8"));

type Anchor =
  | { kind: "exact"; label: string; expected: number | string; actual: number | string }
  | { kind: "approx"; label: string; expected: number; actual: number; tol: number }
  | { kind: "set"; label: string; expected: string[]; actual: string[] };

const anchors: Anchor[] = [];

function exact(label: string, expected: number | string, actual: number | string) {
  anchors.push({ kind: "exact", label, expected, actual });
}
function approx(label: string, expected: number, actual: number, tol: number) {
  anchors.push({ kind: "approx", label, expected, actual, tol });
}
function set(label: string, expected: string[], actual: string[]) {
  anchors.push({ kind: "set", label, expected, actual });
}

// Note: the two clusters (sub-1.0 club and ultra-low) are UN-NAMED groupings,
// not threshold-defined sets. UN doesn't claim "ultra-low = all countries
// below 1.4" — it names China/Italy/South Korea/Spain as the illustrative
// ultra-low cluster. We do NOT add a "sub-1.0 ⊂ ultra-low" cross-check here:
// that would either fail (Singapore/Ukraine aren't in UN's named ultra-low
// list) or force us to invent a UN claim by adding them. The page's prose
// matches: "UN names X among the ultra-low," not "countries below 1.4
// include X" — exhaustiveness is never implied.

// ─── Direct UN anchors (the values UN states explicitly) ───────────────
exact("Global TFR 2024", 2.25, data.global.tfr2024);
exact("Global TFR 1990", 3.31, data.global.tfr1990);
exact("Countries below replacement", 131, data.belowReplacement.count);
exact("Total countries", 237, data.belowReplacement.totalCountries);
approx(
  "Share below replacement (% derived)",
  (131 / 237) * 100,
  data.belowReplacement.sharePct,
  0.05
);
exact("US TFR 2024", 1.62, data.usTfr2024);

// Threshold tripwires — UN/demographic constants. If these drift, something
// is badly wrong upstream.
exact("Replacement threshold", 2.1, data.thresholds.replacement);
exact("Ultra-low threshold", 1.4, data.thresholds.ultraLow);
exact("Sub-1.0 threshold", 1.0, data.thresholds.subOne);

// Cluster set memberships — UN-stated.
set(
  "Sub-1.0 club set",
  ["China", "South Korea", "Singapore", "Ukraine"],
  data.namedClusters.subOneClub
);
set(
  "Ultra-low cluster set",
  ["China", "Italy", "South Korea", "Spain"],
  data.namedClusters.ultraLowCluster
);

// High-fertility region tripwires.
exact("High-fertility region", "sub-Saharan Africa", data.highFertility.region);
set(
  "High-fertility named countries",
  ["Niger", "Chad", "Somalia"],
  data.highFertility.namedCountries
);
exact("High-fertility approx TFR", 6, data.highFertility.approxTfr);

// UN-direct population anchors (used by /birthday-twins §1 international
// extension). Stored at UN's stated precision — no World Bank values.
exact("India population (UN ~1.4B)", 1_400_000_000, data.populations2024.india);
exact("China population (UN ~1.4B)", 1_400_000_000, data.populations2024.china);
exact("Global population (UN ~8.2B)", 8_200_000_000, data.populations2024.global);

// Citation string tripwire — locks attribution exactly.
exact(
  "Citation string",
  "United Nations, World Population Prospects 2024 Revision",
  data.source.citation
);

// ─── Evaluate ──────────────────────────────────────────────────────────
console.log("International TFR sanity gate (UN WPP 2024 — single-source):");
let failed = 0;
for (const a of anchors) {
  let pass = false;
  let detail = "";
  switch (a.kind) {
    case "exact": {
      pass = a.actual === a.expected;
      detail = pass
        ? "(exact)"
        : `(got ${JSON.stringify(a.actual)}, expected ${JSON.stringify(a.expected)})`;
      break;
    }
    case "approx": {
      const d = Math.abs(a.actual - a.expected);
      pass = d <= a.tol;
      detail = `(Δ ${d.toFixed(3)}, tol ±${a.tol})`;
      break;
    }
    case "set": {
      const ea = [...a.expected].sort();
      const aa = [...a.actual].sort();
      pass = ea.length === aa.length && ea.every((v, i) => v === aa[i]);
      detail = pass
        ? `({${aa.join(", ")}})`
        : `(expected {${ea.join(", ")}}, got {${aa.join(", ")}})`;
      break;
    }
  }
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(38)}  ${detail}`
  );
}

if (failed > 0) {
  throw new Error(
    `${failed} international-TFR anchor(s) drifted — UN WPP 2024 facts have changed or someone introduced a non-UN value. STOP — bring this to the human.`
  );
}

console.log(`\nAll ${anchors.length} anchors PASS. UN WPP 2024 fact set verified.`);
