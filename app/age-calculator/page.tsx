import type { Metadata } from "next";
import Link from "next/link";
import AgeAnswerCapsule from "@/components/age/AgeAnswerCapsule";
import AgeTool from "@/components/age/AgeTool";
import LifeExpectancyCurveSVG from "@/components/age/LifeExpectancyCurveSVG";
import AgeReckoningTimelineSVG from "@/components/age/AgeReckoningTimelineSVG";
import {
  type DateParts,
  formatISO,
  parseISODate,
  todayUTC,
} from "@/lib/age";
import { LIFE } from "@/lib/lifeExpectancy";
import { LAST_UPDATED, SITE_URL } from "@/lib/constants";
import { buildAgeMetadata } from "@/lib/seo";
import {
  articleAge,
  breadcrumbList,
  datasetSsa,
  faqPage,
  jsonLdGraph,
  webApplicationAge,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{
    dob?: string | string[];
    asOf?: string | string[];
  }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildAgeMetadata(sp);
}

const FAQ_ITEMS = [
  {
    q: "How is age calculated?",
    a: "Count the completed years, then the completed months, then the completed days, borrowing across the actual lengths of each calendar month. Total days divided by 365.25 drifts because months and years are different lengths — the borrow algorithm is the correct method and the one this tool uses.",
  },
  {
    q: "How many days old am I?",
    a: "The tool computes it exactly. The figure varies with how many leap days fell in your lifetime, so two people of the same year-month-day age can have different day counts depending on their birth years.",
  },
  {
    q: "What's the difference between Korean age and international age?",
    a: "International (chronological) age starts at 0 at birth and adds a year on each birthday. Traditional Korean age made you 1 at birth and added a year every January 1; counting age (close kin to Korean age) starts at 0 and adds each January 1. South Korea standardised on international age for official use on June 28, 2023.",
  },
  {
    q: "How long am I expected to live at my age?",
    a: "Per the SSA 2023 period life table, average remaining years rise as you age — about 18 more years for a 65-year-old man, about 20.7 for a 65-year-old woman. These are population averages for the U.S. Social Security area, not personal predictions.",
  },
  {
    q: "How are leap-year birthdays (February 29) counted?",
    a: "Leaplings age normally. Their calendar birthday lands only once every four years; whether February 28 or March 1 counts as the legal birthday in common years varies by jurisdiction.",
  },
];

export default async function AgeCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{
    dob?: string | string[];
    asOf?: string | string[];
  }>;
}) {
  const sp = await searchParams;
  const dobRaw = Array.isArray(sp.dob) ? sp.dob[0] : sp.dob;
  const asOfRaw = Array.isArray(sp.asOf) ? sp.asOf[0] : sp.asOf;
  const dob = parseISODate(dobRaw);
  const today = todayUTC();
  const asOf = parseISODate(asOfRaw) ?? today;

  // Future DOB → no initial result
  const dobNum = dob ? dob.year * 10000 + dob.month * 100 + dob.day : 0;
  const asOfNum = asOf.year * 10000 + asOf.month * 100 + asOf.day;
  const initialResult: {
    dob: DateParts;
    asOf: DateParts;
    emphasis: "both" | "male" | "female";
  } | null =
    dob && dobNum <= asOfNum
      ? { dob, asOf, emphasis: "both" }
      : null;

  const todayIso = formatISO(today);

  const pageUrl = `${SITE_URL}/age-calculator`;
  const title = "How Old Am I? Exact Age Calculator";
  const description =
    "Calculate your exact age in years, months, days, hours from your date of birth — plus days alive, the weekday you were born, and life expectancy at your age.";

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Age Calculator", url: pageUrl },
    ]),
    webApplicationAge(),
    datasetSsa(),
    articleAge({ title, description, url: pageUrl }),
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
            <span aria-hidden>›</span> Age Calculator
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Age Calculator
            </p>
            <h1 className="mt-2 h1-hero">How old am I?</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              Your <strong>exact age</strong> in years, months and days from
              your date of birth — plus days, hours and minutes alive, the
              weekday you were born, your generation, and life expectancy at
              your age.
            </p>
          </div>
        </div>
      </section>

      <AgeAnswerCapsule />

      <AgeTool initialResult={initialResult} defaultAsOf={todayIso} />

      {/* Editorial body */}
      <article
        id="explainer"
        className="container-page mt-20 sm:mt-24"
      >
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="how">
            <h2 id="how" className="h2-section">
              How is age calculated?
            </h2>
            <p className="mt-3">
              Exact age is computed by counting whole years from your date of
              birth to the target date, then whole months, then whole days —
              borrowing across the actual lengths of each calendar month
              where needed. That's it; no special magic. If the day-of-month
              hasn't been reached yet in the current month, one month gets
              borrowed back into the day-count, and the borrowed days are the
              real number of days in the previous calendar month — 28 or 29
              for February, 30 or 31 for the rest.
            </p>
            <p>
              The thing not to do is divide your total days alive by 365.25.
              It looks reasonable, and the answer drifts. Years aren't
              uniformly 365.25 days, months aren't uniformly 30.4375 days,
              and the small rounding errors compound. A person whose total
              days alive / 365.25 says "27.0001" can in fact be 27 years and
              one day, or 26 years 11 months and 30 days, depending on
              exactly when in their life the leap days fell.
            </p>
            <p>
              <strong>The leap-day edge case.</strong> Someone born February
              29 has a calendar birthday only once every four years. They
              age normally — the year-month-day arithmetic above still works
              — and on March 1 of a non-leap year, the calculator (and most
              legal systems) treats them as having just turned a year older.
              Whether the legal birthday in common years is February 28 or
              March 1 varies by jurisdiction; we don't pick a side here.
            </p>
          </section>

          <section aria-labelledby="reckoning">
            <h2 id="reckoning" className="h2-section">
              Other ways of counting age
            </h2>
            <p className="mt-3">
              The "chronological" age this calculator computes is the
              international convention — you're born at age 0 and the
              counter ticks up on each birthday. It isn't the only way
              cultures have measured age. Two East Asian systems are worth
              knowing about, because the question "how old are you?" used to
              give a different answer in Korea, Japan, China, Vietnam and
              elsewhere — and in some social contexts still does.
            </p>
            <p>
              In <strong>traditional Korean age</strong>, you're 1 at birth
              and gain a year every January 1, not on your birthday. In{" "}
              <strong>counting age</strong>, you're 0 at birth but still gain
              a year every January 1. So a person born in late December
              becomes 2 by Korean age within their first ten days, and 1 by
              counting age — the same person who is still 0 by international
              age.
            </p>
            <AgeReckoningTimelineSVG />
            <p className="mt-4">
              A worked example, drawn from contemporaneous news reporting:
              someone born in December 2000 was, in late 2022,{" "}
              <strong>22</strong> by international age,{" "}
              <strong>23</strong> by counting age and{" "}
              <strong>24</strong> by traditional Korean age. South Korea was
              the last East Asian country still using the traditional system
              in official contexts; on <strong>June 28, 2023</strong>, a law
              passed in December 2022 took effect and standardised the
              country on international age for judicial and administrative
              purposes (reported by CNN, BBC and CBS News at the time). The
              traditional system remains common socially.
            </p>
          </section>

          <section aria-labelledby="statistical">
            <h2 id="statistical" className="h2-section">
              What does your age mean statistically?
            </h2>
            <p className="mt-3">
              The U.S. Social Security Administration publishes a{" "}
              <em>period</em> life table each year — a table of average
              remaining years of life by exact age and sex, computed as if
              the current year's mortality rates held for life. It's the
              cleanest population-level answer to "how long is someone my
              age likely to live for, on average?" — and a population
              average is precisely what it is, never a personal prediction.
            </p>
            {/* Body LE curve only when no deep-link result is active. The
                result block carries the marked version when one is — showing
                both is redundant. */}
            {!initialResult && (
              <LifeExpectancyCurveSVG
                ariaDescription="Life expectancy by age, U.S., 2023. The men's line starts at about 76 and the women's at about 81; both fall through middle age and converge in the high 80s and 90s. The lines do not reach zero; remaining years is always a positive number."
              />
            )}
            <p className="mt-4">
              The curve falls — but it falls slower than the calendar
              advances. That's the counter-intuitive fact at the heart of
              this whole section. A baby boy born in 2023 averages 75.79
              more years of life.
            </p>
            <p>
              A 65-year-old man averages 18.12 more years — a projected
              total of about 83, well past the 75.8 figure quoted at birth.
              The "at birth" figure is dragged down by everyone who didn't
              make it to 65; the "at 65" figure isn't. Older ages condition
              on the survival you already have.
            </p>
            <p>
              Survival to a given age tells the same story from the other
              side. About <strong>{Math.round(LIFE.survival.age65.malePct)}%</strong> of
              men and{" "}
              <strong>{Math.round(LIFE.survival.age65.femalePct)}%</strong>{" "}
              of women born in 2023 are projected to reach 65 (per 100,000
              born: {LIFE.rows[65].maleSurv.toLocaleString()} and{" "}
              {LIFE.rows[65].femaleSurv.toLocaleString()} respectively).
              About <strong>{Math.round(LIFE.survival.age90.malePct)}%</strong>{" "}
              of men and{" "}
              <strong>{Math.round(LIFE.survival.age90.femalePct)}%</strong>{" "}
              of women are projected to reach 90 (
              {LIFE.rows[90].maleSurv.toLocaleString()} and{" "}
              {LIFE.rows[90].femaleSurv.toLocaleString()} per 100,000).
            </p>
            <p>
              These are population averages on a 2023 mortality basis. They
              describe a cohort, not you.
            </p>
          </section>

          <section aria-labelledby="units">
            <h2 id="units" className="h2-section">
              How many days, hours, minutes have you been alive?
            </h2>
            <p className="mt-3">
              Days, weeks, hours, minutes are direct conversions of total
              days from your date of birth to the target date. The result
              card breaks them all out from your calculated age. There is a
              wrinkle: total days alive depends on how many February 29s your
              lifetime has covered, so a person two months younger than you
              can have a noticeably different "days alive" count if a leap
              day falls between you.
            </p>
            <p>
              Our day count is midnight-to-midnight (UTC), so it doesn't
              account for the hour you were actually born, daylight-saving
              transitions, or your local timezone. Those would change the
              hour and minute totals at the margin; the day count is
              correct.
            </p>
            <p className="text-sm text-ink-500">
              One honest sentence on the dog-years rule: it's a folk
              heuristic, not a calculation — there's no widely-accepted
              age-conversion formula, and we don't build one here.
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
            Age arithmetic is computed in the browser by the year-month-day
            borrow algorithm described above — no server round-trip, no
            third-party API. "As of" defaults to today in UTC; if your
            local timezone is behind UTC, the computed age may differ by one
            day for a few hours around local midnight on your birthday. The
            methodology trade-off is explicit: a fully server-renderable
            result for crawlers and AI extractors, at the cost of that
            edge-case precision.
          </p>
          <p className="mt-3 prose-body">
            Life-expectancy figures are looked up from the U.S. Social
            Security Administration's <strong>2023 period life table</strong>{" "}
            (published in the 2026 Trustees Report and vendored into the
            site under U.S. Government public-domain release). The build
            runs a sanity gate against the dossier-verified anchors —
            ages 0, 18, 30, 40, 50, 65 and 80 plus survivors at 65 and 90 —
            and refuses to ship if any drifts beyond ±0.1 years on a life
            expectancy or ±0.1% on a survivor count. As of this page's last
            review, every anchor matches the SSA source to better than
            ±0.05.
          </p>
          <p className="mt-3 prose-body">
            The life table is a <strong>period</strong> table, not a cohort
            table — it tells you what would happen to a hypothetical group
            of newborns if 2023 mortality held all the way through their
            lives. Real cohorts experience changing mortality; actual
            outcomes for any individual depend on their health, behaviours,
            geography, era and luck. The figures on this page are
            population averages, not personal predictions, and we frame them
            that way everywhere they appear.
          </p>

          <div className="mt-6 rounded-xl bg-ink-50 border border-ink-100 p-4 sm:p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
              Sources
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-ink-800">
              <li>
                <strong>U.S. life expectancy by age, 2023 — </strong>
                <a
                  href="https://www.ssa.gov/oact/STATS/table4c6.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  SSA Period Life Table (2026 Trustees Report)
                </a>
                . U.S. Government public domain.
              </li>
              <li>
                <strong>South Korea standard age law — </strong>
                effective June 28, 2023; reported at the time by{" "}
                <a
                  href="https://www.cnn.com/2023/06/27/asia/south-korea-age-system-international-intl-hnk/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  CNN
                </a>
                ,{" "}
                <a
                  href="https://www.bbc.com/news/world-asia-63875021"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  BBC
                </a>{" "}
                and CBS News.
              </li>
              <li>
                <strong>Generation ranges — </strong>
                Pew Research Center (Silent through Gen Z) and McCrindle
                Research (Gen Alpha and Beta). Different sources use slightly
                different cutoffs; we surface the source on each result.
              </li>
            </ul>
            <p className="mt-4 text-xs text-ink-500">
              Required attribution: Life-expectancy figures: SSA Period Life
              Table, 2023 (2026 Trustees Report).
            </p>
          </div>

          <p className="mt-6 text-sm text-ink-500">
            See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the dataset registry and refresh cadence. Page last reviewed{" "}
            <time
              dateTime={LAST_UPDATED}
              className="font-medium text-ink-700"
            >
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
          <div className="mt-6 divide-y divide-ink-100 border-y border-ink-100">
            {FAQ_ITEMS.map((it) => (
              <details key={it.q} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-lg font-semibold text-ink-950">
                  <span>{it.q}</span>
                  <span
                    aria-hidden
                    className="mt-1 inline-block w-5 h-5 shrink-0 rounded-full bg-ink-100 text-ink-700 text-sm leading-5 text-center group-open:bg-accent group-open:text-white"
                  >
                    ?
                  </span>
                </summary>
                <div className="mt-3 prose-body">
                  <p>{it.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Interlinks */}
      <section className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2-section">Related on BirthdayLab</h2>
          <p className="mt-3 prose-body">
            Find out{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              how rare your specific birthday is in the U.S.
            </Link>
            , read the{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              methodology
            </Link>{" "}
            for sources and refresh cadence. The{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Calculator
            </Link>{" "}
            answers the weekday question with the surrounding U.S.
            data, and{" "}
            <Link
              href="/leap-year"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Leap Year Calculator
            </Link>{" "}
            handles the Feb 29 / leapling angle (1-in-1,461, the
            century-rule twist, a live countdown to the next leap day),
            and{" "}
            <Link
              href="/generation-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Generation Calculator
            </Link>{" "}
            maps any birth year to its generation (Pew Research ranges
            plus McCrindle's Gen Alpha and Beta, with the 2010–2012
            overlap shown), and{" "}
            <Link
              href="/birthday-countdown"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Countdown
            </Link>{" "}
            ticks down to your next birthday live, with the weekday and
            the age you'll turn.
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
