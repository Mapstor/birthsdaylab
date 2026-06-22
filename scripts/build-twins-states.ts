/**
 * Sanity-gate the per-state population CSV for /birthday-twins §3.
 *
 * Input:
 *   data/us-state-population-v2024.csv
 *     U.S. Census Bureau, Vintage 2024 (POPESTIMATE2024, as of July 1, 2024)
 *     50 states + DC = 51 rows; sum = 340,110,988
 *
 * Output:
 *   data/twins-states.json — the page reads this directly at SSR
 *
 * Sanity gate (Vintage 2024 — same vintage throughout, never mixed):
 *   - 5 verified anchors: CA 39,431,263; TX 31,290,831; FL 23,372,215;
 *     WY 587,618; sum-of-51 = 340,110,988
 *   - Row count = exactly 51 (50 states + DC)
 *   - Top-5 by population = [California, Texas, Florida, New York, Pennsylvania]
 *   - Vintage label "V2024" tripwire-locked in the output
 *   - District of Columbia present
 *
 * Build fails on drift.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const CSV_PATH = resolve(ROOT, "data/us-state-population-v2024.csv");
const OUT_PATH = resolve(ROOT, "data/twins-states.json");

const csv = readFileSync(CSV_PATH, "utf8");
const lines = csv
  .split(/\r?\n/)
  .filter((l) => l.length > 0 && !l.startsWith("#"));
const [header, ...body] = lines;
if (header !== "state,pop_v2024") {
  throw new Error(`Unexpected CSV header: ${header}`);
}

type StateRow = { state: string; pop: number };
const rows: StateRow[] = body.map((line) => {
  const [state, pop] = line.split(",");
  return { state, pop: Number(pop) };
});

// ─── Anchors ─────────────────────────────────────────────────────────────
type Anchor =
  | { kind: "exact"; label: string; expected: number | string; actual: number | string }
  | { kind: "set"; label: string; expected: string[]; actual: string[] };

const anchors: Anchor[] = [];
function exact(label: string, expected: number | string, actual: number | string) {
  anchors.push({ kind: "exact", label, expected, actual });
}
function set(label: string, expected: string[], actual: string[]) {
  anchors.push({ kind: "set", label, expected, actual });
}

function get(name: string): number {
  const r = rows.find((x) => x.state === name);
  if (!r) throw new Error(`State "${name}" missing from CSV.`);
  return r.pop;
}

// Verified anchors (confirmed against Census Vintage 2024).
exact("California (V2024)", 39_431_263, get("California"));
exact("Texas (V2024)", 31_290_831, get("Texas"));
exact("Florida (V2024)", 23_372_215, get("Florida"));
exact("Wyoming (V2024)", 587_618, get("Wyoming"));

// Sum cross-check — must equal the US total at Vintage 2024.
const sum = rows.reduce((s, r) => s + r.pop, 0);
exact("Sum of 51 rows = US total V2024", 340_110_988, sum);

// Row count tripwire.
exact("Row count (50 states + DC)", 51, rows.length);

// District of Columbia present.
const hasDc = rows.some((r) => r.state === "District of Columbia");
exact("District of Columbia present", "true", hasDc ? "true" : "false");

// Top-5 ordering tripwire.
const top5 = [...rows]
  .sort((a, b) => b.pop - a.pop)
  .slice(0, 5)
  .map((r) => r.state);
set(
  "Top-5 by population",
  ["California", "Texas", "Florida", "New York", "Pennsylvania"],
  top5
);

// No Puerto Rico, no US-total, no region rows leaked through.
const forbidden = ["Puerto Rico", "United States", "Northeast", "Midwest", "South", "West"];
for (const f of forbidden) {
  const present = rows.some((r) => r.state === f);
  exact(`Forbidden row absent: ${f}`, "false", present ? "true" : "false");
}

// Vintage label tripwire — locked in the output.
const VINTAGE = "V2024";
exact("Vintage label", "V2024", VINTAGE);

// ─── Evaluate ───────────────────────────────────────────────────────────
console.log("Twins per-state sanity gate (Census Vintage 2024 — single-vintage):");
let failed = 0;
for (const a of anchors) {
  let pass = false;
  let detail = "";
  if (a.kind === "exact") {
    pass = a.actual === a.expected;
    detail = pass
      ? "(exact)"
      : `(got ${JSON.stringify(a.actual)}, expected ${JSON.stringify(a.expected)})`;
  } else {
    const ea = a.expected.join(",");
    const aa = a.actual.join(",");
    pass = ea === aa;
    detail = pass
      ? `[${aa}]`
      : `(got [${aa}], expected [${ea}])`;
  }
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(40)}  ${detail}`
  );
}

if (failed > 0) {
  throw new Error(
    `${failed} state-population anchor(s) drifted — Census V2024 CSV doesn't reconcile. STOP — bring this to the human.`
  );
}

// ─── Write output ────────────────────────────────────────────────────────
const out = {
  source: {
    name: "U.S. Census Bureau, Annual Estimates of the Resident Population, Vintage 2024",
    shortName: "Census V2024",
    column: "POPESTIMATE2024 (as of July 1, 2024)",
    license: "public-domain",
    licenseUrl: "https://www.usa.gov/government-works",
    citation: "U.S. Census Bureau, Vintage 2024 population estimates",
  },
  vintage: VINTAGE,
  generated: new Date().toISOString().slice(0, 10),
  total: sum,
  rows: rows.map((r) => ({ state: r.state, pop: r.pop })),
  // Pre-sorted top-5 for the page (saves a sort at render time).
  top5,
};

writeFileSync(OUT_PATH, JSON.stringify(out, null, 2));
const sizeKb = (JSON.stringify(out).length / 1024).toFixed(1);
console.log(
  `\nAll ${anchors.length} anchors PASS. Wrote ${OUT_PATH} (${sizeKb} KB, ${rows.length} states + DC).`
);
