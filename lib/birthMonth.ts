import stability from "@/data/birth-month-stability.json";
import { RARITY, MONTH_NAMES } from "@/lib/rarity";

export type StabilityYear = {
  year: number;
  septAvgPerDay: number;
  janAvgPerDay: number;
  premiumPct: number;
};

export type StabilityStats = {
  n: number;
  meanPct: number;
  stdevPct: number;
  minPct: number;
  maxPct: number;
  minYear: number;
  maxYear: number;
  early7MeanPct: number;
  late7MeanPct: number;
  earlyLateDeltaPp: number;
};

export type StabilityData = {
  source: string;
  generated: string;
  yearly: StabilityYear[];
  stats: StabilityStats;
};

export const STABILITY: StabilityData = stability as StabilityData;

/**
 * Conception-month inference (MONTHLY-LEVEL ONLY). The 9-month shift is an
 * approximation — actual gestation is 38-40 weeks and varies — and the
 * inference is on the MONTH average, not on individual days. The daily
 * holiday dips (Christmas, Thanksgiving, July 4, New Year's) are
 * scheduling artifacts of elective deliveries and carry NO conception-side
 * meaning — that distinction is the page's responsibility to make clear.
 *
 * Returns the monthly aggregate re-labelled so that each conception month
 * maps to its 9-month-later birth month, with the original avgPerDay and
 * the implied birth-side rank carried over.
 */
export type ConceptionRow = {
  conceptionMonth: number; // 1..12
  conceptionName: string;
  birthMonth: number; // 1..12
  birthName: string;
  avgPerDay: number; // avg births per day in the resulting birth month
  birthRank: number; // 1..12, where 1 = most-common birth month per day
};

export function conceptionRanking(): ConceptionRow[] {
  // Birth-month ranking by avgPerDay (1 = highest).
  const ranked = [...RARITY.monthly]
    .sort((a, b) => b.avgPerDay - a.avgPerDay)
    .map((m, i) => ({ ...m, rank: i + 1 }));
  // Conception month = (birth month - 9) mod 12; -9 ≡ +3 (mod 12).
  // Birth Sep (9) → Conception Dec (12); Birth Jan (1) → Conception Apr (4).
  return ranked
    .map((m) => {
      const conceptionMonth = ((m.month - 9 - 1 + 12) % 12) + 1; // 1..12, with wrap
      return {
        conceptionMonth,
        conceptionName: MONTH_NAMES[conceptionMonth - 1],
        birthMonth: m.month,
        birthName: m.name,
        avgPerDay: m.avgPerDay,
        birthRank: m.rank,
      };
    })
    .sort((a, b) => a.birthRank - b.birthRank);
}
