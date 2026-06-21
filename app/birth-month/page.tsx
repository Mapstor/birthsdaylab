import Link from "next/link";
import MonthAnswerCapsule from "@/components/month/MonthAnswerCapsule";
import MonthRankBarsSVG from "@/components/month/MonthRankBarsSVG";
import MonthRankingTable from "@/components/month/MonthRankingTable";
import SeasonalCurveSVG from "@/components/month/SeasonalCurveSVG";
import YearlyPremiumSVG from "@/components/month/YearlyPremiumSVG";
import FAQ from "@/components/FAQ";
import { RARITY } from "@/lib/rarity";
import { STABILITY, conceptionRanking } from "@/lib/birthMonth";
import {
  CC_BY_4_URL,
  FTE_ATTRIBUTION,
  FTE_REPO_URL,
  LAST_UPDATED,
  SITE_URL,
} from "@/lib/constants";
import { buildBirthMonthMetadata } from "@/lib/seo";
import {
  articleBirthMonth,
  breadcrumbList,
  datasetBirthsByMonth,
  faqPage,
  jsonLdGraph,
} from "@/lib/schema";

export const metadata = buildBirthMonthMetadata();

const TITLE = "The Most Common Birth Month (US Data)";
const DESCRIPTION =
  "September is the most common month to be born per day; August has the most births overall. The full 12-month US ranking and why late summer peaks — from 85M births, 1994–2014.";
const PAGE_URL = `${SITE_URL}/birth-month`;

const FAQ_ITEMS = [
  {
    q: "What is the most common birth month?",
    a: "September, by births per day — about 11,764 babies on an average September day in the U.S., the highest of any month. By total count, August edges ahead because it has 31 days and a near-top daily rate.",
  },
  {
    q: "What is the least common birth month?",
    a: "January has the fewest births per day (about 10,678). February has the fewest in total — but only because it's the shortest month; its per-day rate is mid-pack at about 10,940.",
  },
  {
    q: "Why are so many babies born in late summer?",
    a: "The seasonal peak is real and persistent. The most widely cited explanation is conception around the winter-holiday period roughly nine months earlier — a tidy story that lines up with the calendar, but one that's an explanation rather than a proven cause.",
  },
  {
    q: "Are most birthdays in September?",
    a: "September has the highest daily birth rate of any month, and September 9 is the single most common birthday in the U.S. — 17 of the 30 most common birthdays fall in September.",
  },
  {
    q: "What are the most popular birth months in order?",
    a: "By average births per day: September, August, July, June, October, May, December, March, February, November, April, January. By total share of all births: August, July, September, March, October, May, December, June, January, November, April, February.",
  },
];

export default function BirthMonthPage() {
  const months = RARITY.monthly;
  const sep = months.find((m) => m.month === 9)!;
  const aug = months.find((m) => m.month === 8)!;
  const jul = months.find((m) => m.month === 7)!;
  const jan = months.find((m) => m.month === 1)!;
  const feb = months.find((m) => m.month === 2)!;
  const totalBirths = RARITY.totals.totalBirths;
  const sepVsJanPct =
    ((sep.avgPerDay - jan.avgPerDay) / jan.avgPerDay) * 100;

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Birth Statistics", url: `${SITE_URL}/birth-statistics` },
      { name: "Birth Month", url: PAGE_URL },
    ]),
    articleBirthMonth({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
    datasetBirthsByMonth(),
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
            <span aria-hidden>›</span>{" "}
            <Link href="/birth-statistics" className="hover:text-ink-900">
              Birth Statistics
            </Link>{" "}
            <span aria-hidden>›</span> Birth Month
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Birth Statistics · Birth Month
            </p>
            <h1 className="mt-2 h1-hero">The Most Common Birth Month</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              September leads on births per day; August leads by total count
              because it has 31 days. Both answers are right — they measure
              different things.
            </p>
          </div>
        </div>
      </section>

      <MonthAnswerCapsule />

      <section className="container-page mt-12 sm:mt-16">
        <div className="mx-auto max-w-4xl">
          <MonthRankBarsSVG />
        </div>
      </section>

      <section className="container-page mt-10">
        <div className="mx-auto max-w-3xl">
          <MonthRankingTable />
          <p className="mt-3 text-sm text-ink-600 prose-body">
            The chart's interactive toggle re-ranks by total share; the table
            keeps both columns visible side by side so the dual measure stays
            legible without flipping anything. September leads on per-day;
            August leads on total. Every figure here is sanity-gated at build
            against the dossier's anchors — if the data and the anchors
            disagree, the build refuses to ship.
          </p>
        </div>
      </section>

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="most-per-day">
            <h2 id="most-per-day" className="h2-section">
              Which month has the most US births per day?
            </h2>
            <p className="mt-3">
              <strong>September</strong>, by a clear margin. Across the
              1994–2014 series of{" "}
              {totalBirths.toLocaleString()} U.S. births, an average
              September day produced about{" "}
              <strong>{Math.round(sep.avgPerDay).toLocaleString()}</strong>{" "}
              babies — the highest of any month. August (
              <strong>{Math.round(aug.avgPerDay).toLocaleString()}</strong>)
              and July (
              <strong>{Math.round(jul.avgPerDay).toLocaleString()}</strong>)
              are next, with the rest of the year clustering below.
            </p>
            <p>
              The gap matters: September is about{" "}
              <strong>{Math.round(sepVsJanPct)}% higher</strong> per day than
              the January floor (
              <strong>{Math.round(jan.avgPerDay).toLocaleString()}</strong>{" "}
              per day). The whole Jul–Sep block sits above 11,500/day, and
              everything from October through May sits between roughly
              10,800 and 11,200 — a calm middle.
            </p>
            <p>
              This per-day measure is the fair answer to "which month is the
              most common to be born in?" — it isolates the rate from the
              calendar artifact of month length. The single most common day
              of the entire year is{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                September 9
              </Link>
              , and 17 of the 30 most common dates overall fall in
              September.
            </p>
          </section>

          <section aria-labelledby="most-by-total">
            <h2 id="most-by-total" className="h2-section">
              Which month has the most US births in total?
            </h2>
            <p className="mt-3">
              <strong>August</strong>, at{" "}
              <strong>{(aug.share * 100).toFixed(2)}%</strong> of all U.S.
              births over the period. July is second (
              <strong>{(jul.share * 100).toFixed(2)}%</strong>) and
              September third (
              <strong>{(sep.share * 100).toFixed(2)}%</strong>) — even
              though September dominates on a per-day basis.
            </p>
            <p>
              The reason is calendar arithmetic, not biology. August has
              31 days, September has 30. Multiply September's higher
              per-day rate by 30 days and August's slightly lower per-day
              rate by 31 days, and August comes out a hair ahead in raw
              count.
            </p>
            <p>
              Seven months have 31 days (Jan, Mar, May, Jul, Aug, Oct,
              Dec), four have 30 (Apr, Jun, Sep, Nov), and February has 28
              or 29 — the day-count alone redistributes a percentage point
              or two of total share between months that would otherwise
              rank differently.
            </p>
            <p>
              That's why "most common birth month" has two correct answers,
              and why per-day is the measure people usually intend when they
              ask. By total count, the leaderboard tells you something about
              the calendar; by per-day, it tells you something about U.S.
              natality patterns.
            </p>
          </section>

          <section aria-labelledby="least">
            <h2 id="least" className="h2-section">
              Which month has the fewest US births?
            </h2>
            <p className="mt-3">
              By per day, <strong>January</strong> — about{" "}
              <strong>{Math.round(jan.avgPerDay).toLocaleString()}</strong>{" "}
              births on an average January day, the lowest of any month.
              The whole winter trough (Jan, Feb, Mar, Apr) sits closely
              packed: February (
              <strong>{Math.round(feb.avgPerDay).toLocaleString()}</strong>)
              and March (
              <strong>
                {Math.round(months.find((m) => m.month === 3)!.avgPerDay).toLocaleString()}
              </strong>
              ) are tied a step above January, with April (
              <strong>
                {Math.round(months.find((m) => m.month === 4)!.avgPerDay).toLocaleString()}
              </strong>
              ) just behind them.
            </p>
            <p>
              By total count, the answer flips: <strong>February</strong> is
              the lowest at <strong>{(feb.share * 100).toFixed(2)}%</strong>{" "}
              of all births. It's the most-quoted "rarest birth month" figure
              you'll see in trivia roundups — and it's a misleading framing.
            </p>
            <p>
              February isn't a low-birth month; it's a <em>short</em>{" "}
              month. Per day it sits mid-pack (essentially tied with
              March). Its total share is small only because it has two or
              three fewer days than the months around it.
            </p>
            <p>
              In other words: the popular "February is the rarest birth
              month" is true on the technicality of total count, but false
              on the substance. The honest answer to "which month has the
              fewest births?" depends on whether you mean per day (January)
              or in total (February — calendar artifact).
            </p>
          </section>

          <section aria-labelledby="within-month">
            <h2 id="within-month" className="h2-section">
              Within-month detail: top dates and lows in each month
            </h2>
            <p className="mt-3">
              The monthly average smooths over real day-to-day structure.
              Some months have a tight ±3% spread between their highest
              and lowest day (August, March), while others swing wildly
              because the calendar has holiday dips that cluster on
              specific dates (December, November, January, July). The
              within-month spread metric below is{" "}
              <strong>(highest day's rate − lowest day's rate) / lowest</strong>{" "}
              — the same shape as the page's "September is ~10% above
              January" framing.
            </p>

            <div className="mt-5 overflow-x-auto">
              <table className="data-table" aria-label="Most-common and least-common dates within each US month, with within-month spread">
                <caption className="sr-only">
                  Per-month extrema and within-month spread, computed from
                  the 1994–2014 FiveThirtyEight rarity dataset; Feb 29
                  excluded.
                </caption>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th className="text-right">Avg/day</th>
                    <th>Most-common date</th>
                    <th>Least-common date</th>
                    <th className="text-right">Within-month spread</th>
                  </tr>
                </thead>
                <tbody>
                  {RARITY.monthDetail.map((d) => {
                    const monthAvg = RARITY.monthly.find(
                      (m) => m.month === d.month
                    )!.avgPerDay;
                    return (
                      <tr key={d.month}>
                        <td className="font-medium">{d.name}</td>
                        <td className="text-right tabular-nums">
                          {Math.round(monthAvg).toLocaleString()}
                        </td>
                        <td className="tabular-nums">
                          {d.name.slice(0, 3)} {d.highest.day} (
                          {d.highest.avgPerYear.toLocaleString()})
                        </td>
                        <td className="tabular-nums">
                          {d.name.slice(0, 3)} {d.lowest.day} (
                          {d.lowest.avgPerYear.toLocaleString()})
                        </td>
                        <td className="text-right tabular-nums">
                          {d.spreadPct.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Feb 29 is excluded from per-month rankings, consistent with how
              the{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                rarity page
              </Link>{" "}
              handles it.
            </p>

            <h3 id="top5-per-month" className="h3-sub mt-8">
              Top 5 dates in each month
            </h3>
            <p className="mt-3">
              Sixty data points, twelve cards. The September card is the
              global top 5 of the entire year — every member is also in
              the top 5 nationally. Holiday months (December, November)
              don't show their within-month structure here because the
              top 5 sit comfortably above the holiday cluster; for that
              shape, see the extrema column above.
            </p>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {RARITY.monthDetail.map((d) => (
                <div
                  key={d.month}
                  className={`rounded-lg border ${d.month === 9 ? "border-accent-500 bg-accent-50" : "border-ink-100 bg-white"} p-3`}
                >
                  <div className="text-sm font-semibold text-ink-900">
                    {d.name}
                  </div>
                  <ol className="mt-2 space-y-1 text-xs tabular-nums">
                    {d.top5.map((t, i) => (
                      <li key={t.mmdd} className="flex justify-between">
                        <span className="text-ink-700">
                          <span className="text-ink-400 mr-1">
                            {i + 1}.
                          </span>
                          {d.name.slice(0, 3)} {t.day}
                        </span>
                        <span className="text-ink-900 font-medium">
                          {t.avgPerYear.toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Each card lists the five most-common dates in that month by
              average births per year, 1994–2014. The September card is
              also the year's overall top 5 — Sep 9 leads the entire
              calendar, and four of the next four are all in September.
            </p>
          </section>

          <section aria-labelledby="why">
            <h2 id="why" className="h2-section">
              Why does late summer peak?
            </h2>
            <p className="mt-3">
              The most widely cited explanation for the late-summer peak is
              conception around the winter-holiday period roughly nine months
              earlier — a tidy story that lines up with the calendar, but one
              that's an explanation rather than a proven cause. Whatever the
              mechanism, the seasonal pattern is real, it's large, and it
              persists across the entire 21-year window.
            </p>
            <p>
              At the daily resolution the pattern is even sharper:
              mid-September days dominate the rarity ranking, and the single
              most common birthday — September 9 — is consistent with this
              seasonal hump (
              <Link
                href="/#monthly"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                rarity page · monthly view
              </Link>
              ). The seasonal curve below shows the full Jan→Dec shape
              clearly: a broad late-summer ridge, a steady descent into
              late autumn, a winter floor.
            </p>
            <p>
              The pattern isn't unique to the United States — Northern
              Hemisphere natality records broadly show late-summer or
              early-autumn peaks. But we keep this page tight to the U.S.
              figures the dataset actually supports and don't editorialize
              beyond it.
            </p>
            <SeasonalCurveSVG />
            <p className="mt-4">
              The curve makes the calm middle (Mar–Jun, Oct–Dec) visible:
              months in that range fall within a narrow band around
              10,800–11,200 births per day. The two outliers — September
              high, January low — are what move the dial.
            </p>

            <h3 id="conception-months" className="h3-sub mt-8">
              Working back nine months: conception months
            </h3>
            <p className="mt-3">
              <strong>This section infers conception months from the
              MONTHLY birth aggregate only.</strong> Each conception
              month is mapped to the birth month roughly nine months
              later. Gestation is actually 38–40 weeks and varies, so
              the shift is an illustration of the monthly pattern, not a
              precise alignment.
            </p>
            <p>
              The within-day holiday dips visible in the rarity data —
              Christmas (Dec 25), Thanksgiving (Nov 23–27), July 4, New
              Year's (Jan 1) — are <em>scheduling artifacts</em>: elective
              deliveries (induced labor, scheduled C-sections) avoid
              holidays. They carry <strong>no conception-side meaning at
              all</strong>. The seasonal pattern in monthly averages is
              one signal; the day-specific holiday troughs are a
              completely separate signal layered on top, with a
              completely different cause. Don't conflate them.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table" aria-label="Conception-month ranking inferred from the monthly birth aggregate, 9-month shift">
                <caption className="sr-only">
                  Each row pairs a conception month with the resulting
                  birth month (about nine months later) and shows that
                  month's average births per day.
                </caption>
                <thead>
                  <tr>
                    <th>Conception month</th>
                    <th>→ Birth month</th>
                    <th className="text-right">Births/day</th>
                    <th className="text-right">Rank</th>
                  </tr>
                </thead>
                <tbody>
                  {conceptionRanking().map((row) => (
                    <tr
                      key={row.birthMonth}
                      className={row.birthRank === 1 || row.birthRank === 12 ? "font-bold" : ""}
                    >
                      <td>{row.conceptionName}</td>
                      <td>{row.birthName}</td>
                      <td className="text-right tabular-nums">
                        {Math.round(row.avgPerDay).toLocaleString()}
                      </td>
                      <td className="text-right tabular-nums">
                        #{row.birthRank}
                        {row.birthRank === 1 ? " (peak)" : ""}
                        {row.birthRank === 12 ? " (trough)" : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              The most widely cited explanation for the late-summer peak is
              conception around the winter-holiday period roughly nine months
              earlier — a tidy story that lines up with the calendar, but one
              that's an explanation rather than a proven cause. We use the
              same framing here as on the{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                rarity page
              </Link>{" "}
              and{" "}
              <Link
                href="/birth-rate-trends"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                birth-rate trends
              </Link>
              : commonly cited, not proven.
            </p>

            <h3 id="stability" className="h3-sub mt-8">
              Has the late-summer peak changed over 21 years?
            </h3>
            <p className="mt-3">
              For each year from 1994 to 2014, the Sept-vs-Jan premium is
              computed as <strong>(Sept avg/day − Jan avg/day) / Jan
              avg/day</strong>. The 21-year mean is{" "}
              <strong>{STABILITY.stats.meanPct.toFixed(2)}%</strong>, with
              a year-to-year range from{" "}
              <strong>{STABILITY.stats.minPct.toFixed(2)}%</strong> (
              {STABILITY.stats.minYear}) to{" "}
              <strong>{STABILITY.stats.maxPct.toFixed(2)}%</strong> (
              {STABILITY.stats.maxYear}).
            </p>
            <YearlyPremiumSVG />
            <p className="mt-4">
              Splitting the window into halves: the first seven years
              (1994–2000) averaged{" "}
              <strong>{STABILITY.stats.early7MeanPct.toFixed(2)}%</strong>{" "}
              premium; the last seven years (2008–2014) averaged{" "}
              <strong>{STABILITY.stats.late7MeanPct.toFixed(2)}%</strong>.
              That's a difference of{" "}
              <strong>{STABILITY.stats.earlyLateDeltaPp.toFixed(2)} pp</strong>{" "}
              — well inside the year-to-year noise band of about ±3 pp.
              No trend line is drawn on the chart for exactly this
              reason.
            </p>
            <p>
              The finding is worth stating plainly:{" "}
              <strong>the absolute count fell, the seasonal shape
              didn't</strong>. U.S. fertility per 1,000 population
              declined across this window — the headline figure in{" "}
              <Link
                href="/birth-rate-trends"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birth-Rate Trends
              </Link>{" "}
              — but the proportional gap between September and January
              held roughly constant. Whatever's driving the seasonal
              hump has stayed similarly strong from 1994 through 2014
              even as the absolute birth count changed.
            </p>
          </section>
        </div>
      </article>

      {/* Methodology + CSV download */}
      <section
        aria-labelledby="methodology"
        className="container-page mt-16 border-t border-ink-100 pt-10"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="methodology" className="h2-section">
            How this page is built
          </h2>
          <p className="mt-3 prose-body">
            All figures come from the same daily-resolution U.S. births
            series we use on{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the homepage rarity tool
            </Link>{" "}
            — FiveThirtyEight's compilation of CDC/NCHS natality records
            (1994–2003) and U.S. Social Security Administration records
            (2004–2014), 21 continuous years, 85.4 million births. The
            monthly aggregation on this page is derived from that file.
          </p>
          <p className="mt-3 prose-body">
            A build-time sanity gate cross-checks the monthly aggregate
            against the dossier's anchors (September ≈ 11,764/day; January
            ≈ 10,678/day; August total share ≈ 8.90%; February total share
            ≈ 7.60%). The gate now extends to within-month detail
            (Sept's #1 day is Sept 9, Dec's last is Dec 25, July's last
            is Jul 4, January's last is Jan 1) and to the per-year
            stability check (mean premium 10.20%, range 5.60% in 2001 to
            13.85% in 2006, early-vs-late delta −0.40 pp). If any anchor
            drifts beyond tolerance, the build refuses to ship and a
            human has to look at it.
          </p>
          <p className="mt-3 prose-body">
            The conception-month section is a labelling shift of the
            monthly aggregate, computed at request time from{" "}
            <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
              lib/birthMonth.ts
            </code>
            . The stability JSON{" "}
            <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
              data/birth-month-stability.json
            </code>{" "}
            is regenerated by{" "}
            <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
              scripts/build-birth-month-stability.ts
            </code>
            , which reads the same raw FTE CSVs that drive the rarity
            data (same stitching: CDC 1994–2003 + SSA 2004–2014, the
            2000–2003 SSA overlap dropped).
          </p>
          <p className="mt-3 prose-body text-sm text-ink-500">
            Required attribution: {FTE_ATTRIBUTION}
          </p>

          <div className="mt-6 rounded-xl border border-ink-100 bg-ink-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
                Download the monthly aggregate
              </h3>
              <p className="mt-2 text-sm text-ink-700">
                12 rows: month, total births, average births per day, share
                of all births. Derived from the FiveThirtyEight daily
                series, U.S. 1994–2014. Free for any use under CC BY 4.0;
                please cite as below.
              </p>
            </div>
            <a
              href="/data/births-by-month.csv"
              download
              className="btn-primary sm:flex-shrink-0"
            >
              births-by-month.csv
            </a>
          </div>

          <div className="mt-6 rounded-xl bg-white border border-ink-100 p-4 sm:p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
              Sources
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-ink-800">
              <li>
                <strong>FiveThirtyEight, U.S. births by date.</strong>{" "}
                Underlying: CDC/NCHS natality (1994–2003) and U.S. Social
                Security Administration (2004–2014).{" "}
                <a
                  href={FTE_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Repository
                </a>
                . Licensed{" "}
                <a
                  href={CC_BY_4_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  CC BY 4.0
                </a>
                .
              </li>
              <li>
                <strong>Geographic coverage:</strong> United States.{" "}
                <strong>Temporal coverage:</strong> 1994–2014 inclusive
                (21 continuous years).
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
            This page is the natality cluster's monthly view. The day-level
            detail — including the single most common birthday (September 9)
            and the rarest non-leap date (December 25) — is on the{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Rarity Calculator
            </Link>
            . The weekday-of-birth pattern (Tuesday is the busiest, weekends
            average ~34% fewer) is on{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Born
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            For the per-day, per-hour, per-second rate framing across the
            U.S. as a whole, see the{" "}
            <Link
              href="/birth-statistics"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Statistics hub
            </Link>
            . For the historical arc of U.S. fertility (1909–present, and
            why the birth rate is at a record low), see{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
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
