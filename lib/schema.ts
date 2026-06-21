/**
 * JSON-LD builders. One `@graph` per page; all properties match visible
 * content per the schema spec. Never emit ratings/reviews/credentials we
 * didn't legitimately collect.
 */

import {
  AUTHOR,
  CC_BY_4_URL,
  FTE_ATTRIBUTION,
  FTE_REPO_URL,
  LAST_UPDATED,
  OPERATOR_JURISDICTION,
  OPERATOR_LEGAL_NAME,
  PUBLISHED,
  SITE_NAME,
  SITE_URL,
} from "./constants";

type JsonLd = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#org`;
const SITE_ID = `${SITE_URL}/#website`;

export function siteGraph(): JsonLd[] {
  return [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      legalName: OPERATOR_LEGAL_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.svg`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "SI",
        addressRegion: OPERATOR_JURISDICTION,
      },
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { "@id": ORG_ID },
    },
  ];
}

export function webPageNode({
  type,
  url,
  title,
  description,
}: {
  type: "WebPage" | "AboutPage";
  url: string;
  title: string;
  description: string;
}): JsonLd {
  return {
    "@type": type,
    "@id": `${url}#page`,
    url,
    name: title,
    description,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    isPartOf: { "@id": SITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbList(
  items: { name: string; url: string }[]
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function webApplicationRarity(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/#tool`,
    name: "Birthday Rarity Calculator",
    url: `${SITE_URL}/`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Find how rare your birthday is, how many people share it, and its rank out of 366 dates, using U.S. birth records from 1994–2014.",
    publisher: { "@id": ORG_ID },
  };
}

export function datasetCdcTrends(): JsonLd {
  return {
    "@type": "Dataset",
    "@id": `${SITE_URL}/birth-rate-trends#dataset-cdc-trends`,
    name: "U.S. annual births, general fertility rate, and crude birth rate, 1909–2025",
    description:
      "Annual U.S. births 1909–2025 from the CDC/NCHS Natality Trends data-visualization series, supplemented with general fertility rate and crude birth rate where primary-verified. 2025 figure is provisional (CDC Vital Statistics Rapid Release No. 43, April 2026). 1909–1958 are adjusted for under-registration; 1959+ are registered live births.",
    license: "https://www.cdc.gov/nchs/data_access/restrictions.htm",
    creator: {
      "@type": "Organization",
      name: "U.S. National Center for Health Statistics (CDC)",
      url: "https://www.cdc.gov/nchs/",
    },
    temporalCoverage: "1909/2025",
    spatialCoverage: { "@type": "Place", name: "United States" },
    isAccessibleForFree: true,
    keywords: [
      "U.S. births",
      "natality",
      "general fertility rate",
      "crude birth rate",
      "CDC",
      "NCHS",
    ],
    distribution: {
      "@type": "DataDownload",
      contentUrl: `${SITE_URL}/data/us-births-by-year.csv`,
      encodingFormat: "text/csv",
      name: "us-births-by-year.csv",
    },
  };
}

export function articleTrends({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "U.S. births and rates: CDC/NCHS, National Vital Statistics System (Natality Trends data-visualization series and Vital Statistics Rapid Release No. 43, April 2026).",
  };
}

export function datasetCdcNatality(): JsonLd {
  return {
    "@type": "Dataset",
    "@id": `${SITE_URL}/birth-statistics#dataset-cdc`,
    name: "U.S. births, 2024 final and 2025 provisional",
    description:
      "Number of U.S. births by year, published by the National Center for Health Statistics (NCHS) of the U.S. Centers for Disease Control and Prevention (CDC). 2024 final from NCHS Data Brief No. 535 (July 2025); 2025 provisional from Vital Statistics Rapid Release No. 43 (April 2026).",
    license: "https://www.cdc.gov/nchs/data_access/restrictions.htm",
    creator: {
      "@type": "Organization",
      name: "U.S. National Center for Health Statistics (CDC)",
      url: "https://www.cdc.gov/nchs/",
    },
    temporalCoverage: "2024/2025",
    spatialCoverage: { "@type": "Place", name: "United States" },
    isAccessibleForFree: true,
    keywords: [
      "U.S. births",
      "natality",
      "CDC",
      "NCHS",
      "National Vital Statistics System",
    ],
  };
}

export function datasetUnWpp(): JsonLd {
  return {
    "@type": "Dataset",
    "@id": `${SITE_URL}/birth-statistics#dataset-un-wpp`,
    name: "Global births and crude birth rate (UN WPP, 2024 Revision)",
    description:
      "Global and regional births, crude birth rate, and total fertility rate from the United Nations World Population Prospects, 2024 Revision.",
    license: "https://population.un.org/wpp/terms-of-use",
    creator: {
      "@type": "Organization",
      name: "United Nations Department of Economic and Social Affairs, Population Division",
      url: "https://population.un.org/wpp/",
    },
    temporalCoverage: "2024/2024",
    spatialCoverage: { "@type": "Place", name: "Worldwide" },
    isAccessibleForFree: true,
    keywords: [
      "global births",
      "United Nations",
      "World Population Prospects",
      "crude birth rate",
      "total fertility rate",
    ],
  };
}

export function articleBirthStats({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "U.S. births: CDC/NCHS, National Vital Statistics System (NCHS Data Brief No. 535, July 2025; Vital Statistics Rapid Release No. 43, April 2026). Global births: UN World Population Prospects, 2024 Revision.",
  };
}

export function webApplicationParadox(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/birthday-paradox#tool`,
    name: "Birthday Paradox Calculator",
    url: `${SITE_URL}/birthday-paradox`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Interactive birthday-paradox simulator. Computes the probability that at least two of n people share a birthday, with a runnable room-simulation, the 23-vs-253 misconception explained, the real-US-distribution result, and the cryptographic birthday attack.",
    publisher: { "@id": ORG_ID },
  };
}

export function articleParadox({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Probabilities computed in code (P(no shared) = ∏ (365−k)/365). Real-distribution figure from a seeded Monte Carlo over the BirthdayLab rarity dataset (FiveThirtyEight, CC BY 4.0).",
  };
}

export function webApplicationTwins(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/birthday-twins#tool`,
    name: "Birthday Twins Estimator",
    url: `${SITE_URL}/birthday-twins`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Estimate how many people share your birthday — about 22 million worldwide and ~930,000 in the U.S. on a typical date, scaled by the date's actual frequency. Sep 9 has more, Dec 25 has fewer, and Feb 29 leaplings number only ~5 million worldwide.",
    publisher: { "@id": ORG_ID },
  };
}

export function articleTwins({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Populations: United Nations World Population Prospects 2024 Revision (~8.2B world) and U.S. Census Bureau recent estimates (~342M U.S.). Per-day births: CDC/NCHS final 2024 natality (~9,900/day U.S.) and UN WPP (~370,000/day world). Date-level frequency multiplier: FiveThirtyEight U.S. birth records 1994–2014, reused from the rarity tool. Probability framing reuses the figures on /birthday-paradox.",
  };
}

export function webApplicationBirthdayCountdown(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/birthday-countdown#tool`,
    name: "Birthday Countdown",
    url: `${SITE_URL}/birthday-countdown`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Count down to your next birthday — days, hours, minutes, and seconds until midnight on the date. Shows the next birthday's full date, the day of the week it falls on, the age you'll turn, and an optional leap-day mode for Feb 29 birthdays.",
    publisher: { "@id": ORG_ID },
  };
}

export function articleBirthdayCountdown({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation: "Pure calendar computation; no dataset.",
  };
}

export function webApplicationGeneration(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/generation-calculator#tool`,
    name: "Generation Calculator",
    url: `${SITE_URL}/generation-calculator`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Enter your birth year to find your generation — Silent, Boomers, Gen X, Millennials, Gen Z (Pew Research Center) or Gen Alpha / Gen Beta (McCrindle Research). With the real birth-year ranges, the 2010–2012 Gen Z / Gen Alpha overlap, and the Xennial / Zillennial cusps clearly labeled informal.",
    publisher: { "@id": ORG_ID },
  };
}

export function articleGeneration({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Generation ranges (Silent through Gen Z): Pew Research Center. Generation Alpha and Generation Beta ranges: McCrindle Research. Greatest / G.I. Generation: pre-Pew convention.",
  };
}

export function webApplicationLeapYear(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/leap-year#tool`,
    name: "Leap Year Calculator",
    url: `${SITE_URL}/leap-year`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Find the next leap year (2028), check whether any year is a leap year under the Gregorian rule, and see leap-day birthday stats. Live countdown to the next February 29.",
    publisher: { "@id": ORG_ID },
  };
}

export function articleLeapYear({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Gregorian leap-year rule per the U.S. Naval Observatory; Earth's tropical year (≈365.2422 days) per the National Institute of Standards and Technology.",
  };
}

export function webApplicationDow(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/day-of-week-born#tool`,
    name: "Day of the Week Calculator",
    url: `${SITE_URL}/day-of-week-born`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Find the exact day of the week you were born from your date of birth, plus how that weekday ranks among U.S. births — Tuesday is the peak; weekends are about 34% lower.",
    publisher: { "@id": ORG_ID },
  };
}

export function articleDow({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Figures computed by BirthdayLab.",
  };
}

export function webApplicationAge(): JsonLd {
  return {
    "@type": "WebApplication",
    "@id": `${SITE_URL}/age-calculator#tool`,
    name: "Age Calculator",
    url: `${SITE_URL}/age-calculator`,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Calculate your exact age in years, months, and days from your date of birth — plus days, hours, and minutes alive, the weekday you were born, your generation, and life expectancy at your age.",
    publisher: { "@id": ORG_ID },
  };
}

export function datasetSsa(): JsonLd {
  return {
    "@type": "Dataset",
    "@id": `${SITE_URL}/age-calculator#dataset-ssa`,
    name: "U.S. Social Security Period Life Table, 2023",
    description:
      "Average remaining years of life and number of survivors (out of 100,000 born alive) by exact age and sex, on a period basis using 2023 mortality. Published by the U.S. Social Security Administration in the 2026 Trustees Report.",
    license: "https://www.ssa.gov/policy/about/disclaimer.html",
    creator: {
      "@type": "Organization",
      name: "U.S. Social Security Administration",
      url: "https://www.ssa.gov/",
    },
    temporalCoverage: "2023/2023",
    spatialCoverage: { "@type": "Place", name: "United States" },
    isAccessibleForFree: true,
    keywords: [
      "life expectancy",
      "United States",
      "Social Security Administration",
      "period life table",
      "mortality",
    ],
  };
}

export function articleAge({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Life-expectancy figures: SSA Period Life Table, 2023 (2026 Trustees Report).",
  };
}

export function datasetFte(): JsonLd {
  return {
    "@type": "Dataset",
    "@id": `${SITE_URL}/#dataset-fte`,
    name: "U.S. birth frequency by calendar date (1994–2014)",
    description:
      "Number of U.S. births by day of the year, used to rank birthday rarity. Derived from CDC/NCHS natality records (1994–2003) and U.S. Social Security Administration records (2004–2014), prepared by FiveThirtyEight.",
    license: CC_BY_4_URL,
    creator: {
      "@type": "Organization",
      name: "FiveThirtyEight (CDC/NCHS, SSA source data)",
      url: FTE_REPO_URL,
    },
    temporalCoverage: "1994/2014",
    spatialCoverage: { "@type": "Place", name: "United States" },
    isAccessibleForFree: true,
    keywords: [
      "births",
      "United States",
      "birthday frequency",
      "natality",
      "CDC",
      "SSA",
    ],
  };
}

export function datasetBirthsByMonth(): JsonLd {
  return {
    "@type": "Dataset",
    "@id": `${SITE_URL}/birth-month#dataset-births-by-month`,
    name: "U.S. births by calendar month, 1994–2014 (monthly aggregate)",
    description:
      "Average U.S. births per day and total share of all births, by calendar month, aggregated by BirthdayLab from the underlying daily-resolution FiveThirtyEight series (CDC/NCHS 1994–2003 and SSA 2004–2014). A derived monthly dataset — the upstream file is daily.",
    license: CC_BY_4_URL,
    creator: {
      "@type": "Organization",
      name: "BirthdayLab (aggregated from FiveThirtyEight; CDC/NCHS and SSA source data)",
      url: SITE_URL,
    },
    temporalCoverage: "1994/2014",
    spatialCoverage: { "@type": "Place", name: "United States" },
    isAccessibleForFree: true,
    keywords: [
      "U.S. births",
      "birth month",
      "natality",
      "calendar month",
      "CDC",
      "SSA",
      "FiveThirtyEight",
    ],
    distribution: {
      "@type": "DataDownload",
      contentUrl: `${SITE_URL}/data/births-by-month.csv`,
      encodingFormat: "text/csv",
      name: "births-by-month.csv",
    },
  };
}

export function articleBirthMonth({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation:
      "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Monthly aggregation computed by BirthdayLab.",
  };
}

export function articleRarity({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}): JsonLd {
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description,
    mainEntityOfPage: url,
    datePublished: PUBLISHED,
    dateModified: LAST_UPDATED,
    author:
      AUTHOR.type === "Organization"
        ? { "@type": "Organization", name: AUTHOR.name, url: AUTHOR.url }
        : (AUTHOR as unknown as JsonLd),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
    citation: FTE_ATTRIBUTION,
  };
}

/** DataCatalog wrapping every Dataset @id BirthdayLab emits. The methodology
 *  page is the human-readable counterpart of this catalog. */
export function datasetCatalog(): JsonLd {
  return {
    "@type": "DataCatalog",
    "@id": `${SITE_URL}/methodology#catalog`,
    name: "BirthdayLab data sources",
    description:
      "Primary sources behind every figure on BirthdayLab — natality, mortality, population, definitional, and calendar/astronomical datasets, each cited with license, coverage, retrieval date, and the pages that consume it.",
    url: `${SITE_URL}/methodology`,
    publisher: { "@id": ORG_ID },
    dataset: [
      { "@id": `${SITE_URL}/#dataset-fte` },
      { "@id": `${SITE_URL}/birth-month#dataset-births-by-month` },
      { "@id": `${SITE_URL}/birth-rate-trends#dataset-cdc-trends` },
      { "@id": `${SITE_URL}/birth-statistics#dataset-cdc` },
      { "@id": `${SITE_URL}/birth-statistics#dataset-un-wpp` },
      { "@id": `${SITE_URL}/age-calculator#dataset-ssa` },
    ],
  };
}

export function faqPage(qa: { q: string; a: string }[]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: qa.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };
}

export function jsonLdGraph(nodes: JsonLd[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes });
}
