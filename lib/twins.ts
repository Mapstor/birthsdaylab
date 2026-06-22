/**
 * Birthday-twins synthesis — the single source of truth for /birthday-twins.
 *
 * Every consumer reads from here: the page text, both SVGs, the per-result
 * OG card, and the JSON-LD. The same "attribution can't drift between the
 * headline and the citation" architecture as /generation-calculator.
 *
 * Core compute: estimated twins = (population / 365.25) × dateFrequencyMultiplier
 * where the multiplier = avgPerYear / meanPerDay (from the rarity dataset).
 *
 * Feb 29 is a calibrated special case — the ~5M leapling figure dominates
 * because the calendar-occurrence rate (1-in-1,461) outweighs any natural-
 * distribution effect. Deriving Feb 29 from the rarity multiplier would be
 * wrong by roughly 4×.
 */

import { RARITY, lookupByMMDD, formatMMDD } from "./rarity";
import {
  LEAPLINGS_WORLDWIDE,
  UN_WORLD_POPULATION_2024,
  US_POPULATION_V2024,
} from "./constants";

const DAYS_PER_YEAR = 365.25;

/** Date-frequency multiplier — 1.00 = average. Sep 9 ≈ 1.105, Dec 25 ≈ 0.591. */
export function frequencyMultiplier(month: number, day: number): number {
  const entry = lookupByMMDD(formatMMDD(month, day));
  if (!entry) return 1.0;
  if (entry.isLeap) return 1.0;
  return entry.avgPerYear / RARITY.totals.meanPerDay;
}

export type TwinsResult = {
  /** Worldwide birthday-twins count (same month/day, alive today), rounded. */
  worldwide: number;
  /** U.S. birthday-twins count, rounded. */
  us: number;
  /** Births per day in the U.S. (~9,900) — your "same-day-same-year" twins. */
  exactDayUs: number;
  /** Births per day worldwide (~370,000). */
  exactDayWorld: number;
  /** Frequency multiplier vs the average date (1.00 = average). */
  multiplier: number;
  /** Rarity rank (1 = most common); null for Feb 29. */
  rank: number | null;
  /** Share of all U.S. births in 1994–2014 (0–1). */
  share: number | null;
  /** True for Feb 29 (the special case). */
  isLeap: boolean;
};

/** Compute the full twins payload for any date in the rarity table. */
export function computeTwinsForDate(month: number, day: number): TwinsResult | null {
  const mmdd = formatMMDD(month, day);
  const entry = lookupByMMDD(mmdd);
  if (!entry) return null;

  // Exact-day twins (same date AND same year). Matches /birth-statistics.
  // U.S.: 3,628,934 / 366 ≈ 9,915.  World: midpoint UN low/high / 365 ≈ 372k.
  const exactDayUs = 9_915;
  const exactDayWorld = 372_000;

  if (entry.isLeap) {
    // Feb 29 — use the verified ~5M leaplings worldwide figure directly.
    // U.S. share scales from that by the U.S./world population ratio.
    const usShareOfWorld = US_POPULATION_V2024 / UN_WORLD_POPULATION_2024;
    return {
      worldwide: LEAPLINGS_WORLDWIDE,
      us: Math.round(LEAPLINGS_WORLDWIDE * usShareOfWorld),
      exactDayUs,
      exactDayWorld,
      multiplier: 1.0,
      rank: null,
      share: entry.share,
      isLeap: true,
    };
  }

  const mult = entry.avgPerYear / RARITY.totals.meanPerDay;
  const worldwide = Math.round((UN_WORLD_POPULATION_2024 / DAYS_PER_YEAR) * mult);
  const us = Math.round((US_POPULATION_V2024 / DAYS_PER_YEAR) * mult);

  return {
    worldwide,
    us,
    exactDayUs,
    exactDayWorld,
    multiplier: mult,
    rank: entry.rank,
    share: entry.share,
    isLeap: false,
  };
}

/** Parse ?d=MM-DD into a birthday. Returns null for malformed input. */
export function parseTwinsParam(raw: unknown): { month: number; day: number } | null {
  if (typeof raw !== "string") return null;
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(raw);
  if (!m) return null;
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (!Number.isInteger(month) || !Number.isInteger(day)) return null;
  if (month < 1 || month > 12) return null;
  const mmdd = formatMMDD(month, day);
  const entry = lookupByMMDD(mmdd);
  if (!entry) return null; // covers invalid combos like 02-30, 04-31, etc.
  return { month, day };
}

/** "~22M" / "~8.2B" / "~930k" — human-friendly approximate format.
 *  Honest framing per the dossier's "every number is an estimate" rule. */
export function formatApprox(n: number): string {
  if (n >= 1_000_000_000) {
    return `~${(n / 1_000_000_000).toFixed(1).replace(/\.0$/, "")}B`;
  }
  if (n >= 10_000_000) {
    return `~${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (n >= 1_000_000) {
    return `~${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  }
  if (n >= 100_000) {
    return `~${Math.round(n / 1000)}k`;
  }
  if (n >= 10_000) {
    return `~${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return `~${n.toLocaleString()}`;
}

/** Date frequencies for the comparison chart (peak / average / low). */
export function comparisonBenchmarks(): {
  peak: TwinsResult;
  low: TwinsResult;
  average: { worldwide: number; us: number };
} {
  const peak = computeTwinsForDate(9, 9)!;
  const low = computeTwinsForDate(12, 25)!;
  const average = {
    worldwide: Math.round(UN_WORLD_POPULATION_2024 / DAYS_PER_YEAR),
    us: Math.round(US_POPULATION_V2024 / DAYS_PER_YEAR),
  };
  return { peak, low, average };
}
