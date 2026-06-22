/**
 * Derivation sanity gate for /birth-statistics. No dataset to parse —
 * the page's figures are hardcoded — but the build still verifies every
 * derived figure that appears in prose / SVG / OG matches the dossier's
 * stated derivation. Protects against arithmetic drift if a constant
 * changes without the surrounding figures being updated.
 *
 * Refuses to ship on any deviation outside the stated tolerance.
 */

import { BIRTH_STATS } from "../lib/birthStats";

type Anchor =
  | { kind: "abs"; label: string; expected: number; actual: number; tol: number }
  | { kind: "rel"; label: string; expected: number; actual: number; tolPp: number };

const anchors: Anchor[] = [];
function abs(label: string, expected: number, actual: number, tol: number) {
  anchors.push({ kind: "abs", label, expected, actual, tol });
}
function rel(label: string, expected: number, actual: number, tolPp: number) {
  anchors.push({ kind: "rel", label, expected, actual, tolPp });
}

const daysIn2024 = 366;

// 1. ≈9,900 US births per day (dossier §3)
const usPerDay = BIRTH_STATS.us.final2024 / daysIn2024;
abs("US per day", 9_900, usPerDay, 50);

// 2. ≈1 US birth every 8.7 seconds
const secsPerBirth = 86_400 / usPerDay;
abs("US seconds per birth", 8.7, secsPerBirth, 0.1);

// 3. 2024 → 2025 ≈ -1% (CDC framing)
const usDeclinePct =
  ((BIRTH_STATS.us.final2024 - BIRTH_STATS.us.provisional2025) /
    BIRTH_STATS.us.final2024) *
  100;
abs("US 2024→2025 decline (% pp, expect 1)", 1, usDeclinePct, 0.5);

// 4. ~16% below the 2007 peak
const belowPeakPct =
  ((BIRTH_STATS.us.peakBirths - BIRTH_STATS.us.final2024) /
    BIRTH_STATS.us.peakBirths) *
  100;
abs("US below 2007 peak (% pp, expect 16)", 16, belowPeakPct, 1);

// 5. US ≈ 2.7% of world (using world year midpoint)
const worldMid =
  (BIRTH_STATS.world.yearLow + BIRTH_STATS.world.yearHigh) / 2;
const pctOfWorld = (BIRTH_STATS.us.final2024 / worldMid) * 100;
abs("US share of world (% pp, expect 2.7)", 2.7, pctOfWorld, 0.5);

// 6. Constants stored: pctOfWorld matches the computed share within tolerance
abs(
  "Stored us.pctOfWorld matches computed",
  pctOfWorld,
  BIRTH_STATS.us.pctOfWorld * 100,
  0.5
);

// 7. World regional shares sum to ~1
const sumRegions =
  BIRTH_STATS.world.asiaBirthsPct +
  BIRTH_STATS.world.africaBirthsPct +
  BIRTH_STATS.world.restBirthsPct;
abs("World region shares sum to 1.0", 1.0, sumRegions, 0.001);

// 8. World year range is positive and ordered
if (BIRTH_STATS.world.yearLow >= BIRTH_STATS.world.yearHigh) {
  throw new Error("World year range is not ordered low < high.");
}
// 9. World day range is positive and ordered
if (BIRTH_STATS.world.perDayLow >= BIRTH_STATS.world.perDayHigh) {
  throw new Error("World day range is not ordered low < high.");
}

// ───── Medical block anchors (Phase-2 expansion) ──────────────────────
// All values FINAL — no provisional. Race/ethnicity axis deliberately
// omitted (standing rule).

const med = BIRTH_STATS.medical;

// Cesarean rate anchors — cross-page agreement on the 2009 peak is the
// integrity-critical one (/day-of-week-born cites the same 32.9%).
abs("Cesarean rate 2024", 32.4, med.cesarean.rate2024, 0.0);
abs("Cesarean rate 2024, low-risk", 26.6, med.cesarean.rate2024LowRisk, 0.0);
abs("Cesarean rate 2019 trough", 31.7, med.cesarean.rate2019Trough, 0.0);
abs("Cesarean rate 2009 peak (cross-page)", 32.9, med.cesarean.rate2009Peak, 0.0);

// Preterm — precise 6-point arc.
abs("Preterm rate 2007", 10.44, med.preterm.rate2007, 0.0);
abs("Preterm rate 2014 trough", 9.57, med.preterm.rate2014Trough, 0.0);
abs("Preterm rate 2019", 10.23, med.preterm.rate2019, 0.0);
abs("Preterm rate 2021 peak", 10.49, med.preterm.rate2021Peak, 0.0);
abs("Preterm rate 2022", 10.38, med.preterm.rate2022, 0.0);
abs("Preterm rate 2024", 10.41, med.preterm.rate2024, 0.0);
// Arc consistency: 2014 trough must be below 2007, below 2019, below
// 2021 peak; 2021 peak must be the high; 2022 < 2021.
if (
  !(
    med.preterm.rate2014Trough < med.preterm.rate2007 &&
    med.preterm.rate2014Trough < med.preterm.rate2019 &&
    med.preterm.rate2014Trough < med.preterm.rate2021Peak &&
    med.preterm.rate2021Peak >= med.preterm.rate2019 &&
    med.preterm.rate2021Peak >= med.preterm.rate2022 &&
    med.preterm.rate2021Peak >= med.preterm.rate2024
  )
) {
  throw new Error(
    "Preterm arc ordering broken: trough/peak structure (2014 trough, 2021 peak) must hold."
  );
}

// Twins — explicit 2023 year tripwire (must NOT drift to 2024).
abs("Twin rate (2023)", 30.7, med.twins.rate2023, 0.0);
if (med.twins.year !== 2023) {
  throw new Error(
    `Twin year drifted: expected 2023, got ${med.twins.year}. The latest published twin rate is 2023 final; the source breaks higher-order multiples by race (which we don't use), so 2024 is unavailable.`
  );
}
abs("Twin change vs 2022 (pp)", -2, med.twins.changeVs2022Pct, 0);

// By-age direction tuple — string lock.
if (
  med.byAge2024.directionUnder35 !== "decreased" ||
  med.byAge2024.direction35to39 !== "unchanged" ||
  med.byAge2024.direction40to44 !== "rose"
) {
  throw new Error(
    "By-age direction tuple drifted from {decreased, unchanged, rose}."
  );
}

// Citation strings — must be exact.
if (med.citations.dataBrief535 !== "NCHS Data Brief No. 535") {
  throw new Error(`Citation drift: dataBrief535 = "${med.citations.dataBrief535}"`);
}
if (med.citations.nvsr74_1 !== "NVSR 74-1") {
  throw new Error(`Citation drift: nvsr74_1 = "${med.citations.nvsr74_1}"`);
}
console.log("  PASS  Preterm arc trough/peak ordering");
console.log("  PASS  Twin year tripwire (2023)");
console.log("  PASS  By-age direction tuple {decreased, unchanged, rose}");
console.log("  PASS  Citation strings (Data Brief 535, NVSR 74-1)");

let failed = 0;
console.log("Birth-statistics derivation sanity gate:");
for (const a of anchors) {
  if (a.kind === "abs") {
    const diff = Math.abs(a.actual - a.expected);
    const pass = diff <= a.tol;
    if (!pass) failed += 1;
    console.log(
      `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(40)}  expected ${a.expected}  actual ${a.actual.toFixed(3)}  (Δ${diff.toFixed(3)})`
    );
  } else {
    const diff = Math.abs(a.actual - a.expected);
    const pass = diff <= a.tolPp;
    if (!pass) failed += 1;
    console.log(
      `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(40)}  expected ${a.expected}  actual ${a.actual.toFixed(3)}  (Δ${diff.toFixed(3)} pp)`
    );
  }
}
if (failed > 0) {
  throw new Error(
    `${failed} derivation anchor(s) drifted — dossier and constants disagree.`
  );
}
console.log("\nConstants and derivations agree with the dossier.");
