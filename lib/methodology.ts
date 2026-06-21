/**
 * Data module for /methodology — every entry traces to an existing dossier,
 * vendored dataset, or repo constant. Single source of truth for the page's
 * tables so the source registry, the per-page computation table, and the
 * refresh cadence can't drift from each other.
 */

import { LAST_UPDATED } from "./constants";

/** A primary source we draw on. */
export type SourceDossier = {
  id: string;
  name: string;
  /** Bucket for the source-registry layout. */
  category: "natality" | "mortality" | "population" | "definitional" | "calendar";
  /** Human-readable canonical citation. */
  citation: string;
  /** Canonical URL, if verifiable at build. Null per the standing rule when
   *  the sandbox can't probe the host (USNO, NIST, McCrindle, Slovenian
   *  regulator). */
  url: string | null;
  /** License string. "U.S. government public domain" / "CC BY 4.0" / etc. */
  license: string;
  /** Coverage strings — both temporal and geographic. */
  temporalCoverage: string;
  geographicCoverage: string;
  /** When we vendored or last verified the source. */
  retrieved: string;
  /** What it CAPTURES (specific). */
  captures: string;
  /** What it does NOT capture — honest limits, not filler. */
  doesNotCapture: string;
  /** Pages on BirthdayLab that read from this source. */
  usedOn: string[];
  /** Required on-page attribution text, verbatim. */
  attribution: string;
};

export const SOURCES: SourceDossier[] = [
  {
    id: "fte",
    name: "FiveThirtyEight U.S. births by date",
    category: "natality",
    citation:
      "FiveThirtyEight, U.S. births by date, derived from CDC/NCHS natality records (1994–2003) and U.S. Social Security Administration records (2000–2014). Repository: github.com/fivethirtyeight/data/tree/master/births.",
    url: "https://github.com/fivethirtyeight/data/tree/master/births",
    license: "CC BY 4.0",
    temporalCoverage: "1994–2014 (21 continuous years)",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "Daily counts of U.S. births by calendar date over a 21-year continuous window — 85,386,227 records. The only public dataset that exposes day-of-month resolution for U.S. births.",
    doesNotCapture:
      "State, race, age of mother, gestational age, or any clinical detail — only the date and the count. Cannot be extended past 2014; see §8 of this page for the policy reason.",
    usedOn: [
      "/",
      "/day-of-week-born",
      "/birth-month",
      "/birthday-twins (frequency multiplier)",
    ],
    attribution:
      "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Figures computed by BirthdayLab.",
  },
  {
    id: "nchs-db200",
    name: "NCHS Data Brief No. 200 — births by day of week",
    category: "natality",
    citation:
      "Martin JA, Hamilton BE, Osterman MJK. Recent declines in nonmarital cesarean delivery and related changes in U.S. births by day of week. NCHS Data Brief No. 200, May 2015.",
    url: "https://www.cdc.gov/nchs/products/databriefs/db200.htm",
    license: "U.S. government public domain",
    temporalCoverage: "2014 cross-sectional (with historical comparisons)",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "The established demographic-research framing for why U.S. weekday births dominate weekend births — scheduled inductions and planned cesareans concentrate on weekdays.",
    doesNotCapture:
      "Day-of-month counts; the brief works at the day-of-week level only.",
    usedOn: ["/day-of-week-born", "/"],
    attribution:
      "Martin JA, Hamilton BE, Osterman MJK. NCHS Data Brief No. 200, May 2015.",
  },
  {
    id: "nchs-db535",
    name: "CDC/NCHS Data Brief No. 535 — Births: 2024 final",
    category: "natality",
    citation:
      "NCHS Data Brief No. 535: Births in the United States, 2024. National Center for Health Statistics, July 2025.",
    url: null,
    license: "U.S. government public domain",
    temporalCoverage: "2024 (final)",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "The final 2024 U.S. natality count (3,628,934 births) and general fertility rate (53.8 per 1,000 women aged 15–44).",
    doesNotCapture:
      "Day-of-month resolution; the brief publishes annual totals and rate categories only.",
    usedOn: ["/birth-statistics", "/birth-rate-trends", "/birthday-twins"],
    attribution:
      "U.S. births 2024 final: CDC/NCHS Data Brief No. 535, July 2025.",
  },
  {
    id: "nchs-vsrr-43",
    name: "CDC Vital Statistics Rapid Release No. 43 — 2025 provisional",
    category: "natality",
    citation:
      "Vital Statistics Rapid Release No. 43: Provisional U.S. natality counts. National Center for Health Statistics, April 2026.",
    url: null,
    license: "U.S. government public domain",
    temporalCoverage: "2025 (provisional)",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "2025 provisional U.S. natality count (3,606,400 births) and provisional general fertility rate (53.1).",
    doesNotCapture:
      "Final figures — VSRR releases are provisional and superseded when the corresponding final NCHS report publishes.",
    usedOn: ["/birth-statistics", "/birth-rate-trends"],
    attribution:
      "U.S. births 2025 provisional: CDC Vital Statistics Rapid Release No. 43, April 2026.",
  },
  {
    id: "nchs-trends",
    name: "CDC/NCHS Natality Trends data-visualization series",
    category: "natality",
    citation:
      "CDC Natality Trends, 1909–present (data.cdc.gov dataset e6fc-ccez). U.S. National Center for Health Statistics.",
    url: "https://data.cdc.gov/api/views/e6fc-ccez/rows.csv?accessType=DOWNLOAD",
    license: "U.S. government public domain",
    temporalCoverage: "1909–2018 published series + supplemental annual figures",
    geographicCoverage: "United States",
    retrieved: "2026-06-15",
    captures:
      "Annual U.S. live births, general fertility rate (per 1,000 women aged 15–44), and crude birth rate (per 1,000 population), from 1909 forward.",
    doesNotCapture:
      "Total fertility rate (TFR) — that's a separate NCHS series; we cite published TFR milestones directly from NCHS briefs (e.g. peak 3.77 in 1957; 1.62 in 2023). Pre-1959 birth counts are adjusted for under-registration.",
    usedOn: ["/birth-rate-trends"],
    attribution: "Source: CDC/NCHS, National Vital Statistics System.",
  },
  {
    id: "ssa-life-table",
    name: "SSA Period Life Table, 2023 (2026 Trustees Report)",
    category: "mortality",
    citation:
      "U.S. Social Security Administration Period Life Table, 2023, as published in the 2026 OASDI Trustees Report.",
    url: "https://www.ssa.gov/oact/STATS/table4c6.html",
    license: "U.S. government public domain",
    temporalCoverage: "2023 (cross-sectional mortality)",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "Average remaining years of life and survivors per 100,000 by exact age (0–119) and sex, on a period basis using 2023 mortality.",
    doesNotCapture:
      "Cohort life expectancy (i.e. mortality projected forward across a real cohort's lifetime). Period figures assume 2023 mortality holds going forward — not a personal prediction.",
    usedOn: ["/age-calculator"],
    attribution:
      "Life-expectancy figures: SSA Period Life Table, 2023 (2026 Trustees Report).",
  },
  {
    id: "un-wpp",
    name: "UN World Population Prospects, 2024 Revision",
    category: "population",
    citation:
      "United Nations Department of Economic and Social Affairs, Population Division. World Population Prospects, 2024 Revision.",
    url: "https://population.un.org/wpp/",
    license: "UN WPP Terms of Use (free for non-commercial use; attribution required)",
    temporalCoverage: "1950–2100 (historical + medium-variant projections)",
    geographicCoverage: "Worldwide",
    retrieved: "2026-06-14",
    captures:
      "Global, regional, and country-level births, crude birth rate, total fertility rate, and population. Mid-2024 world population ≈ 8.16 billion (we use the dossier-verified ~8.2 billion headline; growing roughly 75 million per year).",
    doesNotCapture:
      "Day-level or month-level births worldwide — only annual aggregates.",
    usedOn: ["/birth-statistics", "/birth-rate-trends", "/birthday-twins"],
    attribution: "Source: UN World Population Prospects, 2024 Revision.",
  },
  {
    id: "us-census",
    name: "U.S. Census Bureau population estimates",
    category: "population",
    citation:
      "U.S. Census Bureau Population Estimates Program (Vintage 2024 / Vintage 2025).",
    url: null,
    license: "U.S. government public domain",
    temporalCoverage: "Annual mid-year estimates",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "Resident U.S. population. We use ~342 million per recent Vintage estimates as the headline figure for population-derived calculations.",
    doesNotCapture:
      "Births directly — the Bureau cites CDC/NCHS for birth counts. The Bureau's estimates are themselves derived using NCHS births as an input.",
    usedOn: ["/birthday-twins"],
    attribution:
      "U.S. population: recent U.S. Census Bureau estimates.",
  },
  {
    id: "pew-generations",
    name: "Pew Research Center — generation definitions",
    category: "definitional",
    citation:
      "Pew Research Center. Generation definitions used on this site: Silent 1928–1945, Baby Boomers 1946–1964, Gen X 1965–1980, Millennials 1981–1996, Gen Z 1997–2012 (working definition).",
    url: null,
    license: "Pew terms of use (research reuse with attribution)",
    temporalCoverage: "Definitions set 2018/2019, plus Pew's May 2023 statement on stepping back from rigid generational framing",
    geographicCoverage: "United States",
    retrieved: "2026-06-14",
    captures:
      "Canonical Pew birth-year boundaries for the five named U.S. generations Pew tracks, plus Pew's published caution that boundaries are research conventions, not laws.",
    doesNotCapture:
      "Generation Alpha or any successor to Gen Z — Pew has not officially named one. We attribute Alpha + Beta to McCrindle Research separately.",
    usedOn: ["/generation-calculator"],
    attribution:
      "Generation ranges (Silent through Gen Z): Pew Research Center.",
  },
  {
    id: "mccrindle",
    name: "McCrindle Research — Gen Alpha + Gen Beta",
    category: "definitional",
    citation:
      "McCrindle Research (Australian social-research firm). Generation Alpha (2010–2024) and Generation Beta (2025–2039).",
    url: null,
    license: "McCrindle attribution required",
    temporalCoverage: "Forward-looking definitions",
    geographicCoverage: "Global research convention",
    retrieved: "2026-06-14",
    captures:
      "The widely-adopted convention for what comes after Pew's Gen Z — Generation Alpha (2010–2024) and Generation Beta (2025–2039).",
    doesNotCapture:
      "Endorsement by Pew, the U.S. Census Bureau, or any government body. We display McCrindle entries with visibly distinct schema and visual treatment so the attribution can never drift.",
    usedOn: ["/generation-calculator"],
    attribution: "Gen Alpha / Gen Beta: McCrindle Research.",
  },
  {
    id: "usno",
    name: "U.S. Naval Observatory — Gregorian leap-year rule",
    category: "calendar",
    citation:
      "U.S. Naval Observatory: a year is a leap year if divisible by 4, except for century years (divisible by 100), which are leap years only if also divisible by 400.",
    url: null,
    license: "U.S. government public domain",
    temporalCoverage: "Calendrical (timeless)",
    geographicCoverage: "Gregorian calendar (worldwide convention)",
    retrieved: "2026-06-15",
    captures:
      "The authoritative statement of the Gregorian leap-year rule. Cited by name only — URL omitted per the standing verify-or-omit rule (sandbox could not probe USNO at build time).",
    doesNotCapture:
      "Pre-Gregorian leap-year handling. The Julian convention (every 4 years, no century exception) applied before 1582 and is described inline on /leap-year.",
    usedOn: ["/leap-year"],
    attribution: "Gregorian leap-year rule: U.S. Naval Observatory.",
  },
  {
    id: "nist-year",
    name: "NIST — Earth's tropical year length",
    category: "calendar",
    citation:
      "U.S. National Institute of Standards and Technology: the tropical year ≈ 365.2422 days (NIST publishes 365.24219).",
    url: null,
    license: "U.S. government public domain",
    temporalCoverage: "Astronomical (timeless)",
    geographicCoverage: "Earth orbit",
    retrieved: "2026-06-15",
    captures:
      "The accepted length of one tropical year — the reason the Gregorian calendar needs leap days. Cited by name only per the standing verify-or-omit rule.",
    doesNotCapture:
      "The sidereal year, the anomalistic year, or any other astronomical year-length measure — we cite only the tropical year because it's the one calendar drift is measured against.",
    usedOn: ["/leap-year"],
    attribution: "Tropical year (≈365.2422 days): NIST.",
  },
];

/** What each Phase-1 page computes from which source, and which sanity-gate
 *  anchor (if any) verifies the headline figure. */
export type PageComputation = {
  url: string;
  page: string;
  headline: string;
  computation: string;
  /** Sanity-gate anchor label from data/sanity-gate.json that verifies this
   *  page's headline, or null for pure-compute / pure-prose pages. */
  anchor: string | null;
};

export const PAGE_COMPUTATIONS: PageComputation[] = [
  {
    url: "/",
    page: "Birthday Rarity Calculator",
    headline: "Sep 9 = rank 1 of 365 (~12,301 births/year)",
    computation:
      "For each non-leap (MM, DD), sum births across all 21 years it occurred; divide by the occurrence count to get avgPerYear. Sort the 365 dates descending; rank 1 = highest avgPerYear.",
    anchor: "Sep 9 avg/yr",
  },
  {
    url: "/age-calculator",
    page: "Age Calculator",
    headline: "Exact age + remaining-years projection",
    computation:
      "Exact age: calendar arithmetic in UTC. Remaining-years projection: SSA Period Life Table 2023 lookup by exact age and sex (population average on a period basis; explicitly not a personal prediction).",
    anchor: null,
  },
  {
    url: "/birthday-paradox",
    page: "Birthday Paradox",
    headline: "23 people → 50.7% chance any two share a birthday",
    computation:
      "P(no shared) = ∏(k=0..n-1) (365 − k) / 365. Headline result: P(any shared) at n=23 = 1 − 0.4927 = 0.5073. Real-distribution variant runs a Monte-Carlo against the FiveThirtyEight 1994–2014 daily frequency.",
    anchor: null,
  },
  {
    url: "/birth-statistics",
    page: "Birth Statistics",
    headline: "~9,900 U.S. births/day, ~370,000 worldwide/day",
    computation:
      "U.S./day = 3,628,934 final 2024 (NCHS DB 535) ÷ 366 ≈ 9,915. World/day = midpoint of UN WPP 2024 low/high (132M–140M) ÷ 365 ≈ 372k.",
    anchor: null,
  },
  {
    url: "/birth-rate-trends",
    page: "Birth-Rate Trends",
    headline: "2024 = 3,628,934 births (~16% below 2007 peak of 4,316,233)",
    computation:
      "1909–2025 annual U.S. births sourced from CDC/NCHS Natality Trends + NVSR + VSRR 43 (April 2026, provisional 2025). Percent-below-peak = (peak − 2024) / peak × 100.",
    anchor: null,
  },
  {
    url: "/day-of-week-born",
    page: "Day of the Week Born",
    headline: "Tuesday = busiest U.S. weekday (~12,788/day)",
    computation:
      "From the 1994–2014 daily series, group by ISO weekday; total births ÷ occurrences = avgPerOccurrence. Tuesday emerges as the peak.",
    anchor: "Tuesday avg",
  },
  {
    url: "/birth-month",
    page: "Birth Month",
    headline:
      "September ≈ 11,764 births/day (per-day peak); August 8.90% (total-share peak)",
    computation:
      "Group the 1994–2014 daily series by calendar month; total births ÷ days-in-period = avgPerDay. Per-day winner = September; total-share winner = August (31 days × near-top daily rate).",
    anchor: "September avg/day",
  },
  {
    url: "/leap-year",
    page: "Leap Year",
    headline:
      "Next leap year = 2028; Feb 29 observed share = 0.0613%; 1 in 1,461 odds",
    computation:
      "Gregorian rule applied in code (USNO). Observed share = Feb 29 occurrences in the 1994–2014 daily series ÷ total. Theoretical odds = 1 / (3·365 + 366) = 1/1,461 ≈ 0.0684%.",
    anchor: "Feb 29 share %",
  },
  {
    url: "/generation-calculator",
    page: "Generation Calculator",
    headline:
      "Year → generation lookup (Pew through Gen Z; McCrindle for Alpha/Beta)",
    computation:
      "Static lookup table in lib/generations.ts. The 2010–2012 overlap returns both Gen Z (Pew) and Gen Alpha (McCrindle) explicitly — both are correct under their own framework.",
    anchor: null,
  },
  {
    url: "/birthday-countdown",
    page: "Birthday Countdown",
    headline: "Days/hours/min/sec to next birthday",
    computation:
      "Calendar arithmetic in UTC. Next birthday is this year's (month, day) if still ahead, else next year's; countdown ticks to midnight UTC on that date.",
    anchor: null,
  },
  {
    url: "/birthday-twins",
    page: "Birthday Twins",
    headline:
      "~22M people worldwide / ~930k in the U.S. share a typical birthday",
    computation:
      "(world ÷ 365.25) × dateFrequencyMultiplier; same for U.S. The multiplier is avgPerYear/meanPerDay from the rarity dataset — Sep 9 ≈ 1.105×, Dec 25 ≈ 0.591×. Feb 29 special-cases to ~5M leaplings worldwide.",
    anchor: null,
  },
];

/** Refresh schedule per dataset. */
export type RefreshRow = {
  source: string;
  frequency: string;
  lastRefresh: string;
  nextExpected: string;
  trigger: string;
};

export const REFRESH_CADENCE: RefreshRow[] = [
  {
    source: "FiveThirtyEight 1994–2014 daily series",
    frequency: "Frozen — cannot be refreshed (NCHS policy; see §8)",
    lastRefresh: "2026-06-14 (initial vendoring)",
    nextExpected: "—",
    trigger:
      "Would only re-publish if NCHS releases day-of-month natality in a public file again.",
  },
  {
    source: "CDC/NCHS final natality (annual)",
    frequency: "Annual",
    lastRefresh: "2024 final published July 2025 (NCHS DB 535)",
    nextExpected: "2025 final expected mid-2026 (NVSR)",
    trigger:
      "Triggers an update on /birth-statistics and /birth-rate-trends; LAST_UPDATED bumps.",
  },
  {
    source: "CDC Vital Statistics Rapid Release (provisional)",
    frequency: "Quarterly",
    lastRefresh: "VSRR No. 43, April 2026 (provisional 2025)",
    nextExpected: "Next VSRR — superseded by NVSR final at year-end",
    trigger:
      "Updates the 2025 provisional figure on /birth-rate-trends until the NVSR final publishes.",
  },
  {
    source: "UN World Population Prospects",
    frequency: "Biennial",
    lastRefresh: "2024 Revision",
    nextExpected: "2026 Revision (UN publication schedule)",
    trigger:
      "Refreshes the world-population baseline on /birth-statistics and /birthday-twins.",
  },
  {
    source: "SSA Period Life Table",
    frequency: "Annual (with the Trustees Report)",
    lastRefresh: "2023 mortality, published in the 2026 Trustees Report",
    nextExpected: "2024 mortality expected with the 2027 Trustees Report",
    trigger: "Refreshes the life-expectancy module on /age-calculator.",
  },
  {
    source: "U.S. Census Bureau population estimates",
    frequency: "Annual (Vintage release)",
    lastRefresh: "Vintage 2024 / 2025 estimates",
    nextExpected: "Next Vintage cycle",
    trigger: "Refreshes the U.S. population figure on /birthday-twins.",
  },
  {
    source: "Pew Research Center generation framing",
    frequency: "Updated when Pew publishes a clarifying statement",
    lastRefresh: "May 2023 statement (stepping back from rigid framing)",
    nextExpected: "Watching for Pew naming any successor to Gen Z (currently none)",
    trigger:
      "Would update /generation-calculator if Pew names additional generations.",
  },
];

/** Derived datasets BirthdayLab publishes for download. */
export type DownloadRow = {
  filename: string;
  contentUrl: string; // relative
  format: string;
  rows: string;
  license: string;
  description: string;
};

export const DOWNLOADS: DownloadRow[] = [
  {
    filename: "births-by-month.csv",
    contentUrl: "/data/births-by-month.csv",
    format: "text/csv",
    rows: "12",
    license: "CC BY 4.0 (inherits from FiveThirtyEight source)",
    description:
      "U.S. births by calendar month, 1994–2014: month name, days-in-period, total births, average births per day, share of all births. Derived from the FiveThirtyEight daily series by scripts/build-rarity-data.ts.",
  },
  {
    filename: "us-births-by-year.csv",
    contentUrl: "/data/us-births-by-year.csv",
    format: "text/csv",
    rows: "~117",
    license: "U.S. government public domain",
    description:
      "U.S. annual births, general fertility rate, and crude birth rate, 1909–2025. Compiled from CDC/NCHS Natality Trends + NVSR + VSRR 43. Vendored under data/raw and rebuilt by scripts/build-birth-rate-trends.ts.",
  },
];

/** Page changelog rows — one per shipping commit's user-visible event. */
export type ChangelogEntry = {
  date: string;
  text: string;
};

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-06-14",
    text: "Site initial publication: /, /age-calculator, /birthday-paradox, /birth-statistics, /methodology.",
  },
  {
    date: "2026-06-15",
    text: "Added /birth-rate-trends (1909–2025 series + downloadable CSV).",
  },
  {
    date: "2026-06-16",
    text: "Added /day-of-week-born and /birth-month (cluster spokes); shared WeekdayBarsSVG and the per-day↔total toggle.",
  },
  {
    date: "2026-06-17",
    text: "Added /leap-year (Template 1 tool with live Feb 29 countdown) and /generation-calculator (attributed Pew + McCrindle ranges, 2010–2012 overlap shown).",
  },
  {
    date: "2026-06-18",
    text: "Added /birthday-countdown (live birthday timer) and /birthday-twins (the Phase-1 synthesis hub); Phase 1 complete.",
  },
  {
    date: "2026-06-19",
    text: "Added /privacy and /about (trust pages); registered business name (Moving Data Systems, d.o.o.) on the footer and in Organization schema.",
  },
  {
    date: "2026-06-20",
    text: "Pinned SITE_URL to production; preview deploys serve robots Disallow:/.",
  },
  {
    date: "2026-06-21",
    text: "Upgraded the homepage rarity reveal (hero count-up, choreographed line→marker, interpretive verdict, scale-first capsule with restricted-use-files moat); profile mesh wired to real Phase-1 siblings.",
  },
  {
    date: LAST_UPDATED,
    text: "Methodology page rewritten with full per-source dossiers, per-page computation table, and live sanity-gate output.",
  },
];

/** References — academic / authoritative citations referenced across the site. */
export type ReferenceEntry = {
  text: string;
  url: string | null;
};

export const REFERENCES: ReferenceEntry[] = [
  {
    text: "Martin JA, Hamilton BE, Osterman MJK. Recent declines in nonmarital cesarean delivery and related changes in U.S. births by day of week. NCHS Data Brief No. 200, May 2015.",
    url: "https://www.cdc.gov/nchs/products/databriefs/db200.htm",
  },
  {
    text: "National Center for Health Statistics. Births: 2024 Final Data. NCHS Data Brief No. 535, July 2025.",
    url: null,
  },
  {
    text: "National Center for Health Statistics. Vital Statistics Rapid Release No. 43, April 2026 (provisional 2025 U.S. natality).",
    url: null,
  },
  {
    text: "U.S. Social Security Administration. Period Life Table, 2023, in the 2026 OASDI Trustees Report.",
    url: "https://www.ssa.gov/oact/STATS/table4c6.html",
  },
  {
    text: "United Nations Department of Economic and Social Affairs, Population Division. World Population Prospects, 2024 Revision.",
    url: "https://population.un.org/wpp/",
  },
  {
    text: "Pew Research Center, May 2023 statement on stepping back from rigid generational framing (cited by name; no inline URL verified at build).",
    url: null,
  },
  {
    text: "U.S. Naval Observatory — statement of the Gregorian leap-year rule (cited by name).",
    url: null,
  },
  {
    text: "U.S. National Institute of Standards and Technology — Earth's tropical year length (cited by name).",
    url: null,
  },
];
