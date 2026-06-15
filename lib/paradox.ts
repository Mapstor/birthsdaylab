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

/** Smallest n such that the chosen probability function ≥ target. */
export function smallestNForThreshold(
  target: number,
  mode: "classic" | "yours"
): number {
  const fn = mode === "classic" ? pAtLeastTwoShare : pSomeoneSharesYours;
  let n = 1;
  while (fn(n) < target && n < 20_000) n += 1;
  return n;
}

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
