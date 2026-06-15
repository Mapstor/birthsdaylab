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
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.svg`,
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
