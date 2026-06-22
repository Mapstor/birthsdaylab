import life from "@/data/life-table-2023.json";

export type LifeRow = {
  age: number;
  maleLE: number;
  femaleLE: number;
  maleSurv: number;
  femaleSurv: number;
};

export type LifeTable = {
  source: {
    name: string;
    creator: string;
    url: string;
    license: string;
    licenseUrl: string;
    retrieved: string;
    temporalCoverage: string;
    geographicCoverage: string;
    attribution: string;
    note: string;
  };
  generated: string;
  maxAge: number;
  rows: LifeRow[];
  survival: {
    age50: { malePct: number; femalePct: number };
    age65: { malePct: number; femalePct: number };
    age75: { malePct: number; femalePct: number };
    age80: { malePct: number; femalePct: number };
    age85: { malePct: number; femalePct: number };
    age90: { malePct: number; femalePct: number };
    age100: { malePct: number; femalePct: number };
    medianMaleAge: number;
    medianFemaleAge: number;
  };
};

/** Milestone ages featured in the survival table and chart annotations. */
export const SURVIVAL_MILESTONES = [50, 65, 75, 80, 85, 90, 100] as const;

/** Reference year used by cohort-survival displays on /birthday-twins §5
 *  (and any other "alive today" derivations). Bump this when the SSA
 *  table is refreshed. The 2023 period table is the latest available;
 *  applying it to a 2026 cohort gives "what fraction of a 2023-mortality
 *  cohort would still be alive in 2026". Honest framing is the page's
 *  responsibility. */
export const COHORT_REFERENCE_YEAR = 2026;

/** Earliest birth year the §5 picker accepts. Below this, the period
 *  table is at age ≥ maxAge (100) and the figure is capped — we surface
 *  the same answer for any earlier year, with the period-basis caveat
 *  making clear the true cohort-specific survival is somewhat higher. */
export const COHORT_MIN_BIRTH_YEAR = 1920;

/**
 * Estimated share of an original U.S. cohort born in `birthYear` still
 * alive in the reference year. Population-average estimate on the 2023
 * SSA period basis (sex-combined 50/50 average); not a personal
 * prediction. For older birth years the period table over-estimates
 * mortality (it assumes 2023 rates held throughout their lifespan), so
 * the TRUE survival is somewhat higher than what this returns — the page
 * prose surfaces that caveat explicitly.
 *
 * Returns a fraction in [0, 1]. Clamps the implied age to [0, maxAge].
 */
export function cohortSurvivalFraction(birthYear: number): number {
  const ageRaw = COHORT_REFERENCE_YEAR - birthYear;
  const age = Math.max(0, Math.min(LIFE.maxAge, ageRaw));
  const row = LIFE.rows[age];
  const avg = (row.maleSurv + row.femaleSurv) / 2;
  return avg / 100_000;
}

export const LIFE: LifeTable = life as LifeTable;

/**
 * Lookup the LE row for an exact age. For ages above the table's max,
 * returns the max-age row (the page surfaces a "≥{maxAge}" caveat alongside
 * the figure).
 */
export function lookupLifeRow(age: number): {
  row: LifeRow;
  capped: boolean;
} {
  if (age < 0) return { row: LIFE.rows[0], capped: true };
  if (age >= LIFE.maxAge) {
    return { row: LIFE.rows[LIFE.maxAge], capped: age > LIFE.maxAge };
  }
  return { row: LIFE.rows[age], capped: false };
}
