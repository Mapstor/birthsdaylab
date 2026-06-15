import type { Metadata } from "next";
import Link from "next/link";
import {
  CC_BY_4_URL,
  FTE_ATTRIBUTION,
  FTE_REPO_URL,
  LAST_UPDATED,
  NCHS_DB200,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { RARITY } from "@/lib/rarity";
import {
  articleRarity,
  breadcrumbList,
  jsonLdGraph,
} from "@/lib/schema";

const TITLE = "Methodology and data sources";
const DESCRIPTION =
  "How BirthdayLab computes its figures, the primary sources behind each tool, licensing, refresh cadence, and the build-time sanity checks.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/methodology` },
};

export default function MethodologyPage() {
  const pageUrl = `${SITE_URL}/methodology`;
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Methodology", url: pageUrl },
    ]),
    articleRarity({
      title: TITLE,
      description: DESCRIPTION,
      url: pageUrl,
    }),
  ];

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
            {SITE_NAME} is built on a small set of primary sources. Every
            number on the site has to trace to one of them, and every page
            cites the one it depends on. This page documents the rules and
            the registry.
          </p>
        </div>
      </section>

      <article className="container-page mt-10">
        <div className="mx-auto max-w-prose prose-body space-y-10">
          <section aria-labelledby="rules">
            <h2 id="rules" className="h2-section">
              The rules behind every page
            </h2>
            <p className="mt-3">
              We have one editorial rule that overrides all the others: every
              figure traces to a primary source recorded in the page's
              research dossier, and if a fact can't be verified to a primary
              source it doesn't go on the page. We never present an estimate
              as a fact, never fabricate a quote, statistic, or credential,
              and never write first-person experience that didn't happen.
              Where a useful number genuinely doesn't exist in the source
              record, we omit it.
            </p>
            <p>
              Each page also runs against a content quality bar: an
              answer-first opening, every figure introduced in prose, no
              orphan tables or charts, and at least two meaningful inline
              SVGs that depict the page's actual data. The full standard is
              in our internal house-style document; the public summary is
              that we'd rather ship a smaller set of pages worth reading than
              a bigger set padded to a target.
            </p>
          </section>

          <section aria-labelledby="rarity">
            <h2 id="rarity" className="h2-section">
              How the Birthday Rarity Calculator is built
            </h2>
            <p className="mt-3">
              The rarity figures on the homepage come from the FiveThirtyEight
              `births` dataset, which stitches together two underlying
              sources: U.S. births by date from CDC/NCHS natality records
              (1994–2003) and from U.S. Social Security Administration records
              (2000–2014). We use CDC/NCHS for 1994–2003 and SSA for
              2004–2014, dropping the 2000–2003 SSA overlap so the series is
              a continuous 21 years of{" "}
              <strong>
                {RARITY.totals.totalBirths.toLocaleString()}
              </strong>{" "}
              U.S. births.
            </p>
            <p>
              For each non-leap calendar date we compute the average number
              of births on that date per year it occurred, then rank the 365
              non-leap dates from rank 1 (most common) to rank 365 (least
              common). "Percentile" on the page reflects how common a date is
              within those 365: higher percentile means more common.
              February 29 is held out of that ranking. Its per-occurrence
              average is fairly ordinary, but the share of people who carry
              that birthday is structurally low because the date itself only
              occurs once every four years; the page reports that share
              directly and frames the result accordingly.
            </p>
            <p>
              The build runs a sanity gate against the dossier-verified
              anchor figures (September 9 ≈ 12,301; December 25 ≈ 6,574; the
              Tuesday weekday peak ≈ 12,788; total ≈ 85,386,227 across the
              series; and several others). The build refuses to ship if any
              of them deviates by more than 1% from the computed value. As of
              this page's last review, every anchor matches the source within
              fractions of a percent.
            </p>
            <p>
              The series cannot be extended past 2014. CDC WONDER's public
              natality interface no longer exposes day-of-month, so day-by-day
              counts can no longer be computed from the underlying CDC data
              by us or anyone else. Relative date rankings — September peaks,
              holiday dips, the weekday gap — are highly stable over time,
              so the rankings are not stale even as the underlying U.S. birth
              rate has continued to decline. We will update the page if a
              primary source ever republishes day-of-month again.
            </p>
          </section>

          <section aria-labelledby="sources">
            <h2 id="sources" className="h2-section">
              Source registry
            </h2>
            <p className="mt-3">
              The full machine-readable registry lives in{" "}
              <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
                data/sources.json
              </code>
              . Each entry names the dataset, the upstream owner, the
              license, the temporal/geographic coverage, the retrieved-on
              date, and the on-page attribution string we're required to use.
            </p>

            <div className="mt-6 space-y-6">
              <div className="rounded-xl border border-ink-100 p-4 sm:p-5">
                <h3 className="h3-sub">
                  FiveThirtyEight U.S. births by date, 1994–2014
                </h3>
                <p className="mt-2 text-sm text-ink-700">
                  Source repository:{" "}
                  <a
                    href={FTE_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink-300 hover:decoration-ink-700"
                  >
                    fivethirtyeight/data/births
                  </a>{" "}
                  · Derived from CDC/NCHS natality (1994–2003) + SSA records
                  (2000–2014) · License:{" "}
                  <a
                    href={CC_BY_4_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink-300 hover:decoration-ink-700"
                  >
                    CC BY 4.0
                  </a>{" "}
                  · Retrieved: 2026-06-14 · Coverage: United States,
                  1994–2014.
                </p>
                <p className="mt-2 text-sm text-ink-700">
                  Required attribution: {FTE_ATTRIBUTION}
                </p>
              </div>

              <div className="rounded-xl border border-ink-100 p-4 sm:p-5">
                <h3 className="h3-sub">
                  NCHS Data Brief No. 200 — scheduled deliveries and birth
                  timing
                </h3>
                <p className="mt-2 text-sm text-ink-700">
                  {NCHS_DB200.citation} ·{" "}
                  <a
                    href={NCHS_DB200.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-ink-300 hover:decoration-ink-700"
                  >
                    cdc.gov/nchs/products/databriefs/db200.htm
                  </a>{" "}
                  · Used as the established demographic-research framing for
                  the weekday peak and the weekend/holiday dips on the
                  homepage.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="cadence">
            <h2 id="cadence" className="h2-section">
              Refresh cadence
            </h2>
            <p className="mt-3">
              The day-of-year frequency series is frozen at 2014 by source
              constraint. Annual U.S. natality series (births by month, by
              state, by mother's age) refresh once a year when CDC publishes
              the next natality release; the corresponding pages on{" "}
              {SITE_NAME} are reviewed and the "last reviewed" date is bumped
              at that point. International data follows the UN World
              Population Prospects release schedule.
            </p>
          </section>

          <section aria-labelledby="changelog">
            <h2 id="changelog" className="h2-section">
              Page changelog
            </h2>
            <ul className="mt-3 list-disc pl-6 space-y-2">
              <li>
                <time dateTime={LAST_UPDATED} className="font-medium">
                  {formatHuman(LAST_UPDATED)}
                </time>{" "}
                — initial publication of the rarity calculator and this
                methodology page.
              </li>
            </ul>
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
