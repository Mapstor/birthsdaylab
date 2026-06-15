/**
 * Sitewide constants. Single source of truth for URLs, attribution strings,
 * source identifiers and the byline. The author byline is currently the
 * Organization (the rules forbid invented persons); swap `AUTHOR` to a Person
 * once a real operator name is decided — schema.ts reads from here.
 */

export const SITE_URL = "https://birthdaylab.com";
export const SITE_NAME = "BirthdayLab";
export const SITE_TAGLINE =
  "Data and tools for everything encoded in a date of birth.";

// Page-specific last-updated. Bump on material editorial changes.
export const LAST_UPDATED = "2026-06-15";
export const PUBLISHED = "2026-06-14";

// CC BY 4.0 attribution for the FiveThirtyEight data. Printed verbatim on
// every page that uses these figures and inside Dataset JSON-LD.
export const FTE_ATTRIBUTION =
  "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Figures computed by BirthdayLab.";

export const CC_BY_4_URL = "https://creativecommons.org/licenses/by/4.0/";

export const FTE_REPO_URL =
  "https://github.com/fivethirtyeight/data/tree/master/births";

// NCHS Data Brief No. 200 (May 2015) — the established citation for the
// scheduled-delivery mechanism behind the weekday peak and weekend/holiday
// dips. Approved in the build sign-off.
export const NCHS_DB200 = {
  label: "NCHS Data Brief No. 200, May 2015",
  url: "https://www.cdc.gov/nchs/products/databriefs/db200.htm",
  citation:
    "Martin JA, Hamilton BE, Osterman MJK. Recent declines in nonmarital cesarean delivery and related changes in U.S. births by day of week. NCHS Data Brief No. 200, May 2015.",
} as const;

// Article author. Organization for now (no fabricated person). If/when a real
// operator name is decided, replace AUTHOR with a Person object — schema.ts
// and the visible byline both read from here.
export const AUTHOR = {
  type: "Organization" as const,
  name: SITE_NAME,
  url: SITE_URL,
} as const;
