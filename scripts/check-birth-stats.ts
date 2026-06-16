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
