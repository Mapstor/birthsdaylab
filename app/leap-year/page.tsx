import type { Metadata } from "next";
import Link from "next/link";
import LeapAnswerCapsule from "@/components/leap/LeapAnswerCapsule";
import LeapTool from "@/components/leap/LeapTool";
import CenturyRuleStripSVG from "@/components/leap/CenturyRuleStripSVG";
import OneIn1461SVG from "@/components/leap/OneIn1461SVG";
import FAQ from "@/components/FAQ";
import { RARITY, getLeapEntry } from "@/lib/rarity";
import {
  GREGORIAN_AVG_YEAR_DAYS,
  LAST_UPDATED,
  NEXT_LEAP_TARGET_MS,
  SITE_URL,
  TROPICAL_YEAR_DAYS,
} from "@/lib/constants";
import {
  branchExplanation,
  breakdownToTarget,
  feb29MsForYear,
  isCountdownExpired,
  isLeapYear,
  leapRuleBranch,
  nextLeapYear,
  parseYearParam,
  upcomingLeapYears,
} from "@/lib/leap";
import { buildLeapYearMetadata } from "@/lib/seo";
import {
  articleLeapYear,
  breadcrumbList,
  faqPage,
  jsonLdGraph,
  webApplicationLeapYear,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ year?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildLeapYearMetadata(sp);
}

const TITLE = "When Is the Next Leap Year? + Leap Day Facts";
const DESCRIPTION =
  "The next leap year is 2028. See the leap-year rule (divisible by 4, except century years unless 400), why we have leap years, and how rare a leap-day birthday is (~1 in 1,461).";
const PAGE_URL = `${SITE_URL}/leap-year`;

const FAQ_ITEMS = [
  {
    q: "When is the next leap year?",
    a: "2028 — the next February 29 is Tuesday, February 29, 2028. After that, leap years return in 2032, 2036, 2040, 2044 and 2048.",
  },
  {
    q: "How often is a leap year?",
    a: "Almost every four years — but century years are skipped unless they are also divisible by 400. So there are 97 leap years every 400 years, not 100. The average Gregorian year length is 365.2425 days.",
  },
  {
    q: "Why do we have leap years?",
    a: "Earth's tropical year is about 365.2422 days, not exactly 365. Without an extra day every four years the calendar would drift roughly one day every four years and the seasons would slip out of alignment. The figure 365.2422 days is per the U.S. National Institute of Standards and Technology (NIST).",
  },
  {
    q: "Is 2100 a leap year?",
    a: "No. 2100 is divisible by 100 but not by 400, so the Gregorian rule skips it. The same is true of 2200 and 2300. 2400 will be a leap year, like 2000 before it.",
  },
  {
    q: "How rare is a February 29 birthday?",
    a: "About 1 in 1,461 (~0.07%). Roughly five million people worldwide are leaplings — born on Feb 29 — and in common years they typically celebrate on Feb 28 or March 1. The observed U.S. share is even lower at 0.0613%, partly because scheduled deliveries avoid the date.",
  },
];

const TARGET_LABEL = "Tuesday, February 29, 2028";

export default async function LeapYearPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string | string[] }>;
}) {
  const sp = await searchParams;
  const rawYear = Array.isArray(sp.year) ? sp.year[0] : sp.year;
  const initialYear = parseYearParam(rawYear);

  // SSR snapshot of the live countdown. Honest: these numbers are the
  // count at request time; on hydration the ticker takes over.
  const nowMs = Date.now();
  const expired = isCountdownExpired(nowMs);
  const breakdown = expired
    ? { days: 0, hours: 0, minutes: 0, seconds: 0, deltaMs: 0 }
    : breakdownToTarget(nowMs, NEXT_LEAP_TARGET_MS);
  const countdownInitial = {
    days: breakdown.days,
    hours: breakdown.hours,
    minutes: breakdown.minutes,
    seconds: breakdown.seconds,
  };

  const upcoming = upcomingLeapYears(2028, 6);

  const leap = RARITY.dates.find((d) => d.isLeap) ?? getLeapEntry();

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Leap Year", url: PAGE_URL },
    ]),
    webApplicationLeapYear(),
    articleLeapYear({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
    faqPage(FAQ_ITEMS),
  ];

  return (
    <>
      <section className="container-page pt-10 sm:pt-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> Leap Year
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Leap Year Calculator
            </p>
            <h1 className="mt-2 h1-hero">When Is the Next Leap Year?</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              The next leap year is <strong>2028</strong>. See the rule, why
              we have leap years, and how rare a Feb 29 birthday actually
              is.
            </p>
          </div>
        </div>
      </section>

      <LeapAnswerCapsule />

      <LeapTool
        countdownInitial={countdownInitial}
        countdownTargetLabel={TARGET_LABEL}
        initialYear={initialYear}
      />

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="when">
            <h2 id="when" className="h2-section">
              When's the next leap year?
            </h2>
            <p className="mt-3">
              The next leap year is <strong>2028</strong>, so the next
              February 29 lands on <strong>{TARGET_LABEL}</strong>. The
              previous one was Thursday, Feb 29, 2024.
            </p>
            <p>
              After 2028, leap years arrive in{" "}
              {upcoming.slice(1).map((y, i, arr) => (
                <span key={y}>
                  <strong>{y}</strong>
                  {i < arr.length - 2
                    ? ", "
                    : i === arr.length - 2
                      ? " and "
                      : ""}
                </span>
              ))}
              . The "Check a year" tab above answers for any year between
              1582 and 9999.
            </p>
          </section>

          <section aria-labelledby="rule">
            <h2 id="rule" className="h2-section">
              What's the leap-year rule?
            </h2>
            <p className="mt-3">
              A year is a leap year under the Gregorian calendar if it's{" "}
              <strong>divisible by 4</strong> — with one exception:{" "}
              <strong>century years</strong> (divisible by 100) are leap
              years <strong>only if also divisible by 400</strong>. So
              1900 was skipped, 2000 wasn't, and 2100 will be skipped
              again. The U.S. Naval Observatory states this as the
              authoritative form of the rule.
            </p>
            <p>
              In practice, four years out of every four-year block are
              "almost always" leap years — except at century boundaries,
              where three of every four centuries skip their leap day.
              That's why the long-run leap-year count is 97 per 400-year
              cycle, not 100.
            </p>
            <CenturyRuleStripSVG />
            <p className="mt-4">
              The pattern is easy to read off the strip: filled circles
              are leap years (1600, 2000, 2400), hollow rings are the
              century skips (1700, 1800, 1900, 2100, 2200, 2300). 2000
              looked like a routine leap year to anyone alive at the
              time, but it was actually the rare div-by-400 case — the
              first century leap year since 1600.
            </p>
          </section>

          <section aria-labelledby="why">
            <h2 id="why" className="h2-section">
              Why do we have leap years?
            </h2>
            <p className="mt-3">
              Earth's tropical year — one complete cycle of seasons — is
              about <strong>{TROPICAL_YEAR_DAYS} days</strong>, or
              roughly 365 days, 5 hours, 48 minutes, and 45 seconds. The
              National Institute of Standards and Technology publishes
              this figure (and the more precise 365.24219). A 365-day
              calendar would drift behind the seasons by almost a
              quarter of a day each year — about a full day every four
              years.
            </p>
            <p>
              Adding a February 29 every four years would overshoot
              slightly, so the rule corrects with the century skip:{" "}
              <strong>{GREGORIAN_AVG_YEAR_DAYS} days</strong> on average
              (97 leap years per 400). That's why the Gregorian calendar
              tracks the seasons within a fraction of a day per
              millennium — close enough that most people never notice
              the calendar moving at all.
            </p>
            <p>
              The earlier Julian calendar (in use until 1582 in most of
              Catholic Europe, and well into the 20th century elsewhere)
              had a leap day every four years with no century exception,
              so it drifted about three days every 400 years. By the
              time the switch happened, the Julian calendar was ten days
              out of step with the seasons — which is why October 1582
              skipped from the 4th straight to the 15th.
            </p>
          </section>

          <section aria-labelledby="leapling">
            <h2 id="leapling" className="h2-section">
              How rare is a February 29 birthday?
            </h2>
            <p className="mt-3">
              About <strong>1 in 1,461</strong>. That's three years of
              365 days plus one year of 366: 3 × 365 + 366 = 1,461 days
              in any four-year cycle, exactly one of which is Feb 29 —
              roughly <strong>0.068%</strong>. Four times rarer than any
              other birthday.
            </p>
            <p>
              Estimates put the worldwide leapling count at about five
              million people, ~0.06% of humans — close to but slightly
              below the theoretical 1-in-1,461 share, partly for a small
              behavioural reason: scheduled deliveries (inductions and
              planned cesareans) avoid the date when possible. The{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birthday Rarity Calculator
              </Link>{" "}
              records the observed U.S. share as{" "}
              <strong>{(leap.share * 100).toFixed(4)}%</strong> — a bit
              under the theoretical figure.
            </p>
            <OneIn1461SVG />
            <p className="mt-4">
              In common years, leaplings mark their birthday on{" "}
              <strong>February 28</strong> or <strong>March 1</strong>;
              which counts as the legal birthday varies by jurisdiction.
              The exact-age computation for any leapling date of birth
              is in{" "}
              <Link
                href="/age-calculator"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Age Calculator
              </Link>
              , which handles both conventions.
            </p>
          </section>

          <section aria-labelledby="folklore">
            <h2 id="folklore" className="h2-section">
              A note on folklore
            </h2>
            <p className="mt-3">
              Two traditions cluster around the leap day: the
              centuries-old custom that women may propose to men on
              February 29 (Bachelor's Day or Sadie Hawkins Day,
              Irish/Scottish in origin), and Rare Disease Day, observed
              on February 29 in leap years and February 28 in common
              ones. These are framed as tradition, not data.
            </p>
          </section>
        </div>
      </article>

      {/* Methodology */}
      <section
        aria-labelledby="methodology"
        className="container-page mt-16 border-t border-ink-100 pt-10"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="methodology" className="h2-section">
            How this page is built
          </h2>
          <p className="mt-3 prose-body">
            The calculator is pure calendar arithmetic — no dataset.
            Every yes/no answer is computed in the browser by applying
            the Gregorian rule (divisible by 4, except century years
            unless divisible by 400). The countdown to the next February
            29 is computed against UTC midnight on 2028-02-29.
          </p>
          <p className="mt-3 prose-body">
            The rule itself is stated by the{" "}
            <strong>U.S. Naval Observatory</strong>. The year-length
            figure (≈{TROPICAL_YEAR_DAYS} days) is from the U.S.{" "}
            <strong>National Institute of Standards and Technology</strong>
            ; we link neither inline because the canonical URLs the
            sandbox could verify were unreachable at build, and a broken
            link is worse than a named-only citation.
          </p>
          <p className="mt-3 prose-body">
            The leapling odds (1 in 1,461 ≈ 0.068%) are computed; the
            observed U.S. Feb 29 share (
            <strong>{(leap.share * 100).toFixed(4)}%</strong>) reuses
            the dataset on the homepage rarity tool (FiveThirtyEight /
            CDC / SSA, CC BY 4.0, 1994–2014).
          </p>
          <p className="mt-3 text-sm text-ink-500">
            See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the source registry and refresh cadence. Page last
            reviewed{" "}
            <time dateTime={LAST_UPDATED} className="font-medium text-ink-700">
              {formatHuman(LAST_UPDATED)}
            </time>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq" className="h2-section">
            Frequently asked questions
          </h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Interlinks */}
      <section className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2-section">Related on BirthdayLab</h2>
          <p className="mt-3 prose-body">
            For a leapling's exact age (and the Feb 28 vs Mar 1 question),
            use{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Age Calculator
            </Link>
            . The day-level rarity story (Feb 29 as the rarest birthday,
            observed even rarer than theory) lives on{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Rarity Calculator
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            For shared-birthday odds and the leap-day edge of the
            paradox (the 366-people guarantee), see{" "}
            <Link
              href="/birthday-paradox"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Paradox
            </Link>
            . The 12-month rarity ranking is on{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>
            ; the weekday-of-birth picture on{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Born
            </Link>
            .
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdGraph(graph) }}
      />
    </>
  );
}

function formatHuman(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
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
  return `${months[m - 1]} ${d}, ${y}`;
}
