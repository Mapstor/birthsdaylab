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
