import type { Metadata } from "next";
import Link from "next/link";
import TrendsAnswerCapsule from "@/components/trends/TrendsAnswerCapsule";
import TrendsHeadlineStats from "@/components/trends/TrendsHeadlineStats";
import HistoricalTrendChart from "@/components/trends/HistoricalTrendChart";
import TFRMilestoneStrip from "@/components/trends/TFRMilestoneStrip";
import TfrInternationalSVG from "@/components/trends/TfrInternationalSVG";
import FAQ from "@/components/FAQ";
import { TRENDS } from "@/lib/birthRateTrends";
import { INTL } from "@/lib/tfrInternational";
import { LAST_UPDATED, SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  articleTrends,
  breadcrumbList,
  datasetCdcTrends,
  faqPage,
  jsonLdGraph,
} from "@/lib/schema";

const TITLE = "US Birth Rate by Year & Why It's Declining";
const DESCRIPTION =
  "US births fell ~16% from the 2007 peak of 4,316,233 to ~3.6M, and fertility (1.62) is a record low. See the full 1909–2025 trend and why the birth rate is declining.";
const PAGE_URL = `${SITE_URL}/birth-rate-trends`;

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
        url: `${SITE_URL}/birth-rate-trends/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "US Birth Rate by Year — BirthdayLab",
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
    q: "Is the US birth rate declining?",
    a: "Yes. The total fertility rate is 1.62 (2023) — the lowest in U.S. history — and U.S. births in 2024 (3,628,934) are about 16 percent below the 2007 peak of 4,316,233.",
  },
  {
    q: "When was the US birth rate highest?",
    a: "The fertility rate peaked in the 1957 Baby Boom (TFR 3.77). The raw number of births peaked later — in 2007, at 4,316,233 — when a larger population was producing children even as per-woman fertility had already drifted down toward replacement.",
  },
  {
    q: "When did US fertility fall below replacement?",
    a: "1972. The total fertility rate has been below the 2.1 replacement level ever since, except for a brief brush at 2.12 in 2007.",
  },
  {
    q: "Why is the US birth rate falling?",
    a: "CDC/NCHS and demographic researchers cite several factors together rather than a single cause: later childbearing (the mean age at first birth has risen about six years over five decades), record-low teen birth rates, more women remaining childless, and economic pressures around housing, student debt, and childcare. The earlier 1970s drop is widely attributed to expanded contraception access and women entering the workforce.",
  },
  {
    q: "How many babies are born in the US now?",
    a: "3,628,934 in 2024 (final), and 3,606,400 in 2025 (provisional CDC VSRR). The per-day, per-hour, and per-second breakdowns live on the Birth Statistics hub.",
  },
];

export default function BirthRateTrendsPage() {
  const src = TRENDS.source;
  const pctBelow = Math.round(TRENDS.derived.peak2024PctBelow);

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Birth Statistics", url: `${SITE_URL}/birth-statistics` },
      { name: "Birth-Rate Trends", url: PAGE_URL },
    ]),
    articleTrends({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
    datasetCdcTrends(),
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
            <span aria-hidden>›</span> Birth-Rate Trends
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Birth-Rate Trends
            </p>
            <h1 className="mt-2 h1-hero">US birth rate by year</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              The full <strong>{TRENDS.yearRange.min}–{TRENDS.yearRange.max}</strong>{" "}
              U.S. births series, the fertility-rate arc, and an honest
              look at why the rate is declining.
            </p>
          </div>
        </div>
      </section>

      <TrendsAnswerCapsule />

      {/* Headline stats + signature chart */}
      <section className="container-page mt-6 sm:mt-10">
        <div className="mx-auto max-w-4xl">
          <TrendsHeadlineStats />
          <div className="mt-6 card p-4 sm:p-6">
            <HistoricalTrendChart />
            <p className="mt-3 text-sm text-ink-500">
              Source: U.S. births and rates — CDC/NCHS, National Vital
              Statistics System (Natality Trends data-visualization
              series; 2025 figure is provisional from Vital Statistics
              Rapid Release No. 43, April 2026).
            </p>
          </div>
        </div>
      </section>

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="declining">
            <h2 id="declining" className="h2-section">
              Is the US birth rate declining?
            </h2>
            <p className="mt-3">
              Yes — by every standard measure. The U.S.{" "}
              <strong>total fertility rate</strong> stands at{" "}
              <strong>1.62</strong> births per woman as of 2023, the
              lowest reading in the nation's recorded history. The 2024
              final count of <strong>{TRENDS.derived.currentBirths.toLocaleString()}</strong>{" "}
              births is roughly <strong>{pctBelow}%</strong> below the
              2007 all-time peak of{" "}
              <strong>{TRENDS.derived.peakBirths.toLocaleString()}</strong>.
            </p>
            <p>
              The 2024 final was actually a one-year uptick of about 1
              percent over 2023. Provisional 2025 data put the figure at{" "}
              <strong>{TRENDS.derived.provisionalBirths.toLocaleString()}</strong>{" "}
              births — back down by about 1 percent — so the 2024 bump
              did not hold. The longer-run picture is unambiguous.
            </p>
          </section>

          <section aria-labelledby="highest">
            <h2 id="highest" className="h2-section">
              When was the US birth rate highest?
            </h2>
            <p className="mt-3">
              Two answers, and which one matters depends on what you mean
              by "birth rate". The <strong>rate</strong> per woman peaked
              in the <strong>1957 Baby Boom</strong> at a total fertility
              rate of <strong>3.77</strong> — Americans were having far
              more children per family than they do today. The raw{" "}
              <strong>number</strong> of births didn't peak until five
              decades later, in <strong>2007</strong>, at{" "}
              <strong>{TRENDS.derived.peakBirths.toLocaleString()}</strong>.
            </p>
            <p>
              That gap is the page's central point. The 2007 number peak
              wasn't a fertility boom — per-woman fertility had been
              drifting near replacement for years and was about to fall.
              It happened because the U.S. population was much larger
              than it had been at the 1957 rate peak, so even a lower
              per-woman rate produced more children overall.
            </p>
            <p>
              The chart's <strong>Births / GFR</strong> toggle is built
              for exactly this comparison. The births line peaks at
              2007; the general-fertility-rate line peaks decades
              earlier and is in steady descent by 2007. Toggle between
              them with 2007 in focus and the "most births ever / record-
              low fertility" pair-of-facts becomes legible.
            </p>
          </section>

          <section aria-labelledby="replacement">
            <h2 id="replacement" className="h2-section">
              When did US fertility fall below replacement?
            </h2>
            <p className="mt-3">
              <strong>1972.</strong> The total fertility rate dropped
              below the conventional replacement level of{" "}
              <strong>2.1</strong> births per woman, and it has stayed
              there ever since — with one brief exception, a brush at{" "}
              <strong>2.12</strong> in 2007 that lasted a single year.
              The U.S. has now been below replacement for over fifty
              years.
            </p>
            <TFRMilestoneStrip />
            <p className="mt-4">
              The four sourced milestones above tell the story without
              over-claiming. TFR is not in this page's dense annual
              dataset — it's a separate CDC/NCHS series — so the strip
              shows the verified milestone values as labelled points,
              not as a derived curve. The shaded band marks the years
              since 1972 below replacement.
            </p>
          </section>

          <section aria-labelledby="why">
            <h2 id="why" className="h2-section">
              Why is the US birth rate falling?
            </h2>
            <p className="mt-3">
              Researchers consistently name several factors together,
              not a single cause. CDC/NCHS data briefs and academic
              demographers point first to <strong>later childbearing</strong>:
              women are starting families further into their lives than
              their mothers or grandmothers did.
            </p>
            <p>
              The numbers are sharp. The mean age at first birth in the
              United States was <strong>21.4 years in 1970</strong>; it
              rose to <strong>24.9 by 2000</strong>, and most recently
              to <strong>27.5 in 2023</strong> — a shift of about{" "}
              <strong>6.1 years</strong> over roughly five decades. The
              endpoint is from NVSR 74-9 ("Trends in Mean Age of
              Mothers, 2016–2023," June 2025); the 1970 and 2000 values
              are from the earlier NCHS Mean Age of Mother series.
            </p>
            <p>
              The composition of new mothers has shifted with that age.
              Women aged <strong>30–34</strong> are now the single
              largest age group of mothers in the U.S., accounting for
              about <strong>28.9%</strong> of births — a position that
              age cohort did not hold a generation ago. Later first
              births mechanically lower a period fertility rate, because
              a smaller share of any given year's reproductive-age women
              are actively having children.
            </p>
            <p>
              <strong>Record-low teen birth rates</strong> are the
              second major contributor. The rate for women aged 15–19
              has fallen from a modern peak of <strong>61.8 per 1,000</strong>{" "}
              in 1991 to <strong>13.1 in 2023</strong> — about a{" "}
              <strong>79% decline</strong> over a single generation.
              The fall continued in the latest CDC releases:{" "}
              <strong>12.7</strong> per 1,000 in 2024 (final) and a
              provisional <strong>11.7</strong> in 2025 (down another
              7%, per CDC NVSS).
            </p>
            <p>
              That decline removes births from the youngest cohort,
              where fertility historically ran highest. More women are
              also remaining <strong>childless</strong> at older ages
              than in earlier cohorts — a third compositional shift
              that pushes the period rate further down.
            </p>
            <p>
              <strong>Economic factors</strong> appear repeatedly in
              the literature too. Housing costs, student debt, and
              childcare costs are all named by CDC briefs and
              demographic-research summaries as plausible drivers of
              delayed or foregone childbearing. None of these is
              offered as a settled single-cause explanation; the
              consistent framing is that several mutually reinforcing
              factors are acting at once.
            </p>
            <p>
              The earlier <strong>1970s decline</strong> — the one
              that first carried the U.S. below replacement — is most
              often attributed to expanded contraception access and
              women entering the workforce in larger numbers. The 2002
              NCHS release accompanying the Mean Age of Mother report
              framed it as "educational opportunities and career
              choices for women," noting that women's college
              completion roughly doubled between 1970 and 2000 and
              that female labor-force participation rose by about{" "}
              <strong>40%</strong> over the same span.
            </p>
            <p>
              That framing is widely cited in demographic histories,
              and it's the right one to read as "the factors
              researchers point to," not as a single-cause claim. The
              throughline across both eras — the 1970s drop and the
              post-2007 decline — is the same: U.S. women, on average,
              are choosing to have children later, fewer of them, or
              not at all, and a combination of educational, economic,
              and cultural shifts is what the evidence keeps pointing
              to.
            </p>
          </section>

          <section aria-labelledby="record-lows">
            <h2 id="record-lows" className="h2-section">
              Where does today sit in U.S. history?
            </h2>
            <p className="mt-3">
              At <strong>1.62</strong> births per woman in 2023 — and
              roughly <strong>1.60</strong> in 2024 by early estimates —
              the U.S. total fertility rate is at its lowest recorded
              level. That figure sits well below the{" "}
              <strong>3.77</strong> Baby Boom peak in 1957 and below
              the brief <strong>2.12</strong> brush at replacement in
              2007, the only year since 1972 that the rate touched 2.1
              at all.
            </p>
            <p>
              The crude birth rate — births per 1,000 total population —
              traces the same arc on a different scale. From{" "}
              <strong>23.7</strong> per 1,000 in 1960 it fell to{" "}
              <strong>14.4</strong> by 2000, <strong>13.0</strong> by
              2010, and <strong>10.9</strong> by 2020 — each successive
              decade lower than the last. (Figures from this page's
              vendored CSV, which carries the primary-verified CDC/NCHS
              series.)
            </p>
            <p>
              The 2024 final births count — <strong>{TRENDS.derived.currentBirths.toLocaleString()}</strong>{" "}
              — is still the second-highest annual U.S. births total of
              the post-2007 decline, but it sits roughly{" "}
              <strong>{Math.round(TRENDS.derived.peak2024PctBelow)}%</strong>{" "}
              below the 2007 all-time peak. Provisional 2025 (
              <strong>{TRENDS.derived.provisionalBirths.toLocaleString()}</strong>
              ) drifted back down. Whether the 2024 uptick was a
              one-year fluctuation or the start of a turn won't be
              clear until the next full NVSR release.
            </p>
            <p>
              This is a developed-world pattern, broadly. Most
              high-income countries are below replacement. The full
              international picture — and where the U.S. sits in it —
              is in the next section.
            </p>
            <p className="text-sm text-ink-500">
              For the current-snapshot framing (how many U.S. babies
              today? how many a second worldwide?), see the{" "}
              <Link
                href="/birth-statistics"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birth Statistics hub
              </Link>{" "}
              — this page owns the historical arc and the "why".
            </p>
          </section>

          <section aria-labelledby="international">
            <h2 id="international" className="h2-section">
              The US in international context
            </h2>
            <p className="mt-3">
              Per the{" "}
              <strong>UN World Population Prospects 2024 Revision</strong>,
              global TFR has dropped from{" "}
              <strong>{INTL.global.tfr1990}</strong> in 1990 to{" "}
              <strong>{INTL.global.tfr2024}</strong> in 2024 —{" "}
              <strong>
                {INTL.belowReplacement.count} of{" "}
                {INTL.belowReplacement.totalCountries}
              </strong>{" "}
              countries ({INTL.belowReplacement.sharePct.toFixed(0)}%)
              are now below the 2.1 replacement level. Population fall
              has stopped being a developed-world peculiarity and is
              the majority pattern globally.
            </p>
            <TfrInternationalSVG />
            <p className="mt-4">
              The U.S. at <strong>{INTL.usTfr2024}</strong> (UN WPP 2024)
              sits well below the 2.1 replacement line but above the
              two UN-named ultra-low groupings. UN names <strong>
                {INTL.namedClusters.ultraLowCluster.slice(0, -1).join(", ")}
                {INTL.namedClusters.ultraLowCluster.length > 1 ? ", and " : ""}
                {INTL.namedClusters.ultraLowCluster.slice(-1)[0]}
              </strong>{" "}
              among the <em>ultra-low</em> cluster (below 1.4 births per
              woman). A tighter <em>sub-1.0 club</em> — also UN-named —
              now exists: <strong>
                {INTL.namedClusters.subOneClub.slice(0, -1).join(", ")}
                {INTL.namedClusters.subOneClub.length > 1 ? ", and " : ""}
                {INTL.namedClusters.subOneClub.slice(-1)[0]}
              </strong>. These are illustrative UN-named groupings;
              UN doesn't claim either list enumerates all countries
              beneath its threshold.
            </p>
            <p>
              The other end of the distribution holds the few remaining
              high-fertility populations. UN identifies{" "}
              <strong>
                {INTL.highFertility.namedCountries.slice(0, -1).join(", ")}
                {INTL.highFertility.namedCountries.length > 1 ? ", and " : ""}
                {INTL.highFertility.namedCountries.slice(-1)[0]}
              </strong>{" "}
              near {INTL.highFertility.approxTfr} births per woman, all
              in {INTL.highFertility.region}. Even there the trend is
              downward — every UN-WPP region has lower TFR than it did
              in 1990, just at different speeds and starting points.
              The U.S. is below replacement but is not at the extreme
              of the global distribution.
            </p>
            <p className="text-sm text-ink-500">
              All figures in this section: {INTL.source.citation}.
              Per-country precision is shown only for the United States
              ({INTL.usTfr2024}), the threshold values ({INTL.thresholds.subOne},{" "}
              {INTL.thresholds.ultraLow}, {INTL.thresholds.replacement}),
              the global figures ({INTL.global.tfr2024} and{" "}
              {INTL.global.tfr1990}), and the high-fertility band (~
              {INTL.highFertility.approxTfr}) — all UN-direct. Other
              countries appear in their UN-named clusters without
              invented precision.
            </p>
          </section>
        </div>
      </article>

      {/* Methodology + DataDownload */}
      <section
        aria-labelledby="methodology"
        className="container-page mt-16 border-t border-ink-100 pt-10"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="methodology" className="h2-section">
            How this page is built
          </h2>
          <p className="mt-3 prose-body">
            The historical U.S. births series comes from the CDC/NCHS
            Natality Trends data-visualization release, supplemented
            with the latest{" "}
            <strong>Vital Statistics Rapid Release No. 43 (April 2026)</strong>{" "}
            for 2025 provisional. 1909–1958 figures are adjusted for
            under-registration; 1959 onward are registered live births.
          </p>
          <p className="mt-3 prose-body">
            The general fertility rate (GFR) is included where
            primary-verified — births per 1,000 women aged 15–44. The
            total fertility rate (TFR) is a separate NCHS series and is
            not in this dataset; the four TFR milestones on this page
            (1957, 1972, 2007, 2023) are quoted from primary CDC/NCHS
            briefs, not derived from the vendored CSV.
          </p>
          <p className="mt-3 prose-body">
            A build-time sanity gate cross-checks the vendored CSV
            against the dossier's anchor figures (2007 = 4,316,233; 2023
            = 3,596,017; 2024 = 3,628,934; 2025 = 3,606,400 provisional;
            1957 ≈ 4.30M; 1973 ≈ 3.10M; GFR 1957 = 122.9; GFR 2024 =
            53.8; 2024 ~16% below the 2007 peak). The build refuses to
            ship if any drifts.
          </p>

          <div className="mt-6 rounded-xl border border-ink-100 bg-ink-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
                Download the dataset
              </h3>
              <p className="mt-2 text-sm text-ink-700">
                Annual U.S. births {TRENDS.yearRange.min}–
                {TRENDS.yearRange.max}, general fertility rate, and
                crude birth rate, in one CSV. Free for any use; please
                cite CDC/NCHS as the underlying source.
              </p>
            </div>
            <a
              href={src.csvUrl}
              download
              className="btn-primary sm:flex-shrink-0"
            >
              us-births-by-year.csv
            </a>
          </div>

          <div className="mt-6 rounded-xl bg-white border border-ink-100 p-4 sm:p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
              Sources
            </h3>
            <ul className="mt-3 space-y-3 text-sm text-ink-800">
              <li>
                <strong>{src.attribution}</strong>{" "}
                <a
                  href={src.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  NCHS Natality Trends, 1909–present
                </a>
                . U.S. Government public domain.
              </li>
              <li>
                <strong>2025 provisional:</strong> CDC Vital Statistics
                Rapid Release No. 43 (April 2026). The 2025 figure is
                marked with an asterisk on the chart and is subject to
                revision when the next NVSR Final release lands.
              </li>
            </ul>
            <p className="mt-4 text-xs text-ink-500">
              {src.notes[0]}
            </p>
          </div>

          <p className="mt-6 text-sm text-ink-500">
            Annual refresh when CDC publishes the next NVSR Final. See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the dataset registry and cadence. Page last reviewed{" "}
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
            This page is the natality cluster's deep dive on the
            historical arc and the "why". The{" "}
            <Link
              href="/birth-statistics"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Statistics hub
            </Link>{" "}
            owns the current snapshot — births per day, per hour, per
            minute, per second, plus the U.S. vs world breakdown.
          </p>
          <p className="mt-3 prose-body">
            For a date-of-birth lens on the same data, the{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Rarity Calculator
            </Link>{" "}
            shows how rare a specific U.S. calendar date is, and{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>{" "}
            ranks the 12 months and addresses the
            September-per-day vs August-by-total question. The{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Age Calculator
            </Link>{" "}
            takes a full date of birth and adds life-expectancy
            context. The methodology and the full source registry live
            on{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              /methodology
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
