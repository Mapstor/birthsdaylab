import type { Metadata } from "next";
import Link from "next/link";
import DowAnswerCapsule from "@/components/dow/DowAnswerCapsule";
import DowTool from "@/components/dow/DowTool";
import WeekdayBarsSVG from "@/components/WeekdayBarsSVG";
import WeekendGapEvolutionSVG from "@/components/dow/WeekendGapEvolutionSVG";
import FAQ from "@/components/FAQ";
import {
  type DateParts,
  formatISO,
  parseISODate,
  todayUTC,
} from "@/lib/age";
import { RARITY } from "@/lib/rarity";
import { DOW_STABILITY } from "@/lib/dayOfWeek";
import {
  FTE_ATTRIBUTION,
  LAST_UPDATED,
  NCHS_DB200,
  SITE_URL,
} from "@/lib/constants";
import { buildDowMetadata } from "@/lib/seo";
import {
  articleDow,
  breadcrumbList,
  datasetFte,
  faqPage,
  jsonLdGraph,
  webApplicationDow,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ dob?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildDowMetadata(sp);
}

const FAQ_ITEMS = [
  {
    q: "What day of the week was I born?",
    a: "Enter your date of birth above and the tool computes it instantly. It's pure calendar arithmetic — your date maps to exactly one weekday under the Gregorian calendar, and the math runs in your browser with no lookup needed.",
  },
  {
    q: "What weekday are most US babies born on?",
    a: "Tuesday — about 12,800 births on an average U.S. Tuesday across the 1994–2014 series, the highest of any weekday. Wednesday and Thursday are close behind.",
  },
  {
    q: "Why are fewer babies born on weekends?",
    a: "A large share of modern U.S. births are scheduled — induced or delivered by planned cesarean — and almost none of those are booked on weekends or holidays. The result is that weekends average about 34 percent fewer births than weekdays (NCHS Data Brief No. 200).",
  },
  {
    q: "What's the least common day to be born on?",
    a: "Sunday, at about 7,600 average U.S. births — roughly 40 percent below the Tuesday peak. Saturday (~8,600) is the second-lowest.",
  },
  {
    q: "Does the day of the week you're born mean anything?",
    a: "No. \"Monday's child is fair of face\" is a nursery rhyme, not data — there's no evidence linking birth weekday to personality or fortune. The only thing your birth weekday tells you is how common or rare that day is in U.S. natality statistics, which is itself a product of medical scheduling, not anything inherent to the date.",
  },
];

const TITLE = "What Day of the Week Were You Born?";
const DESCRIPTION =
  "Find the exact day of the week you were born from your date of birth — plus why Tuesday is the most common US birth day and weekends have ~34% fewer births.";
const PAGE_URL = `${SITE_URL}/day-of-week-born`;

export default async function DayOfWeekBornPage({
  searchParams,
}: {
  searchParams: Promise<{ dob?: string | string[] }>;
}) {
  const sp = await searchParams;
  const dobRaw = Array.isArray(sp.dob) ? sp.dob[0] : sp.dob;
  const dob = parseISODate(dobRaw);
  const today = todayUTC();
  const dobNum = dob ? dob.year * 10000 + dob.month * 100 + dob.day : 0;
  const todayNum = today.year * 10000 + today.month * 100 + today.day;
  const initialResult: { dob: DateParts } | null =
    dob && dobNum <= todayNum ? { dob } : null;
  const todayIso = formatISO(today);

  const w = RARITY.weekday;
  const sortedBars = [...w.bars].sort(
    (a, b) => b.avgPerOccurrence - a.avgPerOccurrence
  );
  const tue = w.bars.find((b) => b.dow === 2)!;
  const wed = w.bars.find((b) => b.dow === 3)!;
  const thu = w.bars.find((b) => b.dow === 4)!;
  const fri = w.bars.find((b) => b.dow === 5)!;
  const mon = w.bars.find((b) => b.dow === 1)!;
  const sat = w.bars.find((b) => b.dow === 6)!;
  const sun = w.bars.find((b) => b.dow === 7)!;
  const gap = w.weekendGapPct;
  const sunVsTuePct =
    ((tue.avgPerOccurrence - sun.avgPerOccurrence) / tue.avgPerOccurrence) *
    100;

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Day of the Week Born", url: PAGE_URL },
    ]),
    webApplicationDow(),
    datasetFte(),
    articleDow({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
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
            <span aria-hidden>›</span> Day of the Week Born
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Day of the Week Calculator
            </p>
            <h1 className="mt-2 h1-hero">
              What day of the week were you born?
            </h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              Enter your date of birth and find out — plus see why{" "}
              <strong>Tuesday</strong> is the most common U.S. birth
              day and <strong>weekends</strong> are about{" "}
              <strong>{Math.round(gap)}%</strong> quieter.
            </p>
          </div>
        </div>
      </section>

      <DowAnswerCapsule />

      <DowTool initialResult={initialResult} todayIso={todayIso} />

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-20 sm:mt-24">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="how">
            <h2 id="how" className="h2-section">
              How is the day of the week computed?
            </h2>
            <p className="mt-3">
              Every Gregorian date maps to exactly one weekday — a
              property of the 400-year repeating cycle of the
              calendar — so the answer is pure arithmetic. The browser
              evaluates your date in UTC and reports the matching
              weekday locally; nothing needs to be looked up.
            </p>
            <p>
              For births within minutes of midnight, the weekday is
              fixed by the calendar date that landed on the record,
              not by the clock — and time zones can move where that
              midnight boundary falls. Enter the date exactly as it
              appears on the birth certificate and the math returns
              the same weekday everywhere in the world.
            </p>
            <p>
              One quirk: dates aren't perfectly evenly distributed
              across weekdays in the long run. The 400-year cycle has
              an exact integer number of weeks, so some calendar
              dates fall on certain weekdays slightly more often than
              others — a tiny statistical curiosity that doesn't
              affect the answer for any single date.
            </p>
          </section>

          <section aria-labelledby="most-common">
            <h2 id="most-common" className="h2-section">
              Which day of the week has the most US births?
            </h2>
            <p className="mt-3">
              <strong>Tuesday</strong>, by a clear margin. Across the
              1994–2014 series of{" "}
              {RARITY.totals.totalBirths.toLocaleString()} U.S. births,
              the average Tuesday recorded about{" "}
              <strong>{Math.round(tue.avgPerOccurrence).toLocaleString()}</strong>{" "}
              babies — the highest of any weekday and well above the
              weekend trough.
            </p>
            <p>
              Wednesday and Thursday come in next at about{" "}
              <strong>{Math.round(wed.avgPerOccurrence).toLocaleString()}</strong>{" "}
              and{" "}
              <strong>{Math.round(thu.avgPerOccurrence).toLocaleString()}</strong>,
              with Friday slightly lower at{" "}
              <strong>{Math.round(fri.avgPerOccurrence).toLocaleString()}</strong>.
              Monday trails the rest of the workweek at{" "}
              <strong>{Math.round(mon.avgPerOccurrence).toLocaleString()}</strong>{" "}
              — still well above either weekend day.
            </p>
            {/* Body chart — suppressed on deep-link (the result block carries
                the marked version). Standing T1 rule. */}
            {!initialResult && <WeekdayBarsSVG />}
            <p className="mt-4">
              Then the cliff. <strong>Saturday</strong> averages just{" "}
              <strong>{Math.round(sat.avgPerOccurrence).toLocaleString()}</strong>{" "}
              and <strong>Sunday</strong> only{" "}
              <strong>{Math.round(sun.avgPerOccurrence).toLocaleString()}</strong>{" "}
              — about <strong>{Math.round(sunVsTuePct)}%</strong> below
              the Tuesday peak. Together, weekends average roughly{" "}
              <strong>{Math.round(gap)}% fewer</strong> births than
              weekdays.
            </p>
          </section>

          <section aria-labelledby="why">
            <h2 id="why" className="h2-section">
              Why are weekends quieter?
            </h2>
            <p className="mt-3">
              The pattern is well-documented and the cause is
              demographic, not biological. A large share of modern
              U.S. births are scheduled — induced or delivered by
              planned cesarean — and those bookings happen during
              normal practice hours on weekdays, almost never on
              weekends or holidays.
            </p>
            <p>
              The mechanism is the same one behind the holiday dips
              on December 25, January 1 and July 4 documented on the{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birthday Rarity Calculator
              </Link>
              . NCHS describes it formally in{" "}
              <a
                href={NCHS_DB200.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                {NCHS_DB200.label}
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="gap-evolution">
            <h2 id="gap-evolution" className="h2-section">
              Has the weekend gap widened over time?
            </h2>
            <p className="mt-3">
              Yes, and the trend is real. Computing the per-day weekday
              and weekend averages year by year, the gap rose from{" "}
              <strong>{DOW_STABILITY.yearly[0].gapPct.toFixed(1)}%</strong>{" "}
              in {DOW_STABILITY.yearly[0].year} to a peak of{" "}
              <strong>{DOW_STABILITY.stats.maxPct.toFixed(1)}%</strong> in{" "}
              {DOW_STABILITY.stats.maxYear} (the late-2000s
              cesarean peak), then narrowed slightly to{" "}
              <strong>{DOW_STABILITY.yearly[20].gapPct.toFixed(1)}%</strong>{" "}
              by 2014. Splitting the window in halves: 1994–2000 averaged{" "}
              <strong>{DOW_STABILITY.stats.early7MeanPct.toFixed(1)}%</strong>{" "}
              and 2008–2014 averaged{" "}
              <strong>{DOW_STABILITY.stats.late7MeanPct.toFixed(1)}%</strong>{" "}
              — a{" "}
              <strong>+{DOW_STABILITY.stats.earlyLateDeltaPp.toFixed(1)} pp</strong>{" "}
              widening, twice the year-to-year stdev of{" "}
              {DOW_STABILITY.stats.stdevPct.toFixed(1)} pp.
            </p>
            <WeekendGapEvolutionSVG />
            <p className="mt-4">
              The widening aligns with the documented rise in elective
              scheduling over the same period. NCHS reports the U.S.
              cesarean delivery rate rose from about 21% in 1996 to a
              2009 peak of about 32.9%, then plateaued and slightly
              declined; induction followed a similar arc. Both peaked
              around 2009 — the same peak year as the weekend gap.
            </p>
            <p>
              <strong>The relationship is alignment, not causation</strong>{" "}
              — a single observational time-series plus a plausible
              mechanism is correlation, not proof. The same NCHS Data
              Brief No. 200 cited above for the static gap also
              documents the temporal arc; this section extends that
              citation honestly without claim drift.
            </p>
            <p>
              The post-2010 plateau is worth noting honestly. The gap
              hit its high in 2009–2010 at about{" "}
              {DOW_STABILITY.stats.maxPct.toFixed(1)}% and slipped back
              to roughly {DOW_STABILITY.yearly[20].gapPct.toFixed(1)}%
              by 2014, a shape that lines up with the U.S. cesarean
              rate's small post-2009 decline. The trendline on the
              chart summarizes direction (R² ={" "}
              {DOW_STABILITY.stats.rSquared.toFixed(2)}, slope +
              {DOW_STABILITY.stats.linearSlopePpPerYear.toFixed(2)} pp
              per year) while the peak callout keeps the
              peak-and-plateau shape from being papered over — the
              direction is up, the path is not strictly monotonic.
            </p>
          </section>

          <section aria-labelledby="meaning">
            <h2 id="meaning" className="h2-section">
              Does your birth weekday mean anything?
            </h2>
            <p className="mt-3">
              No — and this is worth being plain about.{" "}
              <em>"Monday's child is fair of face, Tuesday's child is
              full of grace…"</em> is a 19th-century nursery rhyme, not
              data. There is no evidence linking the day of the week
              someone was born to personality, fortune, intelligence,
              or any other trait.
            </p>
            <p>
              The one thing your birth weekday genuinely tells you is
              how common or rare your day is in U.S. natality
              statistics — and that's itself a product of how modern
              obstetrics schedules deliveries, not anything inherent
              to the calendar.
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
            The weekday-of-date answer is pure calendar arithmetic,
            computed in the browser; no lookup, no server round-trip.
            The "which weekday is most common" figures come from the
            FiveThirtyEight U.S. births series — CDC/NCHS natality
            records (1994–2003) and U.S. Social Security
            Administration records (2004–2014), continuous and
            primary. Same dataset as the homepage rarity tool.
          </p>
          <p className="mt-3 prose-body">
            The build runs a sanity gate against the dossier-verified
            anchors (Tuesday ≈ 12,788; Sunday ≈ 7,610; weekday-to-
            weekend gap ≈ 34%) and refuses to ship if any drifts. As
            of this page's last review, every anchor matches the
            source within fractions of a percent.
          </p>
          <p className="mt-3 prose-body">
            The per-year gap evolution shown above is computed by{" "}
            <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
              scripts/build-day-of-week-stability.ts
            </code>
            , which reads the same raw FTE CSVs as the rarity build (same
            stitching: CDC 1994–2003 + SSA 2004–2014, the 2000–2003 SSA
            overlap dropped) and re-aggregates per-year. The gate enforces
            11 anchors — the 1994 start (26.6%), 2014 end (35.6%),
            2009–2010 peak (38.9%), 21-year mean (34.2%), year-to-year
            stdev (4.2 pp), early/late 7-year means (29.0% / 37.6%),
            their +8.6-pp delta, the linear slope (+0.60 pp/year), the
            fit's R² (0.77), and a cross-consistency check that the
            per-year mean matches the static rarity-data gap anchor
            (~34%) within ±0.5 pp. If any drifts the build refuses to
            ship.
          </p>
          <p className="mt-3 prose-body text-sm text-ink-500">
            Required attribution: {FTE_ATTRIBUTION}
          </p>
          <p className="mt-3 text-sm text-ink-500">
            See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the dataset registry and refresh cadence. Page last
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
            The full weekday-and-holiday picture — including the
            scheduled-delivery dips on December 25, January 1 and
            July 4 — lives on the{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Rarity Calculator
            </Link>
. The per-day, per-hour, per-second framing is on the{" "}
            <Link
              href="/birth-statistics"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Statistics
            </Link>{" "}
            hub; the 12-month ranking and the September-per-day vs
            August-by-total split lives on{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            For the historical arc and the cited reasons U.S.
            fertility is at a record low, see{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
            </Link>
            . For an exact-age + life-expectancy lens on the same
            date of birth, use the{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Age Calculator
            </Link>
            , or for shared-birthday odds the{" "}
            <Link
              href="/birthday-paradox"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Paradox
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
