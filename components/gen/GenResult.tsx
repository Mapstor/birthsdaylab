"use client";

import Link from "next/link";
import GenTimelineSVG from "@/components/gen/GenTimelineSVG";
import { SourceChip } from "@/components/gen/GenTable";
import {
  ageRangeFor,
  cuspFor,
  GENERATIONS,
  labelForSource,
  lookupGenerations,
  MAX_YEAR,
  MIN_YEAR,
} from "@/lib/generations";

type Props = {
  year: number;
};

/**
 * Result block. Branches on:
 *   - out-of-range → polite "no labeled generation defined" message
 *   - single match → headline + source chip + cusp note (if any)
 *   - two matches (the 2010–2012 Gen Z/Alpha overlap) → BOTH headlines,
 *     both source chips, equal weight — the dossier's signature framing
 *
 * Embeds the timeline with the user's year marked. No double-render
 * concern: the body timeline is suppressed by the page when initialResult
 * is set, so only this in-result instance shows on a deep-link.
 */
export default function GenResult({ year }: Props) {
  const matches = lookupGenerations(year);

  if (matches.length === 0) {
    return (
      <div className="card p-6 sm:p-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
          Result for {year}
        </p>
        <p className="text-2xl sm:text-3xl font-semibold text-ink-950">
          No labeled generation defined for {year}.
        </p>
        <p className="text-sm text-ink-700">
          {year < MIN_YEAR ? (
            <>
              Before {MIN_YEAR}, the conventional generation labels used
              on this page don't apply. The first labeled cohort here is
              the Greatest Generation ({GENERATIONS[0].startYear}–
              {GENERATIONS[0].endYear}), and labels for earlier cohorts
              (e.g. the "Lost Generation") aren't standardised across
              sources.
            </>
          ) : (
            <>
              After {MAX_YEAR}, no named generation has been defined here.
              Pew Research Center has not named Gen Z's successors, and
              McCrindle Research's most recent label is Generation Beta
              ({GENERATIONS[GENERATIONS.length - 1].startYear}–
              {GENERATIONS[GENERATIONS.length - 1].endYear}).
            </>
          )}
        </p>
      </div>
    );
  }

  const cusp = cuspFor(year);
  const age = ageRangeFor(year);
  const ageString =
    age === null ? null : age.min === age.max ? `${age.max}` : `${age.min}–${age.max}`;
  const overlap = matches.length > 1;

  return (
    <div className="card p-6 sm:p-8 space-y-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        Result for {year}
      </p>

      {overlap ? (
        <>
          <p className="text-3xl sm:text-4xl font-semibold leading-tight text-ink-950">
            You're{" "}
            <span className="text-accent-600">{matches[0].name}</span>
            <span className="text-ink-500"> and/or </span>
            <span className="text-accent-600">{matches[1].name}</span>.
          </p>
          <p className="text-sm text-ink-700">
            The 2010–2012 birth years sit in a documented overlap: Pew
            Research Center extends Gen Z to 2012, while McCrindle
            Research starts Gen Alpha at 2010. Two frameworks, both
            right.
          </p>
        </>
      ) : (
        <p className="text-4xl sm:text-5xl font-semibold leading-tight text-ink-950">
          You're{" "}
          <span className="text-accent-600">{matches[0].headlineForm}</span>
          .
        </p>
      )}

      <ul className="grid gap-2 text-sm text-ink-800 sm:grid-cols-2">
        {matches.map((m) => (
          <li
            key={m.id}
            className="rounded-md border border-ink-100 bg-ink-50/60 px-3 py-2"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium text-ink-900">{m.name}</span>
              <SourceChip source={m.source} />
            </div>
            <div className="mt-1 tabular-nums text-ink-600">
              {m.startYear}–{m.endYear}
              <span className="ml-2 text-ink-500">
                ({labelForSource(m.source)})
              </span>
            </div>
          </li>
        ))}
      </ul>

      {cusp ? (
        <p className="rounded-md bg-ink-50 px-4 py-3 text-sm text-ink-700">
          {year} sits on the <strong>{cusp.betweenLabel}</strong> cusp —
          informally called a "<strong>{cusp.name}</strong>" ({cusp.startYear}
          –{cusp.endYear}). Cusp labels are popular conversational shorthand,
          not official generation categories.
        </p>
      ) : null}

      {ageString ? (
        <p className="text-sm text-ink-700">
          Someone born in {year} is currently <strong>{ageString}</strong>{" "}
          years old (depending on whether the birthday has passed this
          year).
        </p>
      ) : null}

      <GenTimelineSVG markedYear={year} />

      <ProfileMesh year={year} matches={matches} />
    </div>
  );
}

function ProfileMesh({
  year,
  matches,
}: {
  year: number;
  matches: ReturnType<typeof lookupGenerations>;
}) {
  return (
    <div className="border-t border-ink-100 pt-4 text-sm text-ink-600">
      <p>
        For an exact age + life-expectancy lens on the same year, use the{" "}
        <Link
          href={`/age-calculator?dob=${year}-01-01`}
          className="underline decoration-ink-300 hover:decoration-ink-700"
        >
          Age Calculator
        </Link>
        . The day-level rarity story is on the{" "}
        <Link
          href="/"
          className="underline decoration-ink-300 hover:decoration-ink-700"
        >
          Birthday Rarity Calculator
        </Link>
        {matches.some((m) => m.id === "boomers") ? (
          <>
            ; the Baby Boom that names this generation is on{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
            </Link>
          </>
        ) : null}
        .
      </p>
    </div>
  );
}
