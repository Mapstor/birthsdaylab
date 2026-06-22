import type { Metadata } from "next";
import Link from "next/link";
import TwinsAnswerCapsule from "@/components/twins/TwinsAnswerCapsule";
import TwinsTool from "@/components/twins/TwinsTool";
import TwinsScaleSVG from "@/components/twins/TwinsScaleSVG";
import DateComparisonSVG from "@/components/twins/DateComparisonSVG";
import StatesTable from "@/components/twins/StatesTable";
import CohortSurvivalPicker from "@/components/twins/CohortSurvivalPicker";
import FAQ from "@/components/FAQ";
import { STATES, twinsInStateAvg } from "@/lib/twinsStates";
import { INTL } from "@/lib/tfrInternational";
import {
  INDIA_POPULATION_2024,
  LAST_UPDATED,
  LEAPLINGS_WORLDWIDE,
  SITE_URL,
  UN_WORLD_POPULATION_2024,
  US_POPULATION_V2024,
} from "@/lib/constants";
import { formatApprox, parseTwinsParam } from "@/lib/twins";
import { buildTwinsMetadata } from "@/lib/seo";
import {
  articleTwins,
  breadcrumbList,
  faqPage,
  jsonLdGraph,
  webApplicationTwins,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ d?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildTwinsMetadata(sp);
}

const TITLE = "How Many People Share My Birthday?";
const DESCRIPTION =
  "About 22 million people worldwide and ~930,000 in the U.S. share your birthday — but it depends on your date. Find your birthday-twin count and the odds of meeting one.";
const PAGE_URL = `${SITE_URL}/birthday-twins`;

const FAQ_ITEMS = [
  {
    q: "How many people share my birthday?",
    a: "About 22 million worldwide and roughly 930,000 in the U.S. share your month and day — though the exact number depends on your date. Birthdays in the busy early-September stretch have more twins; December 25 has noticeably fewer; Feb 29 leaplings have only about 5 million worldwide.",
  },
  {
    q: "How many people were born on my exact birthday?",
    a: "About 9,900 a day in the U.S. (CDC/NCHS 2024 natality) and roughly 370,000 worldwide (UN). Those are your same-age birth-day twins — born not only on the same calendar date but in the same year.",
  },
  {
    q: "Does everyone have the same number of birthday twins?",
    a: "No. Busy dates (early September peaks around 24 million worldwide) have more twins than the average; low dates like Christmas (December 25) sit closer to 13 million; and February 29 leaplings have only about 5 million worldwide because the date occurs once every four years.",
  },
  {
    q: "What are the odds I'll meet someone with my birthday?",
    a: "You'd need about 253 people in a room for a 50% chance someone shares your exact birthday. But the famous birthday-paradox figure of 23 people for a 50.7% chance refers to any two people matching — not your birthday specifically.",
  },
  {
    q: "Who shares my birthday?",
    a: "This page estimates how many people do; we deliberately don't include a famous-birthdays list (that's not our angle). For the day-level rarity of your date among all 365 birthdays, see the rarity calculator on the home page.",
  },
];

export default async function BirthdayTwinsPage({
  searchParams,
}: {
  searchParams: Promise<{ d?: string | string[] }>;
}) {
  const sp = await searchParams;
  const rawD = Array.isArray(sp.d) ? sp.d[0] : sp.d;
  const initialBirthday = parseTwinsParam(rawD ?? null);

  const avgWorld = Math.round(UN_WORLD_POPULATION_2024 / 365.25);
  const avgUs = Math.round(US_POPULATION_V2024 / 365.25);

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Birthday Twins", url: PAGE_URL },
    ]),
    webApplicationTwins(),
    articleTwins({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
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
            <span aria-hidden>›</span> Birthday Twins
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Birthday Twins Estimator
            </p>
            <h1 className="mt-2 h1-hero">How Many People Share My Birthday?</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              Enter your birthday and we'll estimate how many of the
              world's 8.2 billion people share it — scaled honestly by
              your date's actual U.S. birth frequency, not a flat divide.
            </p>
          </div>
        </div>
      </section>

      <TwinsAnswerCapsule />

      <TwinsTool initialBirthday={initialBirthday} />

      {/* Body SVGs — only when no deep-link result is active (per the
          standing T1 rule: never render the same chart twice). */}
      {initialBirthday === null ? (
        <section className="container-page mt-12">
          <div className="mx-auto max-w-4xl">
            <TwinsScaleSVG />
          </div>
        </section>
      ) : null}

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="how-many">
            <h2 id="how-many" className="h2-section">
              How many share my birthday worldwide and in the U.S.?
            </h2>
            <p className="mt-3">
              A useful starting point: divide world population by the
              number of days in a year. With world population around{" "}
              <strong>{formatApprox(UN_WORLD_POPULATION_2024)}</strong>{" "}
              (U.N. World Population Prospects 2024 Revision, rising by
              roughly 75 million per year) and 365.25 days, you get
              about <strong>{formatApprox(avgWorld)}</strong> people on
              an average calendar date.
            </p>
            <p>
              The U.S. arithmetic is the same. With about{" "}
              <strong>{formatApprox(US_POPULATION_V2024)}</strong> people
              per recent U.S. Census Bureau estimates, an average date
              has roughly{" "}
              <strong>{formatApprox(avgUs)}</strong> birthday twins in
              the United States — close to a million.
            </p>
            <p>
              That flat "population divided by 365" is the back-of-an-
              envelope number. It's a fine ballpark but it isn't the
              best answer this page can give, because birthdays aren't
              evenly distributed across the year — and the rest of this
              page uses real U.S. birth records to adjust it.
            </p>
            <p>
              For international scale: per the <strong>{INTL.source.citation}</strong>,
              India and China each hold nearly{" "}
              <strong>{formatApprox(INDIA_POPULATION_2024)}</strong>{" "}
              people. Each one alone has roughly{" "}
              <strong>
                {formatApprox(Math.round(INDIA_POPULATION_2024 / 365.25))}
              </strong>{" "}
              people on an average calendar date — roughly four times the
              U.S. count for the same date. The U.S. at{" "}
              <strong>{formatApprox(US_POPULATION_V2024)}</strong>{" "}
              holds about{" "}
              <strong>
                {Math.round((US_POPULATION_V2024 / UN_WORLD_POPULATION_2024) * 100)}%
              </strong>{" "}
              of an average date's worldwide twins. UN states India and
              China at roughly 1.4 billion each at its published
              precision; the page never prints precision beyond what UN
              states directly.
            </p>
          </section>

          <section aria-labelledby="depends">
            <h2 id="depends" className="h2-section">
              Does it depend on my date?
            </h2>
            <p className="mt-3">
              Yes — meaningfully. U.S. births cluster in late summer and
              fall away on holidays and weekends. Across the 1994–2014
              series of 85 million U.S. births, an average September day
              recorded about 11,800 births while December 25 recorded
              only about 6,600. The same pattern persists across the
              decades; it isn't a one-off.
            </p>
            <p>
              So a better estimate scales the headline number by your
              date's actual relative frequency. A September 9 birthday
              comes in around{" "}
              <strong>{formatApprox(Math.round(avgWorld * 1.105))}</strong>{" "}
              worldwide — about 10% above an average date. A December 25
              birthday sits near{" "}
              <strong>{formatApprox(Math.round(avgWorld * 0.591))}</strong>
              , around 40% below.
            </p>
            <p>
              The tool above uses that adjustment automatically: the
              frequency multiplier comes from the same dataset that
              powers{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Birthday Rarity Calculator
              </Link>
              . The chart below shows the spread between the peak, an
              average date, and the lowest non-leap date.
            </p>
            {initialBirthday === null ? <DateComparisonSVG /> : null}
          </section>

          <section aria-labelledby="by-state">
            <h2 id="by-state" className="h2-section">
              Where in the U.S. — your birthday twins by state
            </h2>
            <p className="mt-3">
              The roughly{" "}
              <strong>{twinsInStateAvg(STATES.total).toLocaleString()}</strong>{" "}
              average-date U.S. count splits across the 50 states and
              DC by population. California holds the largest single
              share at about{" "}
              <strong>
                {twinsInStateAvg(
                  STATES.rows.find((r) => r.state === "California")!.pop
                ).toLocaleString()}
              </strong>{" "}
              birthday twins on the average date; Wyoming, the
              smallest by population, holds about{" "}
              <strong>
                {twinsInStateAvg(
                  STATES.rows.find((r) => r.state === "Wyoming")!.pop
                ).toLocaleString()}
              </strong>
              . The top five states by population (
              {STATES.top5.join(", ")}) hold about{" "}
              <strong>
                {Math.round(
                  (STATES.rows
                    .filter((r) => STATES.top5.includes(r.state))
                    .reduce((s, r) => s + r.pop, 0) /
                    STATES.total) *
                    100
                )}
                %
              </strong>{" "}
              of the national count between them.
            </p>
            <p>
              Source: U.S. Census Bureau, Vintage 2024 population
              estimates (POPESTIMATE2024, July 1, 2024). The full
              table below shows all 51 jurisdictions with their
              population and the average-date count. Multiply any row
              by your date's frequency multiplier from the tool above
              to personalize — September dates run about 10% above
              average, December 25 about 40% below.
            </p>
            <StatesTable className="mt-5" />
          </section>

          <section aria-labelledby="exact-day">
            <h2 id="exact-day" className="h2-section">
              How many were born on my exact day?
            </h2>
            <p className="mt-3">
              The "birthday twins" estimate counts everyone alive who
              shares your month and day. A tighter version counts only
              people born on your exact calendar date — same month, same
              day, same <em>year</em>. Those are your same-age
              birth-day twins.
            </p>
            <p>
              In the United States that's roughly{" "}
              <strong>9,900 per day</strong> (3,628,934 births in 2024
              ÷ 366 days, CDC/NCHS final). Worldwide it's roughly{" "}
              <strong>370,000 per day</strong> (about 134 million
              annual births per the U.N.). The two figures sit on{" "}
              <Link
                href="/birth-statistics"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Birth Statistics hub
              </Link>{" "}
              alongside the per-hour, per-minute, and per-second
              breakdowns.
            </p>
            <p>
              These are exact-day figures for the current year — they
              don't scale linearly with age. The 9,900-a-day for someone
              born in 2024 will be different from the figure that
              applied to someone born in 1985, when the U.S. recorded
              about 3.76 million births in a year.
            </p>
          </section>

          <section aria-labelledby="alive-today">
            <h2 id="alive-today" className="h2-section">
              How many of them are still alive today?
            </h2>
            <p className="mt-3">
              Some of your birthday twins were born in the same year
              you were. The 2023 SSA period life table tracks 100,000
              newborns of each sex through every age — applied to a
              birth year, it gives a population-average estimate of
              the original cohort that remains alive today. This is a
              demographic average for the U.S. Social Security area,
              not a personal prediction.
            </p>
            <p>
              The estimate uses a <em>period</em> basis, meaning it
              assumes today's mortality rates held throughout the
              cohort's lifespan. For older birth years that actually
              lived through declining U.S. mortality (the 1950s through
              the 2000s saw steady gains in life expectancy), the true
              survival is <strong>somewhat higher than this period
              estimate suggests</strong>. The period figure is a
              conservative approximation; the cohort reality is more
              favourable.
            </p>
            <CohortSurvivalPicker className="mt-5" />
            <p className="mt-6">
              The full survivor curve, with separate male and female
              lines, the sex-gap visualization, and milestone tables,
              lives on{" "}
              <Link
                href="/age-calculator"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Age Calculator
              </Link>
              . That page uses the same SSA 2023 source data this
              section reads from — no duplication, just different
              angles on the same vendored table.
            </p>
          </section>

          <section aria-labelledby="leap">
            <h2 id="leap" className="h2-section">
              Leap-day twins
            </h2>
            <p className="mt-3">
              If you were born on February 29, the calendar takes care
              of the rest: leaplings number only about{" "}
              <strong>{formatApprox(LEAPLINGS_WORLDWIDE)}</strong>{" "}
              worldwide — roughly a quarter of a typical date's count.
              The reason is calendar arithmetic, not biology. February
              29 occurs once every four years, so the population
              accumulating on that date is correspondingly smaller.
            </p>
            <p>
              We don't derive the leapling figure from the same
              date-frequency multiplier used for other dates because
              the multiplier would understate the effect. The 1-in-1,461
              calendar-occurrence rate dominates; the natural-
              distribution effect is a secondary correction. The{" "}
              <Link
                href="/leap-year"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Leap Year Calculator
              </Link>{" "}
              carries the full math and a live countdown to the next
              Feb 29.
            </p>
          </section>

          <section aria-labelledby="meet">
            <h2 id="meet" className="h2-section">
              Will I ever meet one?
            </h2>
            <p className="mt-3">
              Probably more often than feels rare. There are roughly{" "}
              <strong>{formatApprox(avgUs)}</strong> people in the U.S.
              with your birthday on an average date — enough that you
              almost certainly know a few without realising. The
              standard mathematical question, though, is how many
              people you need to <em>guarantee</em> a match: a 50%
              chance that someone in the room shares <em>your</em>{" "}
              birthday needs about <strong>253 people</strong>.
            </p>
            <p>
              That seems high until you compare it to the famous
              birthday paradox: in a room of just <strong>23 people</strong>,
              there's already a <strong>50.7% chance</strong> that some
              two people share <em>any</em> birthday — not yours
              specifically, but at least one match among everyone in
              the room. The 253-vs-23 gap is the same math under two
              different questions.
            </p>
            <p>
              The full curve, the simulator, and the cryptographic
              twist live on{" "}
              <Link
                href="/birthday-paradox"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Birthday Paradox page
              </Link>
              .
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
            Every number on this page is an <strong>estimate</strong>.
            The headline figure is world population (about 8.2 billion,
            U.N. World Population Prospects 2024 Revision, rising by
            roughly 75 million per year) divided by 365.25, then scaled
            by your date's actual U.S. birth frequency from{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the rarity dataset
            </Link>{" "}
            (FiveThirtyEight, CDC/NCHS + SSA, 1994–2014, CC BY 4.0).
          </p>
          <p className="mt-3 prose-body">
            The U.S. estimate uses about 342 million per recent Census
            Bureau estimates, scaled by the same multiplier. The exact-
            day-born figures come from CDC/NCHS final 2024 natality
            (3,628,934 births, ~9,900 per day) and the U.N. WPP
            (~370,000 per day worldwide). The leapling figure (~5 million)
            is a commonly cited estimate that we use directly rather than
            derive from the multiplier, because the 1-in-1,461 calendar
            rate dominates.
          </p>
          <p className="mt-3 prose-body">
            All the math lives in one file (
            <code>lib/twins.ts</code>): the page text, the result block,
            both SVGs, the per-result OG card, and the JSON-LD all read
            from there. We deliberately don't include celebrity or
            famous-birthday content — that's not our angle.
          </p>
          <p className="mt-3 text-sm text-ink-500">
            See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the source registry. Page last reviewed{" "}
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

      {/* Interlinks — the synthesis hub */}
      <section className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2-section">Related on BirthdayLab</h2>
          <p className="mt-3 prose-body">
            This page synthesises every other tool in the cluster. The
            day-level rarity behind the multiplier sits on{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Rarity Calculator
            </Link>
            . The full curve and the simulator for "the odds of two
            people matching" live on{" "}
            <Link
              href="/birthday-paradox"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Paradox page
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            For per-day, per-hour, per-second framing of U.S. and global
            births, see{" "}
            <Link
              href="/birth-statistics"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birth Statistics hub
            </Link>
            . The 12-month ranking is on{" "}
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
            ; and the Feb 29 / 1-in-1,461 math on{" "}
            <Link
              href="/leap-year"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Leap Year Calculator
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            For an exact-age + life-expectancy lens on a specific birth
            date, use{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Age Calculator
            </Link>
            ; for the generation a birth year maps to, see{" "}
            <Link
              href="/generation-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Generation Calculator
            </Link>
            ; for the live countdown to the next birthday,{" "}
            <Link
              href="/birthday-countdown"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Countdown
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
