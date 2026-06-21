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

// ─── 1b. Triple-birthday variant — dual-path gate ─────────────────────────
//   Path A (page runtime, log-space closed-form): the same code path the page
//   calls at render time.
//   Path B (build script, state-space DP over (people-placed, dates-with-2)):
//   a structurally different algorithm. If they disagree at any n in [2..100]
//   by more than 1e-12 the build fails — the formula in path A would have an
//   off-by-one or arithmetic bug.
//   Reference threshold (Wikipedia birthday-problem extension): 50% at n=88.

import {
  pNoTriple,
  pNoNearMatch,
  HASH_ROWS,
  SHATTERED_COST,
} from "../lib/paradox";

function pNoTripleDP(n: number): number {
  // dp[s2] = probability mass after i people placed, with exactly s2 dates
  // hosting a pair. s1 = i - 2*s2 is implicit. Triple events are absorbed
  // into "game over" — we never carry probability mass past that state.
  let dp = new Float64Array(Math.floor(n / 2) + 1);
  dp[0] = 1;
  for (let i = 0; i < n; i++) {
    const next = new Float64Array(Math.floor((i + 1) / 2) + 1);
    for (let s2 = 0; s2 < dp.length; s2++) {
      const mass = dp[s2];
      if (mass === 0) continue;
      const s1 = i - 2 * s2;
      const pFresh = (365 - s1 - s2) / 365; // → (i+1, s2)
      const pSingleton = s1 / 365;          // → (i+1, s2+1)
      // pTriple = s2 / 365 — mass leaks out (absorbed)
      next[s2] += mass * pFresh;
      if (s2 + 1 < next.length) next[s2 + 1] += mass * pSingleton;
    }
    dp = next;
  }
  let sum = 0;
  for (let s2 = 0; s2 < dp.length; s2++) sum += dp[s2];
  return sum;
}

console.log("Triple-birthday dual-path gate (closed-form vs DP):");
let tripleMaxAbsDelta = 0;
let tripleMaxAt = 0;
for (let n = 2; n <= 100; n++) {
  const a = pNoTriple(n);
  const b = pNoTripleDP(n);
  const delta = Math.abs(a - b);
  if (delta > tripleMaxAbsDelta) {
    tripleMaxAbsDelta = delta;
    tripleMaxAt = n;
  }
}
const TRIPLE_DUAL_TOL = 1e-12;
const tripleDualPass = tripleMaxAbsDelta <= TRIPLE_DUAL_TOL;
console.log(
  `  ${tripleDualPass ? "PASS" : "FAIL"}  max|Δ| over n=2..100   ${tripleMaxAbsDelta.toExponential(2)} at n=${tripleMaxAt}  (tol ${TRIPLE_DUAL_TOL.toExponential(0)})`
);
if (!tripleDualPass) {
  throw new Error(
    `Triple dual-path disagreement at n=${tripleMaxAt}: |Δ|=${tripleMaxAbsDelta.toExponential(3)} exceeds tol ${TRIPLE_DUAL_TOL}. STOP — bring this to the human.`
  );
}

const tripleAt87 = 1 - pNoTriple(87);
const tripleAt88 = 1 - pNoTriple(88);
const tripleThresholdPass = tripleAt87 < 0.5 && tripleAt88 >= 0.5;
console.log(
  `  ${tripleThresholdPass ? "PASS" : "FAIL"}  50% threshold at n=88   P(n=87)=${(tripleAt87 * 100).toFixed(3)}%  P(n=88)=${(tripleAt88 * 100).toFixed(3)}%`
);
if (!tripleThresholdPass) {
  throw new Error(
    `Triple 50% threshold drifted: expected first n≥0.5 to be 88 (Wikipedia).`
  );
}

const tripleAnchorsExpected: Record<number, number> = {
  30: 2.85,
  50: 12.64,
  88: 51.11,
  100: 64.59,
};
for (const [nStr, exp] of Object.entries(tripleAnchorsExpected)) {
  const nn = Number(nStr);
  const actual = (1 - pNoTriple(nn)) * 100;
  const pass = Math.abs(actual - exp) <= 0.1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  P(triple, n=${nn})            expected ≈${exp}%  actual ${actual.toFixed(3)}%`
  );
  if (!pass) throw new Error(`Triple anchor n=${nn} drifted.`);
}
console.log("");

// ─── 1c. Near-match-within-1 variant — dual-path gate ─────────────────────
//   Path A: closed-form (page runtime).
//   Path B: exhaustive brute-force at n=2 (133K tuples) and n=3 (48.6M tuples).
//   The full 365^n enumeration is only feasible at n≤3; for n≥4 the dual
//   path falls back to the closed form alone (we do this honestly — the
//   closed form is what the page renders, and at n=2,3 the brute-force is
//   true exhaustive enumeration with no math at all).
//   Reference threshold (Wikipedia birthday-problem near-matches; Abramson &
//   Moser 1970, non-circular linear 365-day year): 50% at n=14.

function pNoNearMatchBruteForce(n: number): number {
  if (n === 2) {
    // Count (a, b) ∈ [1, 365]^2 with |a - b| ≥ 2.
    let valid = 0;
    for (let a = 1; a <= 365; a++) {
      for (let b = 1; b <= 365; b++) {
        if (Math.abs(a - b) >= 2) valid += 1;
      }
    }
    return valid / (365 * 365);
  }
  if (n === 3) {
    // Count (a, b, c) ∈ [1, 365]^3 with all three pairwise gaps ≥ 2.
    let valid = 0;
    for (let a = 1; a <= 365; a++) {
      for (let b = 1; b <= 365; b++) {
        const abOk = Math.abs(a - b) >= 2;
        if (!abOk) continue;
        for (let c = 1; c <= 365; c++) {
          if (Math.abs(a - c) >= 2 && Math.abs(b - c) >= 2) valid += 1;
        }
      }
    }
    return valid / (365 * 365 * 365);
  }
  throw new Error("brute-force only defined for n=2,3");
}

console.log("Near-match dual-path gate (closed-form vs exhaustive brute force):");
const NEAR_DUAL_TOL = 1e-12;
for (const n of [2, 3]) {
  const a = pNoNearMatch(n);
  const b = pNoNearMatchBruteForce(n);
  const delta = Math.abs(a - b);
  const pass = delta <= NEAR_DUAL_TOL;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  n=${n}  closed-form=${a.toFixed(12)}  brute=${b.toFixed(12)}  |Δ|=${delta.toExponential(2)}`
  );
  if (!pass) {
    throw new Error(
      `Near-match dual-path disagreement at n=${n}: |Δ|=${delta.toExponential(3)}. STOP — bring this to the human; the closed-form (365-n+1)!/((365-2n+1)!·365^n) may have an off-by-one for the non-circular linear-year variant.`
    );
  }
}

const nearAt13 = 1 - pNoNearMatch(13);
const nearAt14 = 1 - pNoNearMatch(14);
const nearThresholdPass = nearAt13 < 0.5 && nearAt14 >= 0.5;
console.log(
  `  ${nearThresholdPass ? "PASS" : "FAIL"}  50% threshold at n=14   P(n=13)=${(nearAt13 * 100).toFixed(3)}%  P(n=14)=${(nearAt14 * 100).toFixed(3)}%`
);
if (!nearThresholdPass) {
  throw new Error(
    `Near-match 50% threshold drifted: expected first n≥0.5 to be 14 (Wikipedia / Abramson-Moser).`
  );
}

const nearAnchorsExpected: Record<number, number> = {
  5: 7.96,
  10: 31.42,
  14: 53.68,
  20: 80.39,
};
for (const [nStr, exp] of Object.entries(nearAnchorsExpected)) {
  const nn = Number(nStr);
  const actual = (1 - pNoNearMatch(nn)) * 100;
  const pass = Math.abs(actual - exp) <= 0.1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  P(near-match, n=${nn})        expected ≈${exp}%  actual ${actual.toFixed(3)}%`
  );
  if (!pass) throw new Error(`Near-match anchor n=${nn} drifted.`);
}
console.log("");

// ─── 1d. Crypto bit-size tripwires + SHAttered string lock ────────────────
console.log("Crypto tripwires:");
const expectedHashBits: Record<string, number> = {
  MD5: 128,
  "SHA-1": 160,
  "SHA-256": 256,
};
for (const row of HASH_ROWS) {
  const exp = expectedHashBits[row.name];
  if (exp === undefined) {
    throw new Error(`Unexpected hash row "${row.name}" in HASH_ROWS.`);
  }
  const bitsPass = row.bits === exp;
  const expPass = row.birthdayExp === Math.floor(exp / 2);
  console.log(
    `  ${bitsPass && expPass ? "PASS" : "FAIL"}  ${row.name.padEnd(8)}  bits=${row.bits} (exp ${exp})   birthday-exp=${row.birthdayExp} (exp ${Math.floor(exp / 2)})`
  );
  if (!bitsPass) throw new Error(`${row.name} bit size drifted: ${row.bits} ≠ ${exp}.`);
  if (!expPass) throw new Error(`${row.name} birthday exponent drifted: ${row.birthdayExp} ≠ ${Math.floor(exp / 2)}.`);
}
const SHATTERED_EXPECTED = "~2^63.1, as the SHAttered team reported";
const shatteredPass = SHATTERED_COST === SHATTERED_EXPECTED;
console.log(
  `  ${shatteredPass ? "PASS" : "FAIL"}  SHAttered cost string-lock   "${SHATTERED_COST}"`
);
if (!shatteredPass) {
  throw new Error(
    `SHAttered cost drifted from dossier-locked string:\n  got:      "${SHATTERED_COST}"\n  expected: "${SHATTERED_EXPECTED}"`
  );
}
console.log("");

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
