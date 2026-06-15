/**
 * Build the small static data the /birthday-paradox page needs at runtime.
 *
 * Steps:
 *   1. Sanity-gate the closed-form probabilities against the dossier
 *      anchors (these are exact arithmetic; tolerance is essentially 0).
 *   2. Run a deterministic, seeded Monte Carlo (Mulberry32, seed=42,
 *      200,000 trials) sampling 23 birthdays from the BirthdayLab rarity
 *      distribution (Feb 29 excluded, renormalised) to produce the
 *      "real-world ≈51%" figure quoted in the editorial body. Reproducible
 *      across builds.
 *   3. Cross-check the MC result is within ±0.5 pp of the dossier's
 *      ≈51.0% (std error at p≈0.51, N=200k is ≈0.11 pp).
 *   4. Write data/paradox-realworld.json (committed so the page reads it
 *      synchronously at build / SSR time, no runtime computation).
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const RARITY_PATH = resolve(ROOT, "data/rarity-by-date.json");
const OUT_PATH = resolve(ROOT, "data/paradox-realworld.json");

// ─── 1. Closed-form sanity gate ────────────────────────────────────────────
function pNoneShare(n: number): number {
  if (n <= 1) return 1;
  if (n > 365) return 0;
  let p = 1;
  for (let k = 0; k < n; k++) p *= (365 - k) / 365;
  return p;
}
const pShared = (n: number) => 1 - pNoneShare(n);
const pYours = (n: number) => 1 - Math.pow(364 / 365, n);

function smallestN(target: number, mode: "classic" | "yours"): number {
  const fn = mode === "classic" ? pShared : pYours;
  let n = 1;
  while (fn(n) < target && n < 20_000) n += 1;
  return n;
}

type Anchor = { label: string; expected: number; actual: number; tolPp: number };
const anchors: Anchor[] = [
  { label: "P(shared, n=23)", expected: 50.7297, actual: pShared(23) * 100, tolPp: 0.01 },
  { label: "P(shared, n=41)", expected: 90.3152, actual: pShared(41) * 100, tolPp: 0.01 },
  { label: "P(shared, n=57)", expected: 99.0122, actual: pShared(57) * 100, tolPp: 0.01 },
  { label: "P(shared, n=70)", expected: 99.9160, actual: pShared(70) * 100, tolPp: 0.01 },
  { label: "P(yours, n=253)", expected: 50.0478, actual: pYours(253) * 100, tolPp: 0.01 },
  { label: "P(shared, n=22)", expected: 47.5695, actual: pShared(22) * 100, tolPp: 0.01 },
  { label: "P(shared, n=5)", expected: 2.7136, actual: pShared(5) * 100, tolPp: 0.01 },
  { label: "smallestN classic, p=0.5", expected: 23, actual: smallestN(0.5, "classic"), tolPp: 0 },
  { label: "smallestN yours,   p=0.5", expected: 253, actual: smallestN(0.5, "yours"), tolPp: 0 },
  { label: "smallestN classic, p=0.99", expected: 57, actual: smallestN(0.99, "classic"), tolPp: 0 },
  { label: "smallestN classic, p=0.999", expected: 70, actual: smallestN(0.999, "classic"), tolPp: 0 },
];

let failed = 0;
console.log("Closed-form sanity gate:");
for (const a of anchors) {
  const diff = Math.abs(a.actual - a.expected);
  const pass = diff <= a.tolPp;
  if (!pass) failed += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${a.label.padEnd(28)}  expected ${a.expected}  actual ${a.actual.toFixed(4)}  (Δ${diff.toFixed(4)})`
  );
}
if (failed > 0) {
  throw new Error(`${failed} closed-form anchor(s) drifted — math implementation is broken.`);
}

// Sanity: C(23,2) = 253 (the memorable coincidence in the dossier prose)
const c232 = (23 * 22) / 2;
if (c232 !== 253) throw new Error(`C(23,2) = ${c232} ≠ 253`);
console.log(`  PASS  C(23,2) = ${c232}\n`);

// ─── 2. Seeded Monte Carlo over the real US distribution ──────────────────
type RarityRow = { mmdd: string; avgPerYear: number; isLeap: boolean };
type RarityJson = { dates: RarityRow[] };
const rarity: RarityJson = JSON.parse(readFileSync(RARITY_PATH, "utf8"));

const nonLeap = rarity.dates.filter((d) => !d.isLeap);
if (nonLeap.length !== 365) {
  throw new Error(`Expected 365 non-leap dates, got ${nonLeap.length}`);
}
const weights = nonLeap.map((d) => d.avgPerYear);
const total = weights.reduce((a, b) => a + b, 0);
const cdf: number[] = [];
{
  let cum = 0;
  for (const w of weights) {
    cum += w / total;
    cdf.push(cum);
  }
  // Tail-correct floating-point drift so the last entry is exactly 1.
  cdf[cdf.length - 1] = 1;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleIndex(rng: () => number): number {
  const r = rng();
  let lo = 0;
  let hi = cdf.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cdf[mid] < r) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const SEED = 42;
const TRIALS = 200_000;
const N = 23;

const rng = mulberry32(SEED);
let hits = 0;
for (let t = 0; t < TRIALS; t++) {
  const seen = new Uint8Array(365);
  let collided = false;
  for (let i = 0; i < N; i++) {
    const idx = sampleIndex(rng);
    if (seen[idx]) {
      collided = true;
      break;
    }
    seen[idx] = 1;
  }
  if (collided) hits += 1;
}
const pRealDist = hits / TRIALS;

// ─── 3. Cross-check ≈51.0% within ±0.5 pp ─────────────────────────────────
const realPct = pRealDist * 100;
const expected = 51.0;
const realDiff = Math.abs(realPct - expected);
const realTol = 0.5;
console.log("Monte Carlo over real US distribution:");
console.log(
  `  ${realDiff <= realTol ? "PASS" : "FAIL"}  P(shared, n=23, real-dist)  expected ≈${expected}%  actual ${realPct.toFixed(3)}%  (Δ${realDiff.toFixed(3)} pp, tol ±${realTol})`
);
console.log(`        trials=${TRIALS.toLocaleString()} seed=${SEED}`);
if (realDiff > realTol) {
  throw new Error(
    `Real-distribution MC result ${realPct.toFixed(3)}% outside ±${realTol}pp of dossier's ${expected}%.`
  );
}

// And the difference vs uniform is non-negative (the "uniform minimises
// collisions" theorem; real distribution should be ≥ uniform).
const uniformPct = pShared(23) * 100;
const liftPp = realPct - uniformPct;
console.log(
  `  ${liftPp >= -0.05 ? "PASS" : "FAIL"}  real ≥ uniform              uniform ${uniformPct.toFixed(3)}%   lift ${liftPp >= 0 ? "+" : ""}${liftPp.toFixed(3)} pp\n`
);
if (liftPp < -0.05) {
  throw new Error(
    "Real-distribution MC result is below the uniform baseline by more than MC noise — implementation bug."
  );
}

// ─── 4. Write the output ──────────────────────────────────────────────────
const out = {
  generated: new Date().toISOString().slice(0, 10),
  n: N,
  trials: TRIALS,
  seed: SEED,
  pSharedRealDist: pRealDist,
  pSharedUniform: pShared(N),
  liftPp,
  source:
    "Seeded Mulberry32 Monte Carlo over data/rarity-by-date.json (FiveThirtyEight, CC BY 4.0; Feb 29 excluded, weights renormalised).",
};

writeFileSync(OUT_PATH, JSON.stringify(out, null, 2));
const sizeKb = (JSON.stringify(out).length / 1024).toFixed(2);
console.log(`Wrote ${OUT_PATH} (${sizeKb} KB).`);
