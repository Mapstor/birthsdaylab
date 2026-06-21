/**
 * Pure probability — no dataset. The "primary source" is the math itself,
 * verified at build time against the dossier anchors by
 * scripts/build-paradox-data.ts. These functions are the same the build
 * script uses; if either implementation drifts, the build refuses to ship.
 */

import realData from "@/data/paradox-realworld.json";

export type ParadoxRealWorld = {
  generated: string;
  n: number;
  trials: number;
  seed: number;
  pSharedRealDist: number;
  pSharedUniform: number;
  liftPp: number;
  source: string;
};

export const REAL: ParadoxRealWorld = realData as ParadoxRealWorld;

export const N_DAYS = 365; // Feb 29 set aside; explained in prose.

/** P(no two of n people share a birthday) under 365 equally likely days. */
export function pNoneShare(n: number): number {
  if (n <= 1) return 1;
  if (n > N_DAYS) return 0;
  let p = 1;
  for (let k = 0; k < n; k++) p *= (N_DAYS - k) / N_DAYS;
  return p;
}

/** P(at least two of n people share a birthday). */
export function pAtLeastTwoShare(n: number): number {
  return 1 - pNoneShare(n);
}

/** P(among n other people, at least one shares YOUR specific birthday). */
export function pSomeoneSharesYours(n: number): number {
  if (n < 0) return 0;
  return 1 - Math.pow((N_DAYS - 1) / N_DAYS, n);
}

/**
 * P(no date is occupied by 3 or more of n people) — closed-form occupancy
 * sum where i = number of dates with exactly 2 people:
 *   #(no-triple ordered tuples) = Σ_{i=0..⌊n/2⌋} C(365, i) · C(365-i, n-2i) · n! / 2^i
 * The same identity is independently verified at build time by a
 * state-space DP (people-placed × dates-with-2-people). See
 * scripts/build-paradox-data.ts. Both paths agree to ±1e-12 at every n.
 *
 * Numerics: the C(·) · n! / 2^i term grows astronomically, but we work in
 * log-space to keep things in double precision through n=100.
 */
export function pNoTriple(n: number): number {
  if (n <= 2) return 1;
  if (n > 2 * N_DAYS) return 0;
  const logNDays = Math.log(N_DAYS);
  const logFactN = logFact(n);
  let logSum = -Infinity;
  for (let i = 0; i <= Math.floor(n / 2); i++) {
    const m = n - 2 * i;
    const logTerm =
      logChoose(N_DAYS, i) +
      logChoose(N_DAYS - i, m) +
      logFactN -
      i * Math.LN2;
    logSum = logAdd(logSum, logTerm);
  }
  const logProb = logSum - n * logNDays;
  return Math.exp(logProb);
}

export function pAtLeastTriple(n: number): number {
  return 1 - pNoTriple(n);
}

/**
 * P(no two of n people have birthdays within 1 calendar day of each other)
 * on a LINEAR (non-circular) 365-day year. Days are integers in [1, 365];
 * "within 1 day" means |day_i − day_j| ≤ 1 (difference of 0 or 1).
 *
 * Equivalent to: all n birthdays distinct and all pairwise gaps ≥ 2.
 * Number of valid ordered tuples = n! · C(365 − n + 1, n)
 *                                = (365 − n + 1)! / (365 − 2n + 1)!
 * P(no near-match) = that count / 365^n.
 *
 * Independently verified at build time by exhaustive enumeration at
 * n = 2 and n = 3 (the only n small enough for full 365^n brute-force).
 * Defined for n ≤ 183; returns 0 above.
 *
 * Non-circularity is a substantive choice the dossier locks: Jan 1 and
 * Dec 31 are NOT treated as adjacent here. Circular variants exist and
 * give slightly different numbers.
 */
export function pNoNearMatch(n: number): number {
  if (n <= 1) return 1;
  if (2 * n - 1 > N_DAYS) return 0;
  // Use log-space ratio of falling factorial (365-n+1)! / (365-2n+1)!
  // = ∏_{k=0..n-1} (365 - n + 1 + k) ... hmm cleaner form:
  // = ∏_{k=0..n-1} (365 - 2(n-1) + k) ... still off. Direct:
  // (365-n+1)·(365-n)·(365-n-1)·...·(365-2n+2)  [n factors total]
  // divided by 365^n.
  let p = 1;
  for (let k = 0; k < n; k++) {
    p *= (N_DAYS - n + 1 - k) / N_DAYS;
  }
  return p;
}

export function pAtLeastNearMatch(n: number): number {
  return 1 - pNoNearMatch(n);
}

/** Smallest n such that the chosen probability function ≥ target. */
export function smallestNForThreshold(
  target: number,
  mode: "classic" | "yours" | "triple" | "near-match"
): number {
  const fnByMode = {
    classic: pAtLeastTwoShare,
    yours: pSomeoneSharesYours,
    triple: pAtLeastTriple,
    "near-match": pAtLeastNearMatch,
  } as const;
  const fn = fnByMode[mode];
  let n = 1;
  while (fn(n) < target && n < 20_000) n += 1;
  return n;
}

// ─── numerics ────────────────────────────────────────────────────────────

const LOG_FACT_CACHE: number[] = [0, 0];
function logFact(n: number): number {
  if (n < 0) throw new Error("logFact: n<0");
  while (LOG_FACT_CACHE.length <= n) {
    LOG_FACT_CACHE.push(
      LOG_FACT_CACHE[LOG_FACT_CACHE.length - 1] +
        Math.log(LOG_FACT_CACHE.length)
    );
  }
  return LOG_FACT_CACHE[n];
}
function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) return -Infinity;
  if (k === 0 || k === n) return 0;
  return logFact(n) - logFact(k) - logFact(n - k);
}
function logAdd(a: number, b: number): number {
  if (a === -Infinity) return b;
  if (b === -Infinity) return a;
  return a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b));
}

// ─── crypto data (dossier-locked, sanity-gated) ──────────────────────────

/** Hash function descriptors — bit sizes are universal constants and are
 *  tripwire-asserted in scripts/build-paradox-data.ts. Any drift fails the
 *  build. */
export type HashRow = {
  name: string;
  bits: number;
  /** "approximately 2^(b/2)" — the standard birthday-bound exponent. */
  birthdayExp: number;
  /** Practical-status line for the caveat list. */
  practical: string;
};

export const HASH_ROWS: ReadonlyArray<HashRow> = [
  {
    name: "MD5",
    bits: 128,
    birthdayExp: 64,
    practical:
      "Chosen-prefix cryptanalytic collisions now found in seconds to minutes on commodity hardware — far below the 2^64 birthday floor.",
  },
  {
    name: "SHA-1",
    bits: 160,
    birthdayExp: 80,
    practical:
      "SHAttered (2017) found a collision at ~2^63.1, as the SHAttered team reported — well below the 2^80 birthday floor — using chosen-prefix cryptanalysis. Follow-up work (Leurent–Peyrin, 2020) brought the cost lower still.",
  },
  {
    name: "SHA-256",
    bits: 256,
    birthdayExp: 128,
    practical:
      "No known practical attack beats the 2^128 birthday floor. Still considered secure for collision resistance.",
  },
];

/** Frozen string literal for the SHAttered attack cost — the dossier
 *  locks this to the exact wording the SHAttered team reported. Do not
 *  recompute or refine. */
export const SHATTERED_COST = "~2^63.1, as the SHAttered team reported";

/** Dossier §3 table — the always-visible probability ladder. */
export const CLASSIC_TABLE_ROWS: { n: number; emphasis?: "yes" | "first" }[] = [
  { n: 5 },
  { n: 10 },
  { n: 20 },
  { n: 22 },
  { n: 23, emphasis: "yes" },
  { n: 30 },
  { n: 40 },
  { n: 41, emphasis: "first" },
  { n: 50 },
  { n: 57, emphasis: "first" },
  { n: 70, emphasis: "first" },
  { n: 100 },
];

export const YOURS_TABLE_ROWS: { n: number; emphasis?: "yes" }[] = [
  { n: 23 },
  { n: 100 },
  { n: 253, emphasis: "yes" },
  { n: 1679 },
];

/** Mini-tables for the variant sections. The emphasis row is the
 *  first-past-50% row, locked to the Wikipedia-cited threshold and
 *  re-verified at build time. */
export const TRIPLE_TABLE_ROWS: { n: number; emphasis?: "yes" }[] = [
  { n: 30 },
  { n: 50 },
  { n: 88, emphasis: "yes" },
  { n: 100 },
];

export const NEAR_MATCH_TABLE_ROWS: { n: number; emphasis?: "yes" }[] = [
  { n: 5 },
  { n: 10 },
  { n: 14, emphasis: "yes" },
  { n: 20 },
];

/**
 * Mulberry32 — small, fast, deterministic PRNG. Public-domain-equivalent
 * snippet by Tommy Ettinger. Used client-side for the "Simulate a room"
 * button. Determinism not strictly needed here, but a documented PRNG keeps
 * the surface honest.
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Clamp + integer-coerce the n input from the URL. */
export function parseN(raw: unknown): number | null {
  if (typeof raw !== "string") return null;
  const m = /^[0-9]+$/.exec(raw);
  if (!m) return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1 || n > 100) return null;
  return Math.floor(n);
}

/** Format a probability as a string with sensible precision. Never rounds
 *  up to 100% unless the probability is exactly 1 — important for the
 *  high end of the birthday-paradox curve where reading "100%" would be
 *  misleading (P(shared, 100) = 99.99997%, not 100%). */
export function formatProb(p: number): string {
  if (p >= 1) return "100%";
  const pct = p * 100;
  if (pct >= 99.99) {
    // Truncate (don't round) to 5 decimals so we never tip to 100.00000.
    const truncated = Math.floor(pct * 100000) / 100000;
    return truncated.toFixed(5) + "%";
  }
  if (pct >= 99) return pct.toFixed(3) + "%";
  if (pct >= 1) return pct.toFixed(2) + "%";
  return pct.toFixed(3) + "%";
}
