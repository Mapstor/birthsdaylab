import type { Metadata } from "next";
import Link from "next/link";
import AnswerCapsule from "@/components/AnswerCapsule";
import RarityTool from "@/components/RarityTool";
import DistributionCurveSVG from "@/components/DistributionCurveSVG";
import WeekdayBarsSVG from "@/components/WeekdayBarsSVG";
import MonthlyBarsSVG from "@/components/MonthlyBarsSVG";
import MethodologyFooter from "@/components/MethodologyFooter";
import FAQ from "@/components/FAQ";
import {
  RARITY,
  formatLongDate,
  getLeapEntry,
  getLeastCommonDayBornOn,
  getMostCommon,
  getTopN,
  lookupByMMDD,
} from "@/lib/rarity";
import { LAST_UPDATED, NCHS_DB200, SITE_URL } from "@/lib/constants";
import { buildHomeMetadata } from "@/lib/seo";
import {
  articleRarity,
  breadcrumbList,
  datasetFte,
  faqPage,
  jsonLdGraph,
  webApplicationRarity,
} from "@/lib/schema";

import { isValidYear, parseMMDD } from "@/lib/rarity";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ d?: string | string[]; y?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildHomeMetadata(sp);
}

const FAQ_ITEMS = [
  {
    q: "What is the most common birthday?",
    a: "In the United States, September 9 is the most common birthday, with roughly 12,300 babies born on that date each year between 1994 and 2014. Mid-September is the peak more broadly — 17 of the 30 most common birthdays fall in September.",
  },
  {
    q: "What is the rarest birthday?",
    a: "The rarest birthday to have is February 29 — because it occurs once every four years, only about 0.06% of Americans have it. If you set leap day aside, the least common date to be born on is December 25, when very few inductions and scheduled C-sections happen.",
  },
  {
    q: "Why are so many birthdays in September?",
    a: "U.S. births peak in late summer; September is the strongest month per day. The most commonly cited explanation is conception around the winter holidays roughly nine months earlier — a clean story that fits the data, but it's an explanation, not a proven cause.",
  },
  {
    q: "Why is Christmas the least common birthday?",
    a: "A large share of modern U.S. births are scheduled — induced or delivered by planned cesarean — and inductions and scheduled C-sections almost never happen on holidays or weekends. That's the same mechanism that makes weekends average about 34% fewer births than weekdays.",
  },
  {
    q: "How many people share my birthday?",
    a: "On a typical date, about 11,100 Americans are born each year. On the rarest non-leap dates — Christmas, New Year's Day, Christmas Eve, July 4 — the number is closer to 6,500–8,800; in mid-September it's over 12,000.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ d?: string | string[]; y?: string | string[] }>;
}) {
  // If the URL carries ?d=MM-DD (and optional &y=YYYY), pre-compute the
  // initial result so it lives in the server-rendered HTML — crawlers and
  // AI extractors see the rank/headline without waiting for client JS.
  const sp = await searchParams;
  const rawD = Array.isArray(sp.d) ? sp.d[0] : sp.d;
  const rawY = Array.isArray(sp.y) ? sp.y[0] : sp.y;
  const parsedD = parseMMDD(rawD);
  const parsedY = rawY && /^\d{4}$/.test(rawY) ? Number(rawY) : null;
  const initialResult =
    parsedD !== null
      ? {
          month: parsedD.month,
          day: parsedD.day,
          year: parsedY !== null && isValidYear(parsedY) ? parsedY : null,
        }
      : null;

  const most = getMostCommon();
  const least = getLeastCommonDayBornOn();
  const leap = getLeapEntry();
  const top = getTopN(7);
  const totalBirths = RARITY.totals.totalBirths;
  const mean = RARITY.totals.meanPerDay;

  // Composition of top 30 — referenced in prose, matches dossier 17/5/4.
  const top30 = getTopN(30);
  const septTop30 = top30.filter((d) => d.month === 9).length;
  const decTop30 = top30.filter((d) => d.month === 12).length;
  const julTop30 = top30.filter((d) => d.month === 7).length;

  const weekday = RARITY.weekday.bars;
  const monthly = RARITY.monthly;
  const peakMonth = monthly.reduce((a, b) =>
    a.avgPerDay > b.avgPerDay ? a : b
  );
  const lowMonth = monthly.reduce((a, b) =>
    a.avgPerDay < b.avgPerDay ? a : b
  );
  const augShare = monthly.find((m) => m.month === 8)!;
  const julShare = monthly.find((m) => m.month === 7)!;

  // Holiday-tail dates referenced in prose
  const jan2 = lookupByMMDD("01-02")!;
  const dec26 = lookupByMMDD("12-26")!;
  const oct31 = lookupByMMDD("10-31")!;
  const apr1 = lookupByMMDD("04-01")!;
  const nov27 = lookupByMMDD("11-27")!;

  const dec25VsSep9Pct =
    ((most.avgPerYear - least.avgPerYear) / most.avgPerYear) * 100;

  const tue = weekday.find((d) => d.dow === 2)!;
  const sun = weekday.find((d) => d.dow === 7)!;
  const sat = weekday.find((d) => d.dow === 6)!;
  const wed = weekday.find((d) => d.dow === 3)!;
  const fri = weekday.find((d) => d.dow === 5)!;
  const sundayVsTuesPct =
    ((tue.avgPerOccurrence - sun.avgPerOccurrence) / tue.avgPerOccurrence) * 100;

  // JSON-LD
  const pageUrl = `${SITE_URL}/`;
  const title = "How Rare Is Your Birthday? US Birthday Rarity Tool";
  const description =
    "Find how rare your birthday is from 85 million US births. See the most common birthday (Sept 9), the rarest (Feb 29), and how many people share your date.";
  const graph = [
    breadcrumbList([{ name: "Home", url: pageUrl }]),
    webApplicationRarity(),
    datasetFte(),
    articleRarity({ title, description, url: pageUrl }),
    faqPage(FAQ_ITEMS),
  ];

  return (
    <>
      <section className="container-page pt-10 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
            Birthday Rarity Calculator
          </p>
          <h1 className="mt-2 h1-hero">How rare is your birthday?</h1>
          <p className="mt-4 lede mx-auto max-w-2xl">
            Rank your date against the 365 dates of the year — see how
            February 29, the 366th, sits apart — using{" "}
            <strong>{totalBirths.toLocaleString()} U.S. births</strong>, the
            most complete public record of when Americans are born by
            calendar date (CDC/NCHS + SSA, 1994–2014).
          </p>
        </div>
      </section>

      <AnswerCapsule />

      <RarityTool initialResult={initialResult} />

      {/* ===================== Editorial body ===================== */}
      <article
        id="explainer"
        className="container-page mt-20 sm:mt-24"
      >
        <div className="mx-auto max-w-prose prose-body space-y-12">
          {/* What is the most common birthday */}
          <section aria-labelledby="most-common">
            <h2 id="most-common" className="h2-section">
              What is the most common birthday in the United States?
            </h2>
            <p className="mt-3">
              The single most common U.S. birthday is{" "}
              <strong>September 9</strong>, with an average of{" "}
              <strong>{most.avgPerYear.toLocaleString()}</strong> births on
              that date each year across the 1994–2014 series. Eight of the
              top ten dates fall in September; the only non-September entries
              in the top ten are July 7 and a small cluster of late-September
              dates close behind. Mid-September is unambiguously the peak.
            </p>
            <p>
              The pattern is even clearer once you widen the lens to the top
              30: <strong>{septTop30} are in September</strong>,{" "}
              <strong>{decTop30} in December</strong> (concentrated around
              December 18–22), and <strong>{julTop30} in July</strong>. No
              other month appears more than twice. Birthdays cluster
              powerfully in late summer.
            </p>

            <div className="my-6 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Top 7 most common U.S. birthdays, 1994–2014
                </caption>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Date</th>
                    <th className="text-right">Avg births / yr</th>
                  </tr>
                </thead>
                <tbody>
                  {top.map((d) => (
                    <tr key={d.mmdd}>
                      <td className="tabular-nums">#{d.rank}</td>
                      <td className="font-medium">
                        {formatLongDate(d.month, d.day)}
                      </td>
                      <td className="text-right tabular-nums">
                        {d.avgPerYear.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              The most widely cited explanation for the late-summer peak is
              conception around the winter-holiday period roughly nine months
              earlier — a tidy story that lines up with the calendar, but one
              that's an explanation rather than a proven cause. Whatever the
              mechanism, the seasonal pattern is real, it's large, and it
              persists across the entire 21-year window.
            </p>
          </section>

          {/* Distribution curve — body context. Suppressed when a deep-link
              result is active: the marked version inside the result block
              serves the same role, and showing both is redundant. */}
          {!initialResult && (
            <section aria-labelledby="curve">
              <h2 id="curve" className="h2-section">
                The full-year birthday distribution
              </h2>
              <p className="mt-3">
                The chart below plots the average number of U.S. births on
                every date that occurs every year. Two features dominate:
                the broad late-summer ridge centered on mid-September, and
                the sharp, narrow dips on Christmas, New Year's Day and
                July 4. Everything else is variation around an{" "}
                <strong>
                  average of ~{Math.round(mean).toLocaleString()}
                </strong>{" "}
                births per day.
              </p>
              <DistributionCurveSVG className="my-6" />
              <p>
                The labelled points are the dossier-verified anchors used to
                validate the build: <strong>September 9 (~12,301)</strong>,{" "}
                <strong>December 25 (~6,574)</strong>,{" "}
                <strong>January 1 (~7,792)</strong> and{" "}
                <strong>July 4 (~8,796)</strong>. Christmas alone sits about{" "}
                <strong>{dec25VsSep9Pct.toFixed(0)}% below</strong> September
                9 — one of the starkest patterns in U.S. natality data.
              </p>
            </section>
          )}

          {/* Rarest — two senses */}
          <section aria-labelledby="rarest">
            <h2 id="rarest" className="h2-section">
              What is the rarest birthday?
            </h2>
            <p className="mt-3">
              A note on the numbering before we go further. There are{" "}
              <strong>366</strong> possible calendar dates a person can be
              born on, but only <strong>365</strong> of them occur every
              year. The tool ranks those 365 from rank 1 (the most common) to
              rank 365 (the least common day to be born on, which is
              December 25). <strong>February 29</strong> sits apart as the
              366th — it isn't ranked by daily average because it only
              arrives once every four years, and that structural rarity is
              its own kind of rare.
            </p>
            <p>
              "Rarest birthday" actually means two different things, and
              they have two different answers. It's worth being precise
              because the two figures point at very different mechanisms.
            </p>

            <h3 className="h3-sub mt-6">
              The rarest birthday to <em>have</em>: February 29
            </h3>
            <p className="mt-3">
              February 29 is roughly <strong>a quarter as common</strong> as
              any other birthday, because it lands only once every four
              years (
              <Link
                href="/leap-year"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the leap-year rule
              </Link>
              ). That's the answer almost everyone means when they
              search for "rarest birthday," and it's the right one — the
              rarity here is structural, not behavioural.
            </p>
            <p>
              The precise figures: across our 21-year window Feb 29 appeared{" "}
              <strong>{leap.occurrences} times</strong> and accumulated{" "}
              <strong>{leap.total.toLocaleString()}</strong> births — a{" "}
              <strong>{(leap.share * 100).toFixed(4)}%</strong> share of all
              U.S. birthdays in the period, or about{" "}
              <strong>
                {Math.round((leap.shareOfNormalDay ?? 0) * 100)}% of a typical
                date's share
              </strong>
              .
            </p>
            <p>
              We don't give Feb 29 a numeric rank on the chart because its
              per-occurrence average isn't directly comparable to a normal
              date's. On the leap years it appears, around{" "}
              <strong>{Math.round(leap.total / leap.occurrences).toLocaleString()}</strong>{" "}
              babies are born on it — a fairly ordinary number — but the share
              of people who carry that birthday is structurally tiny because
              the date itself is structurally rare.
            </p>

            <h3 className="h3-sub mt-6">
              The least common day to be <em>born on</em>: December 25
            </h3>
            <p className="mt-3">
              If you exclude leap day and ask which calendar date sees the
              fewest births when it occurs, the answer is{" "}
              <strong>December 25</strong>, with an average of just{" "}
              <strong>{least.avgPerYear.toLocaleString()}</strong> U.S. births
              per year. New Year's Day is next, then Christmas Eve and
              Independence Day — every one of the bottom four is a major
              holiday. This isn't a calendar artifact; it's a behavioral one.
            </p>

            <div className="my-6 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Least common U.S. dates to be born on (excluding Feb 29)
                </caption>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th className="text-right">Avg births / yr</th>
                    <th>Why</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">December 25 — Christmas</td>
                    <td className="text-right tabular-nums">
                      {least.avgPerYear.toLocaleString()}
                    </td>
                    <td>Holiday — almost no scheduled deliveries.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">
                      January 1 — New Year's Day
                    </td>
                    <td className="text-right tabular-nums">
                      {lookupByMMDD("01-01")!.avgPerYear.toLocaleString()}
                    </td>
                    <td>Federal holiday.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">
                      December 24 — Christmas Eve
                    </td>
                    <td className="text-right tabular-nums">
                      {lookupByMMDD("12-24")!.avgPerYear.toLocaleString()}
                    </td>
                    <td>Holiday eve — many practices closed.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">July 4 — Independence Day</td>
                    <td className="text-right tabular-nums">
                      {lookupByMMDD("07-04")!.avgPerYear.toLocaleString()}
                    </td>
                    <td>Federal holiday.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">January 2 — holiday tail</td>
                    <td className="text-right tabular-nums">
                      {jan2.avgPerYear.toLocaleString()}
                    </td>
                    <td>First weekday after New Year's.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">December 26 — holiday tail</td>
                    <td className="text-right tabular-nums">
                      {dec26.avgPerYear.toLocaleString()}
                    </td>
                    <td>Day after Christmas.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">
                      Nov 27 — Thanksgiving week
                    </td>
                    <td className="text-right tabular-nums">
                      {nov27.avgPerYear.toLocaleString()}
                    </td>
                    <td>
                      The Thanksgiving week (Nov 23–28) averages roughly
                      9,700–10,100 across its dates.
                    </td>
                  </tr>
                  <tr>
                    <td className="font-medium">October 31 — Halloween</td>
                    <td className="text-right tabular-nums">
                      {oct31.avgPerYear.toLocaleString()}
                    </td>
                    <td>Small scheduling avoidance.</td>
                  </tr>
                  <tr>
                    <td className="font-medium">April 1 — April Fools'</td>
                    <td className="text-right tabular-nums">
                      {apr1.avgPerYear.toLocaleString()}
                    </td>
                    <td>Mild but consistent dip.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              You'll see the same shape on every chart for the rest of this
              page: a holiday is a dip, and a weekday is a peak. The
              mechanism that produces both is the same one.
            </p>
          </section>

          {/* Why Christmas */}
          <section aria-labelledby="why-christmas">
            <h2 id="why-christmas" className="h2-section">
              Why is Christmas the least common birthday?
            </h2>
            <p className="mt-3">
              In modern U.S. obstetrics, a large fraction of births are
              <em> scheduled</em> — either induced or delivered by planned
              cesarean. Those bookings happen during normal practice hours,
              which means almost none of them land on a federal holiday. The
              births that do happen on December 25 are the ones that arrive
              on their own; the holiday effectively strips out everything
              else.
            </p>
            <p>
              The same logic explains why every other federal holiday shows
              up in the bottom of the rankings — New Year's Day, July 4,
              Thanksgiving — and why the dips have visible "tails" on the
              days bracketing them (January 2, December 26). Minor cultural
              dates like Halloween and April Fools' show smaller but
              consistent dips of a few percent. The established
              demographic-research framing for this pattern comes from{" "}
              <a
                href={NCHS_DB200.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                {NCHS_DB200.label}
              </a>
              , which documents how cesarean and induction scheduling drive
              the weekday and holiday patterns in U.S. natality data.
            </p>
          </section>

          {/* Weekday */}
          <section aria-labelledby="weekday">
            <h2 id="weekday" className="h2-section">
              Which day of the week has the most U.S. births?
            </h2>
            <p className="mt-3">
              <strong>Tuesday</strong>, by a clear margin: about{" "}
              <strong>{Math.round(tue.avgPerOccurrence).toLocaleString()}</strong>{" "}
              babies are born on an average Tuesday in the U.S.{" "}
              <strong>Sunday</strong> is the trough at{" "}
              <strong>{Math.round(sun.avgPerOccurrence).toLocaleString()}</strong>
              {" "}
              — about{" "}
              <strong>{Math.round(sundayVsTuesPct)}%</strong> below the
              Tuesday peak. Weekends average roughly{" "}
              <strong>{Math.round(RARITY.weekday.weekendGapPct)}% fewer</strong>{" "}
              births than weekdays.
            </p>
            <WeekdayBarsSVG />
            <p className="mt-4">
              The shape is striking: Tuesday through Friday cluster between
              ~{Math.round(fri.avgPerOccurrence).toLocaleString()} and{" "}
              ~{Math.round(tue.avgPerOccurrence).toLocaleString()}, Monday
              trails slightly at{" "}
              ~{Math.round(weekday.find((d) => d.dow === 1)!.avgPerOccurrence).toLocaleString()},
              and then the weekend collapses to{" "}
              ~{Math.round(sat.avgPerOccurrence).toLocaleString()} on Saturday
              and ~{Math.round(sun.avgPerOccurrence).toLocaleString()} on
              Sunday. That cliff is the same scheduling effect at work — the
              births that <em>can</em> be scheduled get scheduled into the
              business week, and the births that can't follow a much flatter
              distribution underneath. Weekend dates aren't actually rarer in
              any meaningful biological sense; they're just less convenient.
            </p>
          </section>

          {/* Monthly */}
          <section aria-labelledby="monthly">
            <h2 id="monthly" className="h2-section">
              Which month has the most U.S. births?
            </h2>
            <p className="mt-3">
              On a per-day basis, <strong>{peakMonth.name}</strong> leads, with
              about{" "}
              <strong>{Math.round(peakMonth.avgPerDay).toLocaleString()}</strong>{" "}
              births per day on average — well ahead of every other month. By
              total share of births, August (
              <strong>{(augShare.share * 100).toFixed(2)}%</strong>) and July
              (<strong>{(julShare.share * 100).toFixed(2)}%</strong>) lead
              because each contains 31 days; September is third by total
              share even though it dominates per-day.
            </p>
            <MonthlyBarsSVG />
            <p className="mt-4">
              The seasonal low is January, with{" "}
              ~{Math.round(lowMonth.avgPerDay).toLocaleString()} births per
              day on average — about{" "}
              <strong>
                {Math.round(
                  ((peakMonth.avgPerDay - lowMonth.avgPerDay) /
                    peakMonth.avgPerDay) *
                    100
                )}
                % fewer
              </strong>{" "}
              than September. The full month-by-month picture mirrors the
              calendar curve: a broad late-summer hump, a long late-autumn
              decline, and a winter floor. The 12-month ranking and the
              per-day-vs-total split (September leads per day; August by
              total because it has 31 days) lives on{" "}
              <Link
                href="/birth-month"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Birth Month page
              </Link>
              .
            </p>
          </section>

          {/* Share */}
          <section aria-labelledby="share">
            <h2 id="share" className="h2-section">
              How many people share my birthday?
            </h2>
            <p className="mt-3">
              For a typical date, about{" "}
              <strong>{Math.round(mean / 100) * 100}</strong> Americans are
              born each year — that's the headline answer the tool gives most
              users. On the rarest non-leap dates (Christmas, New Year's,
              Christmas Eve, July 4) the figure is between{" "}
              <strong>{least.avgPerYear.toLocaleString()}</strong> and{" "}
              <strong>{lookupByMMDD("07-04")!.avgPerYear.toLocaleString()}</strong>
              ; in mid-September it's over{" "}
              <strong>12,000</strong>.
            </p>
            <p>
              Multiply any of those by the population alive at any given time
              and you get a sense of how many same-birthday people are walking
              around the country today.{" "}
              <Link
                href="/birthday-twins"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birthday Twins
              </Link>{" "}
              estimates that count for any date (about 22 million worldwide,
              ~930k in the U.S. on a typical date), and{" "}
              <Link
                href="/birthday-paradox"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Birthday Paradox
              </Link>{" "}
              page covers the odds of meeting one.
            </p>
          </section>
        </div>
      </article>

      <MethodologyFooter />

      {/* FAQ */}
      <section
        aria-labelledby="faq"
        className="container-page mt-16"
      >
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
            The{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Age Calculator
            </Link>{" "}
            takes a full date of birth and returns your exact age in years,
            months and days plus life expectancy at your age. The{" "}
            <Link
              href="/birthday-paradox"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Paradox
            </Link>{" "}
            page explains why a room of 23 people has a 50/50 chance of a
            shared birthday — and uses this site's own rarity data to show
            the real-world figure is a touch higher than the textbook
            number.
          </p>
          <p className="mt-3 prose-body">
            The{" "}
            <Link
              href="/birth-statistics"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Statistics
            </Link>{" "}
            hub gives the per-day / per-year / per-region picture for the
            U.S. and the world. For sources and refresh cadence, see the{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              methodology
            </Link>
            ; the{" "}
            <Link
              href="/about"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              about
            </Link>
            ,{" "}
            <Link
              href="/privacy"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              privacy
            </Link>{" "}
            and{" "}
            <Link
              href="/contact"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              contact
            </Link>{" "}
            pages cover the rest.
          </p>
          <p className="mt-3 prose-body">
            The remaining natality spokes —{" "}
            The full historical arc — births by year since 1909, the 1957
            Baby Boom peak, the 2007 number peak, and the post-2007
            decline — lives on the{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
            </Link>{" "}
            spoke. The{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Calculator
            </Link>{" "}
            takes any date of birth and tells you the exact weekday,
            then puts it in the U.S. weekday-births ranking — Tuesday
            is the peak, weekends are quietest.{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>{" "}
            covers the 12-month ranking and the September-per-day vs
            August-by-total split.{" "}
            <Link
              href="/birthday-twins"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Twins
            </Link>{" "}
            estimates how many of the world's 8.2 billion people share
            your specific date.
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
