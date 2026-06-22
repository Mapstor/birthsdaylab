import type { Metadata } from "next";
import Link from "next/link";
import BirthStatsAnswerCapsule from "@/components/birthstats/BirthStatsAnswerCapsule";
import LiveBirthsCounter from "@/components/birthstats/LiveBirthsCounter";
import PerUnitTimeChart from "@/components/birthstats/PerUnitTimeChart";
import GlobalRegionsChart from "@/components/birthstats/GlobalRegionsChart";
import USInContextChart from "@/components/birthstats/USInContextChart";
import FAQ from "@/components/FAQ";
import {
  BIRTH_STATS,
  usPerDay,
  usPerHour,
  usPerMinute,
  usSecondsPerBirth,
  worldDayMidpoint,
  worldYearMidpoint,
} from "@/lib/birthStats";
import { LAST_UPDATED, SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  articleBirthStats,
  breadcrumbList,
  datasetCdcNatality,
  datasetUnWpp,
  faqPage,
  jsonLdGraph,
} from "@/lib/schema";

const TITLE = "How Many Babies Are Born Each Day?";
const DESCRIPTION =
  "About 9,900 babies are born in the US each day and ~370,000 worldwide. See births per day, hour, minute, and year for 2024–2025, with US and global data.";
const PAGE_URL = `${SITE_URL}/birth-statistics`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/birth-statistics/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "How Many Babies Are Born Each Day? — BirthdayLab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ_ITEMS = [
  {
    q: "How many babies are born each day in the US?",
    a: "About 9,900 — 3,628,934 in 2024, which is roughly one birth every 8.7 seconds (CDC/NCHS, Data Brief No. 535).",
  },
  {
    q: "How many babies are born each day in the world?",
    a: "Roughly 360,000–385,000 — about four every second, totalling around 132–140 million a year (UN World Population Prospects, 2024 Revision).",
  },
  {
    q: "How many babies are born each year in the US?",
    a: "3,628,934 in 2024 (CDC final), and 3,606,400 in 2025 (CDC provisional, about 1 percent below 2024). The 2024 uptick of about 1 percent over 2023 did not hold into 2025.",
  },
  {
    q: "How many babies are born per minute or per second?",
    a: "Worldwide, about 250 per minute and around four every second. In the United States the figure is roughly seven per minute, or one every 8.7 seconds.",
  },
  {
    q: "Where are most of the world's babies born?",
    a: "Asia accounts for about 55 percent of global births, with Africa at about 31 percent and a fast-growing share. The remaining ≈14 percent is Europe, the Americas, and Oceania combined (UN WPP 2024 Revision).",
  },
];

export default function BirthStatisticsPage() {
  const us = BIRTH_STATS.us;
  const w = BIRTH_STATS.world;
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Birth Statistics", url: PAGE_URL },
    ]),
    articleBirthStats({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
    datasetCdcNatality(),
    datasetUnWpp(),
    faqPage(FAQ_ITEMS),
  ];

  const declinePct = Math.round(
    ((us.final2024 - us.provisional2025) / us.final2024) * 1000
  ) / 10;
  const belowPeakPct = Math.round(
    ((us.peakBirths - us.final2024) / us.peakBirths) * 100
  );

  return (
    <>
      <section className="container-page pt-10 sm:pt-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> Birth Statistics
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Birth Statistics
            </p>
            <h1 className="mt-2 h1-hero">
              How many babies are born each day?
            </h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              About <strong>9,900</strong> in the United States and around{" "}
              <strong>370,000</strong> worldwide. The hub for the natality
              cluster — CDC and UN figures, broken down by year, day, hour,
              minute, and second.
            </p>
          </div>
        </div>
      </section>

      <BirthStatsAnswerCapsule />

      <LiveBirthsCounter />

      {/* Lead chart */}
      <section className="container-page mt-10 sm:mt-14">
        <div className="mx-auto max-w-4xl card p-4 sm:p-6">
          <PerUnitTimeChart />
          <p className="mt-3 text-sm text-ink-500">
            The donut shows the one ratio that recurs at every time
            scale: the U.S. produces about 2.7 % of all births worldwide,
            from per-year totals down to per-second rates.
          </p>
        </div>
      </section>

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="each-day">
            <h2 id="each-day" className="h2-section">
              How many babies are born each day?
            </h2>
            <p className="mt-3">
              In the United States about{" "}
              <strong>{usPerDay().toLocaleString()}</strong> babies are
              born on an average day. That's roughly{" "}
              <strong>{usPerHour().toLocaleString()}</strong> an hour,{" "}
              <strong>{usPerMinute().toFixed(1)}</strong> a minute, and{" "}
              <strong>one every {usSecondsPerBirth().toFixed(1)} seconds</strong>.
            </p>
            <p>
              Worldwide the figure is closer to{" "}
              <strong>{worldDayMidpoint().toLocaleString()}</strong> a day —
              about <strong>{w.perHourApprox.toLocaleString()}</strong> an
              hour and around <strong>{w.perSecondApprox}</strong> every
              second. Said another way, in the time it took to read this
              sentence, roughly 30 more humans were born somewhere on
              Earth.
            </p>
            <p>
              These are averages, not constants. Day-to-day variation is
              substantial — weekdays peak above the average, weekends and
              holidays fall well below it. The mechanism is detailed on
              the{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                rarity calculator
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="each-year">
            <h2 id="each-year" className="h2-section">
              How many babies are born each year?
            </h2>
            <p className="mt-3">
              The United States recorded{" "}
              <strong>{us.final2024.toLocaleString()}</strong> births in
              2024 — the final CDC/NCHS count, up roughly 1 percent over
              2023. The general fertility rate was{" "}
              <strong>{us.fertilityRate2024}</strong> births per 1,000
              women aged 15–44 (CDC Data Brief No. 535).
            </p>
            <p>
              The 2024 uptick did not hold. Provisional 2025 data show{" "}
              <strong>{us.provisional2025.toLocaleString()}</strong> births,
              about {declinePct.toFixed(1)} percent below 2024 (CDC Vital
              Statistics Rapid Release No. 43). The longer-run picture
              starts earlier still: U.S. births peaked at{" "}
              <strong>{us.peakBirths.toLocaleString()}</strong> in 2007,
              leaving 2024 about <strong>{belowPeakPct}%</strong> below
              that peak.
            </p>
            <p>
              Globally, recent UN estimates put the figure at roughly{" "}
              <strong>{(w.yearLow / 1_000_000).toFixed(0)}–{(w.yearHigh / 1_000_000).toFixed(0)} million</strong>{" "}
              births per year, with <strong>≈140 million</strong> the most
              widely cited round-number convention rather than a precise
              estimate. The all-time global peak was around{" "}
              <strong>{(w.peakBirthsApprox / 1_000_000).toFixed(0)} million</strong>{" "}
              in {w.peakYear}, after which the total has been roughly
              stable to slowly declining.
            </p>
            <p>
              The annual <em>trend</em> is its own subject. The full
              multi-year U.S. series, the year-over-year rate of change,
              and the deeper "why" live on{" "}
              <Link
                href="/birth-rate-trends"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birth-Rate Trends
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="per-minute">
            <h2 id="per-minute" className="h2-section">
              Per minute, per second
            </h2>
            <p className="mt-3">
              The per-minute and per-second framings divide the totals by
              the calendar. In the United States that's about{" "}
              <strong>{usPerMinute().toFixed(1)}</strong> births a minute
              or one every <strong>{usSecondsPerBirth().toFixed(1)} seconds</strong>.
              Globally it's roughly <strong>{w.perMinuteApprox}</strong>{" "}
              per minute, or <strong>{w.perSecondApprox}</strong> every
              second.
            </p>
            <p>
              These rates aren't constant through the day. Modern
              obstetrics schedules a large share of U.S. births by
              induction or planned cesarean, which concentrates births
              into business hours on weekdays. Real-time arrivals are far
              less uniform than a simple division would suggest — see{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the rarity calculator
              </Link>{" "}
              and{" "}
              <Link
                href="/day-of-week-born"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Day of the Week Born
              </Link>{" "}
              for the day-of-week pattern.
            </p>
          </section>

          <section aria-labelledby="world-regions">
            <h2 id="world-regions" className="h2-section">
              Where the world's babies are born
            </h2>
            <p className="mt-3">
              Asia accounts for about{" "}
              <strong>{Math.round(w.asiaBirthsPct * 100)}%</strong> of
              global births, dominated by India and China. Africa is the
              next-largest share at about{" "}
              <strong>{Math.round(w.africaBirthsPct * 100)}%</strong> and
              still rising; together those two regions account for around
              86 percent of all births.
            </p>
            <GlobalRegionsChart />
            <p className="mt-4">
              The remaining{" "}
              <strong>≈{Math.round(w.restBirthsPct * 100)}%</strong> is
              Europe, the Americas, and Oceania combined — not a single
              region, just the residual when Asia and Africa are taken
              out.
            </p>
            <p>
              The spread between countries is dramatic. Niger sits near
              the top of the fertility distribution at a total fertility
              rate around <strong>{w.nigerTFR}</strong> births per woman;
              South Korea sits at the bottom near{" "}
              <strong>{w.southKoreaTFR}</strong>. The world average is
              roughly <strong>{w.totalFertilityRate}</strong> — just
              above the 2.1 replacement level (UN WPP 2024 Revision).
            </p>
          </section>

          <section aria-labelledby="average">
            <h2 id="average" className="h2-section">
              Why "per day" is only an average
            </h2>
            <p className="mt-3">
              Every per-day number on this page averages over a full year
              of variation. Scheduled inductions and cesareans push U.S.
              births onto weekdays and into daytime hours; weekends and
              federal holidays drop well below the average.
            </p>
            <p>
              The size of that effect — about 34 percent fewer births on
              an average weekend day than a weekday in U.S. data — is
              documented on the{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                rarity calculator
              </Link>{" "}
              and on{" "}
              <Link
                href="/day-of-week-born"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Day of the Week Born
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="by-age">
            <h2 id="by-age" className="h2-section">
              U.S. births by mother&apos;s age
            </h2>
            <p className="mt-3">
              The 2024 final report (<strong>{BIRTH_STATS.medical.citations.dataBrief535}</strong>)
              tracks age-specific birth rates by mother&apos;s age band.
              Across the three groupings the CDC reports, two move in
              opposite directions in a single year:
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table" aria-label="U.S. age-specific birth-rate change in 2024 by mother's age band">
                <caption className="sr-only">
                  Direction of change in 2024 U.S. age-specific birth
                  rates by mother&apos;s age band, per NCHS Data Brief
                  No. 535.
                </caption>
                <thead>
                  <tr>
                    <th>Age band</th>
                    <th>Direction in 2024</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>15 – 34</td>
                    <td>
                      <strong>{BIRTH_STATS.medical.byAge2024.directionUnder35}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>35 – 39</td>
                    <td>
                      <strong>{BIRTH_STATS.medical.byAge2024.direction35to39}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>40 – 44</td>
                    <td>
                      <strong>{BIRTH_STATS.medical.byAge2024.direction40to44}</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              The continued decline at 15-34 is the largest piece of
              this — U.S. teen birth rates remain at record lows. The
              continued rise at 40-44 is the smaller absolute share
              but the most consistent direction-of-travel signal in
              recent natality reports: later childbearing, year after
              year.
            </p>
            <p>
              The multi-decade arc — mean age at first birth has risen
              about six years over five decades — lives on{" "}
              <Link
                href="/birth-rate-trends"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birth-Rate Trends
              </Link>
              . This section is the 2024 snapshot only.
            </p>
          </section>

          <section aria-labelledby="cesarean">
            <h2 id="cesarean" className="h2-section">
              Cesarean delivery rate
            </h2>
            <p className="mt-3">
              The U.S. cesarean delivery rate was{" "}
              <strong>{BIRTH_STATS.medical.cesarean.rate2024}%</strong> in
              2024 ({BIRTH_STATS.medical.citations.dataBrief535}) — nearly
              a third of U.S. births delivered by C-section. The
              low-risk cesarean rate (the subset narrowed to first-time,
              full-term, singleton, head-down deliveries — a cleaner
              measure of practice patterns) was{" "}
              <strong>{BIRTH_STATS.medical.cesarean.rate2024LowRisk}%</strong>.
            </p>
            <p>
              <strong>Arc</strong>: the headline rate peaked at{" "}
              <strong>{BIRTH_STATS.medical.cesarean.rate2009Peak}% in 2009</strong>,
              declined modestly to a{" "}
              <strong>{BIRTH_STATS.medical.cesarean.rate2019Trough}% trough in 2019</strong>,
              and has risen nearly every year since 2020 to 2024&apos;s
              {" "}{BIRTH_STATS.medical.cesarean.rate2024}%. The 2009 peak is
              the same anchor referenced on{" "}
              <Link
                href="/day-of-week-born#gap-evolution"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Day of the Week Born&apos;s weekend-gap evolution section
              </Link>
              , where the rise in scheduled deliveries through the late
              2000s aligns with the widening weekday/weekend birth gap.
            </p>
            <p>
              The mechanism (scheduled cesareans concentrating into
              business-hour weekdays) is detailed on that page; this
              hub anchors the national headline rate and the precise
              peak / trough / current values that feed the
              alignment-not-causation framing there.
            </p>
          </section>

          <section aria-labelledby="preterm">
            <h2 id="preterm" className="h2-section">
              Preterm birth rate
            </h2>
            <p className="mt-3">
              <strong>{BIRTH_STATS.medical.preterm.rate2024}%</strong> of
              U.S. births in 2024 were preterm (delivery before 37
              weeks) — about one in ten newborns ({BIRTH_STATS.medical.citations.dataBrief535}).
            </p>
            <p>
              <strong>Arc</strong>: the rate fell from{" "}
              <strong>{BIRTH_STATS.medical.preterm.rate2007}% in 2007</strong> to a{" "}
              <strong>{BIRTH_STATS.medical.preterm.rate2014Trough}% trough in 2014</strong>,
              then rose to{" "}
              <strong>{BIRTH_STATS.medical.preterm.rate2019}% in 2019</strong>{" "}
              and peaked at{" "}
              <strong>{BIRTH_STATS.medical.preterm.rate2021Peak}% in 2021</strong>.
              It eased to{" "}
              <strong>{BIRTH_STATS.medical.preterm.rate2022}% in 2022</strong>{" "}
              and has been essentially unchanged through 2024 at{" "}
              {BIRTH_STATS.medical.preterm.rate2024}%.
            </p>
            <p>
              The shape is a precise one — trough in 2014, peak in
              2021, settled near the peak — not a flat "rose then
              elevated" line. Each anchor year is gated in{" "}
              <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
                scripts/check-birth-stats.ts
              </code>{" "}
              against {BIRTH_STATS.medical.citations.nvsr74_1} and{" "}
              {BIRTH_STATS.medical.citations.dataBrief535}, with the
              trough/peak ordering also asserted.
            </p>
          </section>

          <section aria-labelledby="twins-multiples">
            <h2 id="twins-multiples" className="h2-section">
              Twin and multiple births
            </h2>
            <p className="mt-3">
              The U.S. twin birth rate in{" "}
              <strong>{BIRTH_STATS.medical.twins.year}</strong> was{" "}
              <strong>{BIRTH_STATS.medical.twins.rate2023} per 1,000 births</strong>{" "}
              — about 3 in every 100 deliveries — and ran roughly{" "}
              {Math.abs(BIRTH_STATS.medical.twins.changeVs2022Pct)}%
              below the prior year ({BIRTH_STATS.medical.citations.nvsr74_1}).
            </p>
            <p>
              {BIRTH_STATS.medical.twins.year} is the latest year for
              which final NCHS data on multiple births is published; the
              2024 cycle didn&apos;t refresh the multiples release, so
              2023 stands as the current figure. The
              {" "}{BIRTH_STATS.medical.twins.year} year-label is gated
              against drift in the build script.
            </p>
            <p>
              For the population-share framing of &quot;twin&quot; in a
              different sense — people who share your exact birth date
              across the U.S. population — see{" "}
              <Link
                href="/birthday-twins"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birthday Twins
              </Link>
              . Both senses sit cleanly side-by-side: this section is
              about same-pregnancy multiples (an NCHS medical
              statistic); that page is about same-calendar-date
              population counts.
            </p>
          </section>

          <section aria-labelledby="us-in-context">
            <h2 id="us-in-context" className="h2-section">
              U.S. births in context
            </h2>
            <p className="mt-3">
              The two latest U.S. counts (2024 final, 2025 provisional)
              sit well below the country's all-time peak. The 2007 peak
              was <strong>{us.peakBirths.toLocaleString()}</strong>{" "}
              births — about <strong>{belowPeakPct}%</strong> above the
              2024 total.
            </p>
            <USInContextChart />
            <p className="mt-4">
              The full series and the demographic drivers (delayed
              childbearing, falling teen-birth rates, the post-2007
              recession effect, COVID-era movements) live on the trends
              page. The hub stops here.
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
            U.S. figures come from the CDC's National Center for Health
            Statistics (NCHS), the official source for U.S. births. The
            2024 final count is from{" "}
            <a
              href={us.briefs[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              NCHS Data Brief No. 535 (July 2025)
            </a>
            ; the 2025 provisional count from{" "}
            <a
              href={us.briefs[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Vital Statistics Rapid Release No. 43 (April 2026)
            </a>
            .
          </p>
          <p className="mt-3 prose-body">
            Global figures come from the United Nations'{" "}
            <a
              href={w.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              World Population Prospects, 2024 Revision
            </a>
            . We present the global total as a sourced range (132–140 M
            per year) rather than a single number, with ≈140 M flagged
            as the widely cited round-number convention.
          </p>
          <p className="mt-3 prose-body">
            Per-hour, per-minute, and per-second rates are derived from
            the published annual totals. The U.S. derivation uses 366
            days for 2024 (a leap year); the global per-second figure
            uses the published range midpoint. A build-time sanity gate
            cross-checks every derived figure against the dossier's
            anchors and refuses to ship if any drifts.
          </p>
          <p className="mt-3 prose-body">
            The hub stays summary by design. The multi-year U.S. series,
            year-over-year rate of change, and the downloadable CSV live
            on{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
            </Link>{" "}
            — the natality cluster's deep-dive spoke.
          </p>

          <div className="mt-6 rounded-xl bg-ink-50 border border-ink-100 p-4 sm:p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
              Sources
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-ink-800">
              <li>
                <strong>{us.attribution}</strong>{" "}
                NCHS Data Brief No. 535 (July 2025); Vital Statistics
                Rapid Release No. 43 (April 2026). U.S. Government public
                domain.
              </li>
              <li>
                <strong>{w.attribution}</strong>{" "}
                Free for use with citation per the{" "}
                <a
                  href={w.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  UN data terms of use
                </a>
                .
              </li>
            </ul>
          </div>

          <p className="mt-6 text-sm text-ink-500">
            See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the dataset registry and refresh cadence. Annual refresh
            when CDC and UN release new data. Page last reviewed{" "}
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
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Interlinks */}
      <section className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2-section">Related on BirthdayLab</h2>
          <p className="mt-3 prose-body">
            The headline "babies per day" is an average; the{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Rarity Calculator
            </Link>{" "}
            shows how much that average varies by calendar date — September 9
            is the U.S. peak, December 25 the lowest non-leap date.
          </p>
          <p className="mt-3 prose-body">
            For per-person calculations from a date of birth, see the{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Age Calculator
            </Link>
            ; for the probability that two people share a date, the{" "}
            <Link
              href="/birthday-paradox"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Paradox
            </Link>
            . The methodology and source registry live on the{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              methodology page
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            The deep-dive spoke is{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
            </Link>{" "}
            — the full 1909–2025 series and the "why".{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Born
            </Link>{" "}
            answers the personal weekday question and puts a single
            date into the U.S. weekday ranking.{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>{" "}
            ranks the 12 months and answers the two-senses "most common
            birth month" question (September per day; August by total
            count).{" "}
            <Link
              href="/birthday-twins"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Twins
            </Link>{" "}
            puts the per-date framing into population terms — about 22
            million people worldwide share an average birthday.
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
