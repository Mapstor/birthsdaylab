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
import {
  exactAge,
  formatHumanDate,
  parseISODate,
  todayUTC,
} from "./age";
import { dayOfWeekFor } from "./rarity";
import { formatProb, pAtLeastTwoShare, parseN } from "./paradox";
import { isLeapYear, nextLeapYear, parseYearParam } from "./leap";
import {
  generationHeadlineFor,
  lookupGenerations,
  parseGenYearParam,
  shortLabelForSource,
} from "./generations";
import {
  ageOnNextBirthday,
  breakdownToTarget,
  formatLongDateFromMs,
  formatShortDate,
  nextBirthdayTargetMs,
  ordinalSuffix,
  parseBirthdayParams,
} from "./countdown";
import { MIN_YEAR as GEN_MIN_YEAR } from "./generations";
import {
  computeTwinsForDate,
  formatApprox,
  parseTwinsParam,
} from "./twins";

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

const AGE_DEFAULT_TITLE = "How Old Am I? Exact Age Calculator";
const AGE_DEFAULT_DESC =
  "Calculate your exact age in years, months, days, hours from your date of birth — plus days alive, the weekday you were born, and life expectancy at your age.";

export function buildAgeMetadata(searchParams: {
  dob?: string | string[];
  asOf?: string | string[];
}): Metadata {
  const dobRaw = Array.isArray(searchParams.dob)
    ? searchParams.dob[0]
    : searchParams.dob;
  const asOfRaw = Array.isArray(searchParams.asOf)
    ? searchParams.asOf[0]
    : searchParams.asOf;
  const dob = parseISODate(dobRaw);
  const asOf = parseISODate(asOfRaw) ?? todayUTC();

  if (!dob) {
    return {
      title: AGE_DEFAULT_TITLE,
      description: AGE_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/age-calculator` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/age-calculator`,
        title: AGE_DEFAULT_TITLE,
        description: AGE_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/age-calculator/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "How Old Am I? — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: AGE_DEFAULT_TITLE,
        description: AGE_DEFAULT_DESC,
      },
    };
  }

  // Future DOB — fall back to default messaging
  if (
    dob.year * 10000 + dob.month * 100 + dob.day >
    asOf.year * 10000 + asOf.month * 100 + asOf.day
  ) {
    return {
      title: AGE_DEFAULT_TITLE,
      description: AGE_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/age-calculator` },
    };
  }

  const age = exactAge(dob, asOf);
  const ageStr =
    `${age.years} years, ${age.months} months, ${age.days} days`;
  const title = `${ageStr} old — Age from ${formatHumanDate(dob)}`;
  const description = `Born ${formatHumanDate(dob)}, you are ${ageStr} old as of ${formatHumanDate(asOf)}. See life expectancy at your age, your generation, and the weekday you were born.`;

  const dobIso = `${dob.year}-${String(dob.month).padStart(2, "0")}-${String(dob.day).padStart(2, "0")}`;
  const pageUrl = `${SITE_URL}/age-calculator?dob=${dobIso}`;
  const ogUrl = `${SITE_URL}/age-calculator/og?dob=${dobIso}`;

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

const PARADOX_DEFAULT_TITLE = "Birthday Paradox Calculator & Explainer";
const PARADOX_DEFAULT_DESC =
  "In a room of 23 people there's a 50.7% chance two share a birthday. See the math, an interactive simulator, the 23-vs-253 misconception, and the cryptographic birthday attack.";

export function buildParadoxMetadata(searchParams: {
  n?: string | string[];
}): Metadata {
  const raw = Array.isArray(searchParams.n) ? searchParams.n[0] : searchParams.n;
  const n = parseN(raw);

  if (n === null) {
    return {
      title: PARADOX_DEFAULT_TITLE,
      description: PARADOX_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/birthday-paradox` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/birthday-paradox`,
        title: PARADOX_DEFAULT_TITLE,
        description: PARADOX_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/birthday-paradox/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "The Birthday Paradox — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: PARADOX_DEFAULT_TITLE,
        description: PARADOX_DEFAULT_DESC,
      },
    };
  }

  const p = pAtLeastTwoShare(n);
  const pStr = formatProb(p);
  const title = `In a room of ${n} — ${pStr} chance two share a birthday`;
  const description = `With ${n} people, the probability that at least two share a birthday is ${pStr} (365 equally likely days). See the simulator, the math, and how the figure changes with real US birth-date frequencies.`;

  const pageUrl = `${SITE_URL}/birthday-paradox?n=${n}`;
  const ogUrl = `${SITE_URL}/birthday-paradox/og?n=${n}`;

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

const TWINS_DEFAULT_TITLE = "How Many People Share My Birthday?";
const TWINS_DEFAULT_DESC =
  "About 22 million people worldwide and ~930,000 in the U.S. share your birthday — but it depends on your date. Find your birthday-twin count and the odds of meeting one.";

export function buildTwinsMetadata(searchParams: {
  d?: string | string[];
}): Metadata {
  const rawD = Array.isArray(searchParams.d) ? searchParams.d[0] : searchParams.d;
  const parsed = parseTwinsParam(rawD ?? null);

  if (!parsed) {
    return {
      title: TWINS_DEFAULT_TITLE,
      description: TWINS_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/birthday-twins` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/birthday-twins`,
        title: TWINS_DEFAULT_TITLE,
        description: TWINS_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/birthday-twins/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "How Many People Share My Birthday? — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: TWINS_DEFAULT_TITLE,
        description: TWINS_DEFAULT_DESC,
      },
    };
  }

  const result = computeTwinsForDate(parsed.month, parsed.day);
  const short = formatShortDate(parsed.month, parsed.day);

  let title: string;
  let description: string;
  if (!result) {
    title = TWINS_DEFAULT_TITLE;
    description = TWINS_DEFAULT_DESC;
  } else if (result.isLeap) {
    title = `About ${formatApprox(result.worldwide)} leaplings share your Feb 29 birthday worldwide`;
    description = `Feb 29 occurs once every four years, so only about ${formatApprox(result.worldwide)} people worldwide (roughly ${formatApprox(result.us)} in the U.S.) share this birthday. See the leap-year math behind the 1-in-1,461 odds.`;
  } else {
    title = `About ${formatApprox(result.worldwide)} people share your birthday on ${short}`;
    description = `${formatApprox(result.worldwide)} worldwide, ${formatApprox(result.us)} in the U.S. (${pctVsAverage(result.multiplier)} an average date). Estimated by scaling current populations by the date's actual U.S. birth frequency.`;
  }

  const qs = `?d=${String(parsed.month).padStart(2, "0")}-${String(parsed.day).padStart(2, "0")}`;
  const pageUrl = `${SITE_URL}/birthday-twins${qs}`;
  const ogUrl = `${SITE_URL}/birthday-twins/og${qs}`;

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

function pctVsAverage(mult: number): string {
  const pct = Math.round((mult - 1) * 100);
  if (Math.abs(pct) < 2) return "about average for";
  if (pct > 0) return `${pct}% above`;
  return `${Math.abs(pct)}% below`;
}

const BC_DEFAULT_TITLE = "Birthday Countdown — Days Until My Birthday";
const BC_DEFAULT_DESC =
  "Count down to your next birthday — days, hours, minutes, and seconds. See the exact date, the day of the week it falls on, and the age you'll turn.";

export function buildBirthdayCountdownMetadata(searchParams: {
  d?: string | string[];
  y?: string | string[];
}): Metadata {
  const rawD = Array.isArray(searchParams.d) ? searchParams.d[0] : searchParams.d;
  const rawY = Array.isArray(searchParams.y) ? searchParams.y[0] : searchParams.y;
  const parsed = parseBirthdayParams({ d: rawD ?? null, y: rawY ?? null });

  if (!parsed) {
    return {
      title: BC_DEFAULT_TITLE,
      description: BC_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/birthday-countdown` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/birthday-countdown`,
        title: BC_DEFAULT_TITLE,
        description: BC_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/birthday-countdown/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "Birthday Countdown — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: BC_DEFAULT_TITLE,
        description: BC_DEFAULT_DESC,
      },
    };
  }

  const nowMs = Date.now();
  const targetMs = nextBirthdayTargetMs(parsed.month, parsed.day, nowMs);
  const b = breakdownToTarget(nowMs, targetMs);
  const longDate = formatLongDateFromMs(targetMs);
  const short = formatShortDate(parsed.month, parsed.day);

  let title: string;
  let description: string;
  if (parsed.year) {
    const age = ageOnNextBirthday(parsed.year, targetMs);
    const ord = `${age}${ordinalSuffix(age)}`;
    title = `${b.days.toLocaleString()} days until your ${ord} birthday on ${short}`;
    description = `${b.days.toLocaleString()} days until ${longDate} (your ${ord} birthday) — plus the exact day of the week and a live hour/minute/second countdown.`;
  } else {
    title = `${b.days.toLocaleString()} days until your birthday on ${short}`;
    description = `${b.days.toLocaleString()} days until ${longDate} — plus the exact day of the week and a live hour/minute/second countdown.`;
  }

  const qs = parsed.year
    ? `?d=${String(parsed.month).padStart(2, "0")}-${String(parsed.day).padStart(2, "0")}&y=${parsed.year}`
    : `?d=${String(parsed.month).padStart(2, "0")}-${String(parsed.day).padStart(2, "0")}`;
  const pageUrl = `${SITE_URL}/birthday-countdown${qs}`;
  const ogUrl = `${SITE_URL}/birthday-countdown/og${qs}`;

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

const GEN_DEFAULT_TITLE = "What Generation Am I? (Generation Calculator)";
const GEN_DEFAULT_DESC =
  "Enter your birth year to find your generation. Boomer, Gen X, Millennial, Gen Z (Pew Research Center) or Gen Alpha / Gen Beta (McCrindle Research) — with the real birth-year ranges and where they overlap.";

export function buildGenerationMetadata(searchParams: {
  year?: string | string[];
}): Metadata {
  const raw = Array.isArray(searchParams.year)
    ? searchParams.year[0]
    : searchParams.year;
  const y = parseGenYearParam(raw);

  if (y === null) {
    return {
      title: GEN_DEFAULT_TITLE,
      description: GEN_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/generation-calculator` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/generation-calculator`,
        title: GEN_DEFAULT_TITLE,
        description: GEN_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/generation-calculator/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "What Generation Am I? — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: GEN_DEFAULT_TITLE,
        description: GEN_DEFAULT_DESC,
      },
    };
  }

  const matches = lookupGenerations(y);
  const headline = generationHeadlineFor(y);
  let title: string;
  let description: string;
  if (matches.length === 0 || headline === null) {
    title = `Born in ${y}? No named generation defined.`;
    description = `For births in ${y}, no labeled generation has been defined on this page. Pew has not named Gen Z's successors past 2012, and McCrindle's most recent label is Generation Beta (2025–2039).`;
  } else if (matches.length === 1) {
    const m = matches[0];
    title = headline;
    description = `${m.name}: ${m.startYear}–${m.endYear} (${shortLabelForSource(m.source)}). See the full birth-year ranges and where the boundaries are fuzzy.`;
  } else {
    title = headline;
    description = `${matches
      .map((m) => `${m.name} ${m.startYear}–${m.endYear} (${shortLabelForSource(m.source)})`)
      .join("; ")}. The 2010–2012 overlap is real — both frameworks apply.`;
  }

  const pageUrl = `${SITE_URL}/generation-calculator?year=${y}`;
  const ogUrl = `${SITE_URL}/generation-calculator/og?year=${y}`;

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

const LEAP_DEFAULT_TITLE =
  "When Is the Next Leap Year? + Leap Day Facts";
const LEAP_DEFAULT_DESC =
  "The next leap year is 2028. See the leap-year rule (divisible by 4, except century years unless 400), why we have leap years, and how rare a leap-day birthday is (~1 in 1,461).";

export function buildLeapYearMetadata(searchParams: {
  year?: string | string[];
}): Metadata {
  const raw = Array.isArray(searchParams.year)
    ? searchParams.year[0]
    : searchParams.year;
  const y = parseYearParam(raw);

  if (y === null) {
    return {
      title: LEAP_DEFAULT_TITLE,
      description: LEAP_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/leap-year` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/leap-year`,
        title: LEAP_DEFAULT_TITLE,
        description: LEAP_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/leap-year/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "When Is the Next Leap Year? — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: LEAP_DEFAULT_TITLE,
        description: LEAP_DEFAULT_DESC,
      },
    };
  }

  const leap = isLeapYear(y);
  const title = leap
    ? `${y} is a leap year — Leap Year Calculator`
    : `${y} is not a leap year — next leap year ${nextLeapYear(y)}`;
  const description = leap
    ? `${y} is a leap year under the Gregorian rule. The next leap year after ${y} is ${nextLeapYear(y)}. See the rule, the century-year twist, and how rare a Feb 29 birthday is.`
    : `${y} is not a leap year — the next leap year after ${y} is ${nextLeapYear(y)}. See the Gregorian rule, the century-year twist (1900 vs 2000), and how often leap years occur.`;

  const pageUrl = `${SITE_URL}/leap-year?year=${y}`;
  const ogUrl = `${SITE_URL}/leap-year/og?year=${y}`;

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

const BIRTH_MONTH_TITLE = "The Most Common Birth Month (US Data)";
const BIRTH_MONTH_DESC =
  "September is the most common month to be born per day; August has the most births overall. The full 12-month US ranking and why late summer peaks — from 85M births, 1994–2014.";

export function buildBirthMonthMetadata(): Metadata {
  const pageUrl = `${SITE_URL}/birth-month`;
  return {
    title: BIRTH_MONTH_TITLE,
    description: BIRTH_MONTH_DESC,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: BIRTH_MONTH_TITLE,
      description: BIRTH_MONTH_DESC,
      siteName: SITE_NAME,
      images: [
        {
          url: `${pageUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "The Most Common Birth Month — BirthdayLab",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: BIRTH_MONTH_TITLE,
      description: BIRTH_MONTH_DESC,
    },
  };
}

const DOW_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const DOW_DEFAULT_TITLE = "What Day of the Week Were You Born?";
const DOW_DEFAULT_DESC =
  "Find the exact day of the week you were born from your date of birth — plus why Tuesday is the most common US birth day and weekends have ~34% fewer births.";

export function buildDowMetadata(searchParams: {
  dob?: string | string[];
}): Metadata {
  const raw = Array.isArray(searchParams.dob)
    ? searchParams.dob[0]
    : searchParams.dob;
  const dob = parseISODate(raw);

  if (!dob) {
    return {
      title: DOW_DEFAULT_TITLE,
      description: DOW_DEFAULT_DESC,
      alternates: { canonical: `${SITE_URL}/day-of-week-born` },
      openGraph: {
        type: "website",
        url: `${SITE_URL}/day-of-week-born`,
        title: DOW_DEFAULT_TITLE,
        description: DOW_DEFAULT_DESC,
        siteName: SITE_NAME,
        images: [
          {
            url: `${SITE_URL}/day-of-week-born/opengraph-image`,
            width: 1200,
            height: 630,
            alt: "What Day of the Week Were You Born? — BirthdayLab",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: DOW_DEFAULT_TITLE,
        description: DOW_DEFAULT_DESC,
      },
    };
  }

  const weekday = DOW_NAMES[dayOfWeekFor(dob.year, dob.month, dob.day) - 1];
  const title = `You were born on a ${weekday}`;
  const description = `${formatHumanDate(dob)} was a ${weekday}. The most common U.S. birth day is Tuesday (~12,800/day); weekends average ~34% fewer births.`;

  const dobIso = `${dob.year}-${String(dob.month).padStart(2, "0")}-${String(dob.day).padStart(2, "0")}`;
  const pageUrl = `${SITE_URL}/day-of-week-born?dob=${dobIso}`;
  const ogUrl = `${SITE_URL}/day-of-week-born/og?dob=${dobIso}`;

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
