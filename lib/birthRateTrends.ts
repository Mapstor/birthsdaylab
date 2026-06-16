import trends from "@/data/us-births-by-year.json";

export type TrendRow = {
  year: number;
  births: number;
  gfr: number | null;
  cbr: number | null;
};

export type BirthRateTrends = {
  source: {
    name: string;
    creator: string;
    license: string;
    licenseUrl: string;
    sourceUrl: string;
    csvUrl: string;
    attribution: string;
    coverage: string;
    notes: string[];
  };
  generated: string;
  yearRange: { min: number; max: number };
  provisionalYear: number;
  rows: TrendRow[];
  derived: {
    maxBirths: { year: number; births: number };
    minBirths: { year: number; births: number };
    maxGfr: { year: number; gfr: number } | null;
    minGfr: { year: number; gfr: number } | null;
    peak2024PctBelow: number;
    currentBirthsYear: number;
    currentBirths: number;
    currentGfr: number | null;
    provisionalBirths: number;
    peakBirthsYear: number;
    peakBirths: number;
  };
};

export const TRENDS: BirthRateTrends = trends as BirthRateTrends;

/** Look up the row for a given year, or null if outside range. */
export function rowFor(year: number): TrendRow | null {
  return TRENDS.rows.find((r) => r.year === year) ?? null;
}

/**
 * Verified TFR milestone facts. TFR is NOT in the vendored CSV — it's a
 * separate NCHS series. These are sourced prose, surfaced as
 * annotations on the milestone strip.
 */
export const TFR_MILESTONES = [
  { year: 1957, tfr: 3.77, note: "Baby Boom peak" },
  { year: 1972, tfr: 2.01, note: "first year below 2.1 replacement" },
  { year: 2007, tfr: 2.12, note: "brief return to replacement" },
  { year: 2023, tfr: 1.62, note: "record low" },
] as const;

export const REPLACEMENT_TFR = 2.1;
