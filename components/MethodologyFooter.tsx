import Link from "next/link";
import {
  CC_BY_4_URL,
  FTE_ATTRIBUTION,
  FTE_REPO_URL,
  LAST_UPDATED,
  NCHS_DB200,
} from "@/lib/constants";

export default function MethodologyFooter() {
  return (
    <section
      aria-labelledby="methodology"
      className="container-page mt-16 border-t border-ink-100 pt-10"
    >
      <div className="mx-auto max-w-3xl">
        <h2 id="methodology" className="h2-section">
          How this page is built
        </h2>
        <p className="mt-3 prose-body">
          Every figure on this page traces to a primary source. The day-by-day
          rankings come from the FiveThirtyEight U.S. births dataset, which
          stitches together CDC/NCHS natality records (1994–2003) and U.S.
          Social Security Administration records (2004–2014) into a continuous
          21-year series of <strong>85,386,227</strong> births. We aggregated
          that file ourselves; the dossier's anchor figures are checked
          against the computation at build time and the build refuses to run
          if any of them drifts by more than 1%.
        </p>
        <p className="mt-3 prose-body">
          "Rarity" here means relative frequency by calendar date. For the
          365 non-leap dates we report the average number of U.S. births on
          that date per year (rank 1 is the most common). February 29 is held
          out and reported separately as a share of all births — a leap day's
          per-occurrence average is not directly comparable to a non-leap
          date's, because it only occurs once every four years. The "how many
          people share my birthday" figure is the same average expressed in
          plain language.
        </p>
        <p className="mt-3 prose-body">
          The series cannot be extended past 2014. CDC WONDER's public
          natality interface no longer exposes day-of-month for confidentiality
          reasons, so no analyst — us or anyone else — can compute fresh
          calendar-date counts from the same data. Relative date rankings
          (September peaks, holiday dips, the weekday gap) are highly stable
          over time, so the rankings are not stale; the underlying U.S. birth
          rate has of course continued to decline.
        </p>

        <div className="mt-6 rounded-xl bg-ink-50 border border-ink-100 p-4 sm:p-5">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
            Sources
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-ink-800">
            <li>
              <strong>Birth-date frequency, U.S., 1994–2014 — </strong>
              <a
                href={FTE_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                FiveThirtyEight `births` dataset (GitHub)
              </a>{" "}
              · CDC/NCHS natality + SSA records · License:{" "}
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
              <strong>Mechanism behind the weekday and holiday dips — </strong>
              {NCHS_DB200.citation}{" "}
              <a
                href={NCHS_DB200.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                ({NCHS_DB200.label})
              </a>
              .
            </li>
          </ul>
          <p className="mt-4 text-xs text-ink-500">
            Required attribution: {FTE_ATTRIBUTION}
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
          for the dataset registry and refresh cadence. This page was last
          reviewed{" "}
          <time dateTime={LAST_UPDATED} className="font-medium text-ink-700">
            {formatHuman(LAST_UPDATED)}
          </time>
          .
        </p>
      </div>
    </section>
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
