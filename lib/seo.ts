import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./constants";
import {
  formatLongDate,
  formatMMDD,
  getLeapEntry,
  getMostCommon,
  lookupByMMDD,
  ordinal,
  parseMMDD,
} from "./rarity";

const DEFAULT_TITLE = "How Rare Is Your Birthday? US Birthday Rarity Tool";
const DEFAULT_DESC =
  "Find how rare your birthday is from 85 million US births. See the most common birthday (Sept 9), the rarest (Feb 29), and how many people share your date.";

export function buildHomeMetadata(searchParams: {
  d?: string | string[];
}): Metadata {
  const raw = Array.isArray(searchParams.d) ? searchParams.d[0] : searchParams.d;
  const parsed = parseMMDD(raw);

  if (!parsed) {
    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/`,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "How Rare Is Your Birthday? — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESC,
      },
    };
  }

  const mmdd = formatMMDD(parsed.month, parsed.day);
  const entry = lookupByMMDD(mmdd);
  const long = formatLongDate(parsed.month, parsed.day);

  let title: string;
  let description: string;

  if (entry?.isLeap) {
    const leap = getLeapEntry();
    title = `${long} — The Rarest Birthday in the US`;
    description = `February 29 lands only once every four years — about a quarter as common as any other date. Just ~${(leap.share * 100).toFixed(2)}% of Americans have this birthday.`;
  } else if (entry) {
    const most = getMostCommon();
    title = `${long} — Birthday Rank #${entry.rank} of 365 in the US`;
    description = `${long} is the ${ordinal(entry.rank!)} most common birthday in the United States, with about ${entry.avgPerYear.toLocaleString()} Americans born on this date each year (1994–2014 data, ${most.mmdd === entry.mmdd ? "the most common date" : "vs ~" + most.avgPerYear.toLocaleString() + " on the peak"}). February 29 sits apart as the 366th, rarer still.`;
  } else {
    title = DEFAULT_TITLE;
    description = DEFAULT_DESC;
  }

  const ogUrl = `${SITE_URL}/og?d=${mmdd}`;
  const pageUrl = `${SITE_URL}/?d=${mmdd}`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "article",
      url: pageUrl,
      title,
      description,
      siteName: SITE_NAME,
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogUrl],
    },
  };
}
