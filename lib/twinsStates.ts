import data from "@/data/twins-states.json";

/**
 * Per-state population data for /birthday-twins §3.
 *
 * Single vintage: U.S. Census Bureau Vintage 2024 (POPESTIMATE2024,
 * as of July 1, 2024). The Census documentation says vintages must NOT
 * be combined — this entire dataset is V2024 from one CSV, sum-verified
 * at build time against the published US total of 340,110,988.
 */

export type StateRow = {
  state: string;
  pop: number;
};

export type TwinsStatesData = {
  source: {
    name: string;
    shortName: string;
    column: string;
    license: string;
    licenseUrl: string;
    citation: string;
  };
  vintage: string;
  generated: string;
  total: number;
  rows: StateRow[];
  top5: string[];
};

export const STATES: TwinsStatesData = data as TwinsStatesData;

const DAYS_PER_YEAR = 365.25;

/**
 * "Birthday twins" count in a state on the average day = state population
 * divided by 365.25. Returns an integer.
 */
export function twinsInStateAvg(pop: number): number {
  return Math.round(pop / DAYS_PER_YEAR);
}

/**
 * Multiplier-aware variant: the average count scaled by the user's
 * date-frequency multiplier (1.0 = average, ~1.10 for Sep 9, ~0.59 for
 * Dec 25). Same multiplier the existing tool uses; ranking is unchanged.
 */
export function twinsInStateForMultiplier(pop: number, multiplier: number): number {
  return Math.round((pop / DAYS_PER_YEAR) * multiplier);
}
