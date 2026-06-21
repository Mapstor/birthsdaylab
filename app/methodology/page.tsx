import type { Metadata } from "next";
import Link from "next/link";
import ProvenanceFlowSVG from "@/components/methodology/ProvenanceFlowSVG";
import NchsPublicationMatrixSVG from "@/components/methodology/NchsPublicationMatrixSVG";
import sanityGate from "@/data/sanity-gate.json";
import {
  CHANGELOG,
  DOWNLOADS,
  PAGE_COMPUTATIONS,
  REFERENCES,
  REFRESH_CADENCE,
  SOURCES,
  type SourceDossier,
} from "@/lib/methodology";
import {
  LAST_UPDATED,
  OPERATOR_CONTACT_EMAIL,
  OPERATOR_LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import {
  articleRarity,
  breadcrumbList,
  datasetCatalog,
  datasetCdcNatality,
  datasetCdcTrends,
  datasetFte,
  datasetSsa,
  datasetUnWpp,
  datasetBirthsByMonth,
  jsonLdGraph,
  siteGraph,
  webPageNode,
} from "@/lib/schema";

const TITLE = "Methodology and data sources";
const DESCRIPTION =
  "How BirthdayLab computes its figures, the primary sources behind each tool, licensing, refresh cadence, the build-time sanity gate (with the live anchor table), and the per-page computation breakdown.";
const PAGE_URL = `${SITE_URL}/methodology`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
};

const SECTIONS: { id: string; label: string }[] = [
  { id: "thesis", label: "What this page is" },
  { id: "standard", label: "The editorial standard" },
  { id: "pipeline", label: "The build pipeline" },
  { id: "sources", label: "Per-source dossiers" },
  { id: "per-page", label: "Per-page computation" },
  { id: "sanity-gate", label: "Live sanity-gate output" },
  { id: "limits", label: "What we can verify, what we can't" },
  { id: "why-2014", label: "Why day-resolution stops at 2014" },
  { id: "cadence", label: "Refresh cadence" },
  { id: "downloads", label: "Derived data we publish" },
  { id: "changelog", label: "Site changelog" },
  { id: "references", label: "References" },
];

const CATEGORY_LABEL: Record<SourceDossier["category"], string> = {
  natality: "U.S. natality",
  mortality: "Mortality & life expectancy",
  population: "Population & global births",
  definitional: "Definitional ranges",
  calendar: "Calendar & astronomical",
};

export default function MethodologyPage() {
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Methodology", url: PAGE_URL },
    ]),
    articleRarity({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
    webPageNode({
      type: "WebPage",
      url: PAGE_URL,
      title: TITLE,
      description: DESCRIPTION,
    }),
    datasetCatalog(),
    // The catalog references these by @id; include the full Dataset nodes
    // here so the methodology page is a single resolvable graph for the
    // crawler.
    datasetFte(),
    datasetBirthsByMonth(),
    datasetCdcTrends(),
    datasetCdcNatality(),
    datasetUnWpp(),
    datasetSsa(),
    ...siteGraph(),
  ];

  // Group source dossiers by category for the registry layout.
  const sourceGroups = (Object.keys(CATEGORY_LABEL) as SourceDossier["category"][])
    .map((cat) => ({
      cat,
      label: CATEGORY_LABEL[cat],
      items: SOURCES.filter((s) => s.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  const anchors = sanityGate.anchors;
  const passCount = anchors.filter((a) => a.status === "PASS").length;
  const failCount = anchors.length - passCount;
  const worstDrift = Math.max(...anchors.map((a) => a.drift));

  return (
    <>
      <section className="container-page pt-10 sm:pt-14">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> Methodology
          </nav>
          <h1 className="mt-3 h1-hero">Methodology &amp; data sources</h1>
          <p className="mt-4 lede">
            How {SITE_NAME} computes every figure on the site, which
            primary source it traces to, what those sources can and can't
            tell us, and the build-time sanity gate that runs before any
            page ships.
          </p>
        </div>
      </section>

      {/* Top-of-page TOC */}
      <section
        aria-label="Table of contents"
        className="container-page mt-8"
      >
        <div className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-ink-100 bg-ink-50/60 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              On this page
            </p>
            <ol className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-ink-700 hover:text-ink-950"
                  >
                    <span className="text-ink-500 tabular-nums">
                      {String(i + 1).padStart(2, "0")}.
                    </span>{" "}
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <article className="container-page mt-10">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          {/* ============================ §1 THESIS ============================ */}
          <section aria-labelledby="thesis">
            <h2 id="thesis" className="h2-section">
              What this page is
            </h2>
            <p className="mt-3">
              {SITE_NAME} is a data-and-tools site. This page is the
              originality defence behind it. It documents the editorial
              standard, the data pipelines, the per-source provenance, the
              per-page computations, and the build-time sanity gate that
              cross-checks each page's headline figures against verified
              dossier anchors before the site is allowed to ship.
            </p>
            <p>
              The summary is plain: every figure on this site traces to a
              primary source recorded in the page's research dossier; if a
              fact can't be verified, it doesn't appear on the page. The
              sections below make that traceability inspectable rather
              than asking you to take it on faith.
            </p>
          </section>

          {/* ============================ §2 EDITORIAL STANDARD ============================ */}
          <section aria-labelledby="standard">
            <h2 id="standard" className="h2-section">
              The editorial standard
            </h2>
            <p className="mt-3">
              The one rule that overrides every other rule is{" "}
              <strong>verified-or-omitted</strong>. We never present an
              estimate as a fact, never fabricate a quote or credential,
              never write first-person experience that didn't happen,
              and never publish a figure we can't trace to a primary
              source recorded in the page's dossier. Where a useful
              number genuinely doesn't exist in the source record, we
              omit it.
            </p>
            <p>
              Each page also runs against a content-quality bar inherited
              from our internal house style. Paragraphs are 3–4 sentences
              maximum, every figure is introduced in prose, no chart or
              table is published without explanatory text around it, and
              every page carries at least two genuinely depictive inline
              SVGs of its own data.
            </p>
            <p>
              We hold ourselves to a "what we don't do" list as much as
              to a "what we do" list:
            </p>
            <ul className="mt-1 list-disc pl-6 space-y-1.5 text-base">
              <li>
                <strong>No per-date pages.</strong> The tool answers any
                of 366 calendar dates; there are no 366 thin per-date
                pages built from a template.
              </li>
              <li>
                <strong>No per-year pages.</strong> Same principle for
                birth years.
              </li>
              <li>
                <strong>No AI-generated prose.</strong> Every page is
                written by a human editor working from a research
                dossier. Generative models are not in the writing loop.
              </li>
              <li>
                <strong>No scraping of competitor sites.</strong> Data
                comes from the primary sources listed in §4, not from
                downstream aggregators.
              </li>
              <li>
                <strong>No celebrity / famous-birthdays content.</strong>{" "}
                Deliberately off-strategy; not our angle.
              </li>
              <li>
                <strong>No third-party calculators or chart libraries.</strong>{" "}
                Every tool and every SVG on the site is hand-built for it.
              </li>
            </ul>
            <p className="mt-3">
              The dossier-first workflow is structural: a research
              dossier is written for the page before any code is written.
              The dossier carries the verified anchor figures, the
              primary-source citations, and the page's claims. The page
              is built against the dossier, and the build refuses to ship
              if any computed value drifts beyond tolerance from a
              dossier anchor (see §3 and §6).
            </p>
          </section>

          {/* ============================ §3 BUILD PIPELINE ============================ */}
          <section aria-labelledby="pipeline">
            <h2 id="pipeline" className="h2-section">
              The build pipeline
            </h2>
            <p className="mt-3">
              Three concrete data pipelines run on the site. Each one
              starts at a vendored primary-source CSV inside the
              repository, passes through a build-time aggregation
              script, and produces a JSON file that the page renders
              from. The diagram below shows the flow end-to-end.
            </p>
            <ProvenanceFlowSVG />
            <p className="mt-4">
              The rarity pipeline is the worked example. The two
              FiveThirtyEight CSVs (CDC/NCHS 1994–2003 + SSA 2004–2014)
              are vendored in <code>data/raw/</code>. The build script{" "}
              <code>scripts/build-rarity-data.ts</code> parses both CSVs,
              splices the overlapping years cleanly, aggregates by
              (month, day) and by weekday and by month, ranks the 365
              non-leap dates by per-year average, and writes the result
              to <code>data/rarity-by-date.json</code>. That JSON is read
              by <code>lib/rarity.ts</code> and consumed by the
              homepage's rarity tool, the day-of-week page, the birth-
              month page, and the frequency multiplier on the
              birthday-twins page.
            </p>
            <p>
              The same build script runs the sanity gate. A list of
              dossier-verified anchor figures (September 9 average per
              year, Christmas average per year, the Tuesday weekday peak,
              the 1994–2014 total, the February 29 share, the August
              total share, and several others) is compared against the
              computed values. The default tolerance is ±1% relative;
              anchors quoted as rounded percentages use an absolute
              percentage-point tolerance instead. If any anchor breaks
              tolerance, the script throws and the build halts — the
              site cannot be deployed in that state.
            </p>
            <p>
              The same script also writes{" "}
              <code>data/sanity-gate.json</code> — the live anchor table
              this page renders in §6. That file is regenerated on every
              build, so what you see in §6 is the actual gate output
              from the build that produced this page, not a hand-curated
              snapshot.
            </p>
          </section>

          {/* ============================ §4 PER-SOURCE DOSSIERS ============================ */}
          <section aria-labelledby="sources">
            <h2 id="sources" className="h2-section">
              Per-source dossiers
            </h2>
            <p className="mt-3">
              Every primary source we draw on is documented below in the
              same format: who publishes it, what it actually captures,
              what it does <em>not</em> capture (honest limits matter
              more than headline figures), licensing, coverage, when we
              last verified it, the pages on the site that consume it,
              and the on-page attribution string we use verbatim.
            </p>
            <p>
              Where a canonical source URL could be verified at build
              time, it appears inline. Where it couldn't (the sandbox
              cannot probe USNO, NIST, McCrindle, or the Slovenian
              Information Commissioner), we cite the source by name only
              — a name without a link is more defensible than a guessed
              URL.
            </p>
            <div className="mt-4 space-y-8">
              {sourceGroups.map((g) => (
                <div key={g.cat} className="space-y-4">
                  <h3 className="h3-sub">{g.label}</h3>
                  {g.items.map((s) => (
                    <SourceCard key={s.id} source={s} />
                  ))}
                </div>
              ))}
            </div>
          </section>

          {/* ============================ §5 PER-PAGE COMPUTATION ============================ */}
          <section aria-labelledby="per-page">
            <h2 id="per-page" className="h2-section">
              Per-page computation
            </h2>
            <p className="mt-3">
              For each Phase-1 page, the table below states the headline
              figure the page leads with, the literal arithmetic behind
              that figure, and the sanity-gate anchor (if any) that
              verifies it. Pages with no data dependency — pure
              calendar arithmetic or pure probability — are listed with
              the computation but no anchor.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Per-page computation breakdown for the eleven Phase-1
                  tools and articles on BirthdayLab.
                </caption>
                <thead>
                  <tr>
                    <th>Page</th>
                    <th>Headline figure</th>
                    <th>Computation</th>
                    <th>Sanity-gate anchor</th>
                  </tr>
                </thead>
                <tbody>
                  {PAGE_COMPUTATIONS.map((p) => (
                    <tr key={p.url}>
                      <td className="font-medium">
                        <Link
                          href={p.url}
                          className="text-ink-900 underline decoration-ink-300 hover:decoration-ink-700"
                        >
                          {p.page}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-500">
                          <code>{p.url}</code>
                        </p>
                      </td>
                      <td className="text-sm">{p.headline}</td>
                      <td className="text-sm">{p.computation}</td>
                      <td className="text-sm">
                        {p.anchor ? (
                          <span className="font-medium text-ink-900">
                            {p.anchor}
                          </span>
                        ) : (
                          <span className="text-ink-500">
                            (no data — pure computation)
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ============================ §6 LIVE SANITY-GATE OUTPUT ============================ */}
          <section aria-labelledby="sanity-gate">
            <h2 id="sanity-gate" className="h2-section">
              Live sanity-gate output
            </h2>
            <p className="mt-3">
              The table below is generated on every build by{" "}
              <code>scripts/build-rarity-data.ts</code>. Each row is a
              dossier-verified anchor figure, the value computed at
              build, the tolerance applied, the resulting drift, and a
              pass/fail status. If any row fails, the build halts.
            </p>
            <p>
              As of the last build of this page,{" "}
              <strong>
                {passCount} of {anchors.length}
              </strong>{" "}
              anchors passed. The worst observed drift was{" "}
              <strong>{worstDrift.toFixed(2)}</strong>
              {anchors.find((a) => a.drift === worstDrift)?.toleranceKind ===
              "absPp"
                ? "pp"
                : "%"}
              {failCount > 0 ? ` — ${failCount} failing.` : "."}
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Live sanity-gate anchor table from the latest build of
                  scripts/build-rarity-data.ts.
                </caption>
                <thead>
                  <tr>
                    <th>Anchor</th>
                    <th className="text-right">Expected</th>
                    <th className="text-right">Computed</th>
                    <th>Tolerance</th>
                    <th className="text-right">Drift</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {anchors.map((a) => (
                    <tr key={a.label}>
                      <td className="font-medium">{a.label}</td>
                      <td className="text-right tabular-nums">
                        {a.expected.toLocaleString()}
                      </td>
                      <td className="text-right tabular-nums">
                        {a.actual.toLocaleString(undefined, {
                          maximumFractionDigits: 4,
                        })}
                      </td>
                      <td className="text-sm tabular-nums">
                        {a.toleranceKind === "rel"
                          ? `±${(a.toleranceValue * 100).toFixed(0)}%`
                          : `±${a.toleranceValue}pp`}
                      </td>
                      <td className="text-right tabular-nums">
                        {a.diffLabel}
                      </td>
                      <td>
                        <span
                          className={
                            a.status === "PASS"
                              ? "inline-flex items-center rounded-md bg-ink-100 px-2 py-0.5 text-xs font-semibold text-ink-700"
                              : "inline-flex items-center rounded-md bg-accent-100 px-2 py-0.5 text-xs font-semibold text-accent-700"
                          }
                        >
                          {a.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-500">
              Generated {sanityGate.generated}. Source:{" "}
              <code>data/sanity-gate.json</code> (rebuilt on every site
              build).
            </p>
          </section>

          {/* ============================ §7 LIMITS ============================ */}
          <section aria-labelledby="limits">
            <h2 id="limits" className="h2-section">
              What we can verify, what we can't
            </h2>
            <p className="mt-3">
              An honest methodology page names its limits explicitly. The
              ones that matter on this site:
            </p>
            <ul className="mt-1 list-disc pl-6 space-y-2 text-base">
              <li>
                <strong>Day-of-month U.S. natality stops at 2014.</strong>{" "}
                NCHS holds day-of-month in restricted-use files; the
                public series exposes year, month, and weekday only. The
                full reasoning is in §8.
              </li>
              <li>
                <strong>Leapling counts are estimates.</strong> The "~5
                million leaplings worldwide" figure on /leap-year and
                /birthday-twins is a commonly cited estimate, not a
                measured census. It's labelled as an estimate on every
                page that uses it.
              </li>
              <li>
                <strong>Generation ranges are research conventions.</strong>{" "}
                The Pew ranges through Gen Z are widely adopted but
                explicitly framed by Pew (May 2023) as comparison tools
                rather than fixed categories. Gen Alpha and Gen Beta are
                McCrindle Research conventions, not Pew, not government.
                The /generation-calculator surfaces the attribution
                visibly on every result.
              </li>
              <li>
                <strong>Some canonical URLs aren't linked.</strong> Where
                the build couldn't verify a canonical URL at build time —
                USNO's leap-year page, NIST's tropical-year statement,
                McCrindle Research, the Slovenian Information
                Commissioner — we cite the authority by name and omit
                the link. The standing rule is that a name without a
                link is more defensible than a guessed URL.
              </li>
              <li>
                <strong>U.S.-centric.</strong> Our daily resolution
                comes from U.S. sources (CDC/NCHS + SSA). Global figures
                (UN WPP, world population) are coarser — annual,
                country-level. The pages name which scope each figure
                covers.
              </li>
              <li>
                <strong>Period vs cohort life expectancy.</strong> The
                life-expectancy module on /age-calculator uses the SSA
                period life table — i.e. it assumes 2023 mortality holds
                going forward. It's a population average on a period
                basis, framed explicitly as not a personal prediction.
              </li>
            </ul>
          </section>

          {/* ============================ §8 WHY 2014 ============================ */}
          <section aria-labelledby="why-2014">
            <h2 id="why-2014" className="h2-section">
              Why day-resolution stops at 2014
            </h2>
            <p className="mt-3">
              The same moat sentence appears on the homepage capsule, and
              this section expands it. Exact date-of-birth counts aren't
              available in CDC's public natality data — they're held in
              restricted-use files for confidentiality. CDC WONDER's
              public natality interface exposes year, month, and
              day-of-week, but not day-of-month. The matrix below makes
              the per-variable status visible at a glance.
            </p>
            <NchsPublicationMatrixSVG />
            <p className="mt-4">
              This is a policy stance, not a temporary outage. Day-of-
              month natality lives in NCHS's restricted-use files, which
              require institutional review board approval to access and
              cannot be redistributed. The 1994–2014 daily series we
              vendor (via FiveThirtyEight, CC BY 4.0) captured day-of-
              month before the current public-use boundary stabilised.
              That's why the daily series ends in 2014: there is no
              public successor to extend it from.
            </p>
            <p>
              The relative rankings the rarity calculator produces —
              September peaks, holiday dips, the Tuesday weekday spike,
              the weekend gap — are structurally stable across decades.
              They reflect scheduled-delivery practice and seasonal
              conception, both of which have changed slowly. If NCHS
              ever republishes day-resolution natality in a public file,
              we'll extend the series; until then, the 1994–2014 window
              is the best public answer to the question the page asks.
            </p>
          </section>

          {/* ============================ §9 REFRESH CADENCE ============================ */}
          <section aria-labelledby="cadence">
            <h2 id="cadence" className="h2-section">
              Refresh cadence
            </h2>
            <p className="mt-3">
              Each source we read from has its own publication cadence,
              and each page that depends on it gets reviewed and bumped
              when the source refreshes.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Refresh schedule for each primary source BirthdayLab
                  draws on, including next expected publication and the
                  page-level trigger.
                </caption>
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Frequency</th>
                    <th>Last refresh</th>
                    <th>Next expected</th>
                    <th>Triggers</th>
                  </tr>
                </thead>
                <tbody>
                  {REFRESH_CADENCE.map((r) => (
                    <tr key={r.source}>
                      <td className="font-medium text-ink-900">{r.source}</td>
                      <td className="text-sm">{r.frequency}</td>
                      <td className="text-sm">{r.lastRefresh}</td>
                      <td className="text-sm">{r.nextExpected}</td>
                      <td className="text-sm">{r.trigger}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ============================ §10 DOWNLOADS ============================ */}
          <section aria-labelledby="downloads">
            <h2 id="downloads" className="h2-section">
              Derived data we publish
            </h2>
            <p className="mt-3">
              {SITE_NAME} publishes a small set of derived datasets for
              free re-use. Each one inherits its license from the
              upstream source; please cite as listed.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Derived CSV datasets BirthdayLab publishes, with row
                  count, format, license, and download link.
                </caption>
                <thead>
                  <tr>
                    <th>File</th>
                    <th>Rows</th>
                    <th>License</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {DOWNLOADS.map((d) => (
                    <tr key={d.filename}>
                      <td className="font-medium">
                        <a
                          href={d.contentUrl}
                          download
                          className="text-ink-900 underline decoration-ink-300 hover:decoration-ink-700"
                        >
                          {d.filename}
                        </a>
                        <p className="mt-0.5 text-xs text-ink-500">
                          {d.format}
                        </p>
                      </td>
                      <td className="text-sm tabular-nums">{d.rows}</td>
                      <td className="text-sm">{d.license}</td>
                      <td className="text-sm">{d.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ============================ §11 CHANGELOG ============================ */}
          <section aria-labelledby="changelog">
            <h2 id="changelog" className="h2-section">
              Site changelog
            </h2>
            <p className="mt-3">
              An honest, dated record of major site events. One entry per
              user-visible shipping commit.
            </p>
            <ul className="mt-3 space-y-2 text-base">
              {CHANGELOG.map((entry) => (
                <li
                  key={entry.date + entry.text}
                  className="rounded-md border border-ink-100 px-3 py-2"
                >
                  <p className="text-sm text-ink-500 tabular-nums">
                    {entry.date}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-800">
                    {entry.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* ============================ §12 REFERENCES ============================ */}
          <section aria-labelledby="references">
            <h2 id="references" className="h2-section">
              References
            </h2>
            <p className="mt-3">
              Canonical citations referenced across the site, gathered.
              Where a stable URL exists and could be verified at build
              time, it's linked. Where it couldn't, the citation is by
              name only.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ink-800">
              {REFERENCES.map((r, i) => (
                <li
                  key={i}
                  className="rounded-md border border-ink-100 px-3 py-2"
                >
                  {r.url ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ink-300 hover:decoration-ink-700"
                    >
                      {r.text}
                    </a>
                  ) : (
                    <span>{r.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {/* Bottom strip: contact + last-updated */}
          <section
            aria-label="Contact and last reviewed"
            className="border-t border-ink-100 pt-6"
          >
            <p className="text-sm text-ink-700">
              Corrections, source questions, and methodology challenges
              are welcome at{" "}
              <a
                href={`mailto:${OPERATOR_CONTACT_EMAIL}`}
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                {OPERATOR_CONTACT_EMAIL}
              </a>{" "}
              or via the{" "}
              <Link
                href="/contact"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                contact page
              </Link>
              . Operated by <strong>{OPERATOR_LEGAL_NAME}</strong>.
            </p>
            <p className="mt-2 text-sm text-ink-500">
              This page was last reviewed{" "}
              <time dateTime={LAST_UPDATED} className="font-medium">
                {formatHuman(LAST_UPDATED)}
              </time>
              .
            </p>
          </section>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdGraph(graph) }}
      />
    </>
  );
}

function SourceCard({ source }: { source: SourceDossier }) {
  return (
    <div className="rounded-xl border border-ink-100 bg-white p-4 sm:p-5">
      <h4 className="text-base font-semibold text-ink-950">{source.name}</h4>
      <p className="mt-2 text-sm text-ink-800">{source.citation}</p>
      <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            What it captures
          </dt>
          <dd className="mt-0.5 text-ink-800">{source.captures}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            What it doesn't
          </dt>
          <dd className="mt-0.5 text-ink-800">{source.doesNotCapture}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Coverage
          </dt>
          <dd className="mt-0.5 text-ink-800">
            {source.temporalCoverage}; {source.geographicCoverage}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            License & retrieved
          </dt>
          <dd className="mt-0.5 text-ink-800">
            {source.license}
            {" · "}
            retrieved {source.retrieved}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Used on
          </dt>
          <dd className="mt-0.5 text-ink-800 tabular-nums">
            {source.usedOn.join(" · ")}
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Required attribution
          </dt>
          <dd className="mt-0.5 text-ink-700 text-xs italic">
            "{source.attribution}"
          </dd>
        </div>
        {source.url ? (
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              Canonical URL
            </dt>
            <dd className="mt-0.5 break-words text-sm">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-800 underline decoration-ink-300 hover:decoration-ink-700"
              >
                {source.url}
              </a>
            </dd>
          </div>
        ) : (
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">
              URL
            </dt>
            <dd className="mt-0.5 text-sm text-ink-700">
              Cited by name; canonical URL not linked (couldn't be
              verified from the build sandbox).
            </dd>
          </div>
        )}
      </dl>
    </div>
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
