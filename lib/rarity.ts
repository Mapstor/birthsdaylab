import rarity from "@/data/rarity-by-date.json";

export type DateEntry = {
  mmdd: string;
  month: number;
  day: number;
  avgPerYear: number;
  total: number;
  occurrences: number;
  share: number;
  rank: number | null;
  percentile: number | null;
  isLeap: boolean;
  shareOfNormalDay?: number;
};

export type WeekdayBar = {
  dow: number;
  name: string;
  fullName: string;
  avgPerOccurrence: number;
  totalBirths: number;
  occurrences: number;
};

export type MonthEntry = {
  month: number;
  name: string;
  avgPerDay: number;
  totalBirths: number;
  share: number;
};

export type MonthDetail = {
  month: number;
  name: string;
  top5: { mmdd: string; day: number; avgPerYear: number }[];
  highest: { mmdd: string; day: number; avgPerYear: number };
  lowest: { mmdd: string; day: number; avgPerYear: number };
  /** (max - min) / min × 100 — the within-month spread metric used on the
   *  page. Matches the page's "September is X% above January" framing. */
  spreadPct: number;
};

export type RarityData = {
  source: {
    name: string;
    license: string;
    licenseUrl: string;
    underlying: string[];
    temporalCoverage: string;
    geographicCoverage: string;
    attribution: string;
  };
  generated: string;
  totals: {
    totalBirths: number;
    totalYears: number;
    daysCovered: number;
    meanPerDay: number;
  };
  weekday: {
    bars: WeekdayBar[];
    peakDow: number;
    peakAvg: number;
    lowDow: number;
    lowAvg: number;
    weekdayAvg: number;
    weekendAvg: number;
    weekendGapPct: number;
  };
  monthly: MonthEntry[];
  monthDetail: MonthDetail[];
  dates: DateEntry[];
};

export const RARITY: RarityData = rarity as RarityData;

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const MONTH_DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function lookupByMMDD(mmdd: string): DateEntry | undefined {
  return RARITY.dates.find((d) => d.mmdd === mmdd);
}

export function getMostCommon(): DateEntry {
  return RARITY.dates
    .filter((d) => !d.isLeap)
    .reduce((a, b) => (a.rank! < b.rank! ? a : b));
}

export function getLeastCommonDayBornOn(): DateEntry {
  // The lowest-rank non-leap date (rank closest to 365).
  return RARITY.dates
    .filter((d) => !d.isLeap)
    .reduce((a, b) => (a.rank! > b.rank! ? a : b));
}

export function getLeapEntry(): DateEntry {
  return RARITY.dates.find((d) => d.isLeap)!;
}

export function getTopN(n: number): DateEntry[] {
  return [...RARITY.dates]
    .filter((d) => !d.isLeap)
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity))
    .slice(0, n);
}

export function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
}

export function pctVsMean(entry: DateEntry): number {
  if (entry.isLeap) {
    return ((entry.avgPerYear - RARITY.totals.meanPerDay) /
      RARITY.totals.meanPerDay) *
      100;
  }
  return ((entry.avgPerYear - RARITY.totals.meanPerDay) /
    RARITY.totals.meanPerDay) *
    100;
}

export function formatMMDD(month: number, day: number): string {
  return `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function formatLongDate(month: number, day: number): string {
  return `${MONTH_NAMES[month - 1]} ${day}`;
}

export function parseMMDD(
  s: string | undefined
): { month: number; day: number } | null {
  if (!s) return null;
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(s);
  if (!m) return null;
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > MONTH_DAYS[month - 1]) return null;
  return { month, day };
}

export function dayOfWeekFor(
  year: number,
  month: number,
  day: number
): number {
  // ISO: 1 = Mon … 7 = Sun. Matches dataset encoding.
  const d = new Date(Date.UTC(year, month - 1, day));
  const js = d.getUTCDay(); // 0=Sun … 6=Sat
  return ((js + 6) % 7) + 1;
}

export function isValidYear(y: number): boolean {
  return Number.isInteger(y) && y >= 1900 && y <= 2099;
}
