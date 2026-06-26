/**
 * Sitewide constants. Single source of truth for URLs, attribution strings,
 * source identifiers and the byline. The author byline is currently the
 * Organization (the rules forbid invented persons); swap `AUTHOR` to a Person
 * once a real operator name is decided — schema.ts reads from here.
 */

export const SITE_URL = "https://birthdaylab.net";
export const SITE_NAME = "BirthdayLab";
export const SITE_TAGLINE =
  "Data and tools for everything encoded in a date of birth.";

// Page-specific last-updated. Bump on material editorial changes.
export const LAST_UPDATED = "2026-06-15";
export const PUBLISHED = "2026-06-14";

// Privacy policy review date. Tracked separately from LAST_UPDATED so a
// policy edit does not bump dateModified on every page/dataset sitewide.
export const PRIVACY_LAST_UPDATED = "2026-06-26";

// Google Analytics 4 measurement ID. Loaded sitewide in production builds
// only (see app/layout.tsx), with Consent Mode v2: analytics_storage is
// denied by default for EU/EEA + UK visitors until consent is granted, and
// granted elsewhere. Advertising consent stays denied everywhere until ads
// launch. Documented for visitors on /privacy.
export const GA_MEASUREMENT_ID = "G-7FTR2VPKHH";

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

// Operator + trust-page constants. The d.o.o. registered business name is a
// Raptive requirement (also a trust signal); shown sitewide in the footer
// plus on /about and /privacy. The Slovenian Information Commissioner is the
// supervisory authority for GDPR complaints since the operator is in
// Slovenia. URLs left null per the standing "verify-or-omit" rule — the
// sandbox cannot reach public-internet hosts to confirm the regulator's URL.
export const OPERATOR_LEGAL_NAME = "Moving Data Systems, d.o.o.";
export const OPERATOR_JURISDICTION = "Slovenia, EU";
export const OPERATOR_CONTACT_EMAIL = "hello@birthdaylab.net";
export const SUPERVISORY_AUTHORITY = {
  /** English form used in body prose. */
  nameEn: "Slovenian Information Commissioner",
  /** Slovenian form so a Slovenian visitor can find the right office. */
  nameSl: "Informacijski pooblaščenec",
  /** Null per the standing rule — name without link beats a broken link. */
  url: null as string | null,
} as const;

// Birthday-twins population constants. Verified in
// dossiers/birthday-twins.md §3. Framed as approximate — every number on
// /birthday-twins is a population-derived estimate.
//
// World: UN World Population Prospects 2024 Revision — mid-2024 estimate
// is ~8.16B, rising ~75M/year (mid-2026 ~8.27B per UN medium projection).
// We use 8.2B as the dossier-verified headline figure.
//
// US: U.S. Census Bureau recent estimates (Vintage 2024 ~340.1M; the
// dossier's 342M tracks the 2025 estimate). Cited "per recent U.S. Census
// Bureau estimates" without pinning a Vintage year the sandbox can't
// verify.
//
// Leaplings: ~5M worldwide is the commonly cited estimate (AP / dossier
// §3 of /birthday-twins and /leap-year). Used directly for Feb 29 rather
// than derived from the rarity multiplier (the calendar-occurrence rate
// dominates, not the natural distribution).
export const UN_WORLD_POPULATION_2024 = 8_200_000_000;

/** U.S. Census Bureau, Vintage 2024 (POPESTIMATE2024, July 1 2024).
 *  Used page-wide on /birthday-twins so the headline figure and the
 *  per-state breakdown are one consistent vintage — Census says
 *  vintages must NOT be mixed. Exact value reconciles to the V2024
 *  state-by-state file vendored at data/us-state-population-v2024.csv
 *  (gated by scripts/build-twins-states.ts at 15 anchors). */
export const US_POPULATION_V2024 = 340_110_988;

/** UN-direct headline anchors from the UN World Population Prospects
 *  2024 Revision. Stored at UN's stated precision (~1.4 billion each
 *  for India and China; UN does not publish a per-country precise
 *  table for general use — precise per-country tables in most public
 *  databases come from World Bank, NOT UN). The page never prints
 *  precision beyond what UN states directly. */
export const INDIA_POPULATION_2024 = 1_400_000_000;
export const CHINA_POPULATION_2024 = 1_400_000_000;

export const LEAPLINGS_WORLDWIDE = 5_000_000;
export const UN_WPP_URL: string | null = null;
export const US_CENSUS_URL: string | null = null;

// Leap-year constants. All figures verified in dossiers/leap-year.md.
// - Earth's tropical year per NIST: 365.2422 (NIST gives 365.24219; we use the
//   widely-cited 4-decimal form on-page).
// - Next leap day target: Feb 29, 2028 (UTC midnight).
// - USNO + NIST cited by NAME ONLY — URL verification failed from the sandbox
//   and the standing rule is "name without link beats a broken link". If a
//   canonical URL is ever confirmed, set the constant to that string and the
//   page will hyperlink the citation automatically.
export const TROPICAL_YEAR_DAYS = 365.2422;
export const GREGORIAN_AVG_YEAR_DAYS = 365.2425; // 97 leap years per 400
export const NEXT_LEAP_TARGET_ISO = "2028-02-29";
export const NEXT_LEAP_TARGET_MS = Date.UTC(2028, 1, 29);
export const USNO_LEAP_URL: string | null = null;
export const NIST_TROPICAL_YEAR_URL: string | null = null;
