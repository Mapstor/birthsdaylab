/**
 * Generation lookup — the single source of truth for /generation-calculator.
 *
 * Every consumer reads from here: the page text, the table, the timeline SVG,
 * the overlap-detail SVG, the per-result OG card, and the JSON-LD. If a range
 * is ever revised (Pew or McCrindle), one file changes.
 *
 * Integrity requirement (dossier §10): Pew through Gen Z; Gen Alpha + Gen Beta
 * are McCrindle Research, not Pew, not government. Greatest/G.I. is pre-Pew
 * convention. The 2010–2012 Gen Z / Gen Alpha overlap is structural — looked
 * up as a list, not a single value — so the dual attribution can't be lost.
 */

export type GenerationSource = "pew" | "mccrindle" | "convention";

export type Generation = {
  id: string;
  name: string;
  /** Short label used in tight spaces (chips, marker labels). */
  abbr: string;
  /** "You're {headlineForm}" — pre-composed to handle articles + plurals
   *  honestly. "a Millennial", "Gen X", "a Baby Boomer", "a member of the
   *  Silent Generation". Read directly by the result block, the OG route,
   *  and the seo headline. */
  headlineForm: string;
  startYear: number;
  endYear: number;
  source: GenerationSource;
};

/** Bounded year input. Pre-1901 has no entry on this page (the dossier doesn't
 *  authorize earlier labels); post-2039 is past Gen Beta — Pew has not named
 *  Gen Z's successors and McCrindle hasn't defined anything past Beta. */
export const MIN_YEAR = 1901;
export const MAX_YEAR = 2039;

export const GENERATIONS: readonly Generation[] = [
  {
    id: "greatest",
    name: "Greatest Generation (G.I. Generation)",
    abbr: "Greatest",
    headlineForm: "a member of the Greatest Generation",
    startYear: 1901,
    endYear: 1927,
    source: "convention",
  },
  {
    id: "silent",
    name: "Silent Generation",
    abbr: "Silent",
    headlineForm: "a member of the Silent Generation",
    startYear: 1928,
    endYear: 1945,
    source: "pew",
  },
  {
    id: "boomers",
    name: "Baby Boomers",
    abbr: "Boomers",
    headlineForm: "a Baby Boomer",
    startYear: 1946,
    endYear: 1964,
    source: "pew",
  },
  {
    id: "genx",
    name: "Generation X",
    abbr: "Gen X",
    headlineForm: "Gen X",
    startYear: 1965,
    endYear: 1980,
    source: "pew",
  },
  {
    id: "millennials",
    name: "Millennials (Generation Y)",
    abbr: "Millennials",
    headlineForm: "a Millennial",
    startYear: 1981,
    endYear: 1996,
    source: "pew",
  },
  {
    id: "genz",
    name: "Generation Z",
    abbr: "Gen Z",
    headlineForm: "Gen Z",
    startYear: 1997,
    endYear: 2012,
    source: "pew",
  },
  {
    id: "alpha",
    name: "Generation Alpha",
    abbr: "Gen Alpha",
    headlineForm: "Gen Alpha",
    startYear: 2010,
    endYear: 2024,
    source: "mccrindle",
  },
  {
    id: "beta",
    name: "Generation Beta",
    abbr: "Gen Beta",
    headlineForm: "Gen Beta",
    startYear: 2025,
    endYear: 2039,
    source: "mccrindle",
  },
];

/** Informal cusp labels (dossier §3 — "folk terms, not official"). */
export type Cusp = {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  betweenLabel: string;
};

export const CUSPS: readonly Cusp[] = [
  {
    id: "xennial",
    name: "Xennial",
    startYear: 1977,
    endYear: 1983,
    betweenLabel: "Gen X / Millennial",
  },
  {
    id: "zillennial",
    name: "Zillennial",
    startYear: 1993,
    endYear: 1998,
    betweenLabel: "Millennial / Gen Z",
  },
];

/**
 * Returns ALL generations whose range contains `year`. Returns an array
 * because the 2010–2012 Gen Z (Pew) / Gen Alpha (McCrindle) overlap is a
 * structural fact: both frameworks apply.
 */
export function lookupGenerations(year: number): Generation[] {
  return GENERATIONS.filter((g) => year >= g.startYear && year <= g.endYear);
}

/** Returns the cusp this year falls in, or `null`. */
export function cuspFor(year: number): Cusp | null {
  return (
    CUSPS.find((c) => year >= c.startYear && year <= c.endYear) ?? null
  );
}

/** Parse a query-string year. Returns `null` for non-integer, out-of-range,
 *  or otherwise malformed input. */
export function parseGenYearParam(raw: unknown): number | null {
  if (typeof raw !== "string") return null;
  if (!/^\d{1,4}$/.test(raw)) return null;
  const y = Number(raw);
  if (!Number.isInteger(y)) return null;
  if (y < MIN_YEAR || y > MAX_YEAR) return null;
  return y;
}

/** "Born in {year}? You're {headlineForm}." — the OG card / metadata title.
 *  Surfaces both names when the year is in the 2010–2012 overlap. Returns
 *  `null` for out-of-range. */
export function generationHeadlineFor(year: number): string | null {
  const matches = lookupGenerations(year);
  if (matches.length === 0) return null;
  if (matches.length === 1) {
    return `Born in ${year}? You're ${matches[0].headlineForm}.`;
  }
  const names = matches.map((m) => `${m.name} (${shortLabelForSource(m.source)})`);
  return `Born in ${year}? You're ${names.join(" and/or ")} — two frameworks overlap.`;
}

export function labelForSource(s: GenerationSource): string {
  switch (s) {
    case "pew":
      return "Pew Research Center";
    case "mccrindle":
      return "McCrindle Research";
    case "convention":
      return "pre-Pew convention";
  }
}

/** Compact, chip-friendly version of the source label. */
export function shortLabelForSource(s: GenerationSource): string {
  switch (s) {
    case "pew":
      return "Pew";
    case "mccrindle":
      return "McCrindle";
    case "convention":
      return "convention";
  }
}

/** Current age range for a year (today's year minus end/start). Used to
 *  show the result block's "currently aged X–Y" line. */
export function ageRangeFor(
  year: number,
  todayYear: number = new Date().getUTCFullYear()
): { min: number; max: number } | null {
  const matches = lookupGenerations(year);
  if (matches.length === 0) return null;
  // For the entered birth year specifically (not the whole cohort), the
  // "current age" is just todayYear - year (give or take a birthday).
  const age = todayYear - year;
  return { min: Math.max(0, age - 1), max: age };
}
