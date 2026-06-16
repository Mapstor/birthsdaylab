"use client";

import { useEffect, useMemo, useState } from "react";
import ProbabilityCurveSVG from "./ProbabilityCurveSVG";
import RoomSimulationGridSVG from "./RoomSimulationGridSVG";
import {
  formatProb,
  mulberry32,
  pAtLeastTwoShare,
  pSomeoneSharesYours,
} from "@/lib/paradox";
import SlideCountUp from "@/components/anim/SlideCountUp";
import { SITE_URL } from "@/lib/constants";

type Props = {
  n: number;
  shareUrl: string;
};

type Entry = { idx: number; mmdd: string; longDate: string };
type Sim = {
  entries: Entry[];
  groups: Map<string, number[]>;
};

const MONTHS = [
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

function dayOfYearToMMDD(doy: number): { mmdd: string; longDate: string } {
  // doy: 1..365 (Feb 29 excluded from this sim, matching the dossier framing).
  const cum = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365];
  let m = 1;
  for (let i = 1; i < cum.length; i++) {
    if (doy <= cum[i]) {
      m = i;
      break;
    }
  }
  const day = doy - cum[m - 1];
  const mmdd = `${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const longDate = `${MONTHS[m - 1].slice(0, 3)} ${day}`;
  return { mmdd, longDate };
}

function runOneTrial(n: number, rng: () => number): boolean {
  const seen = new Uint8Array(365);
  for (let i = 0; i < n; i++) {
    const idx = Math.floor(rng() * 365);
    if (seen[idx]) return true;
    seen[idx] = 1;
  }
  return false;
}

function simulateRoom(n: number, rng: () => number): Sim {
  const entries: Entry[] = [];
  const groups = new Map<string, number[]>();
  for (let i = 0; i < n; i++) {
    const doy = Math.floor(rng() * 365) + 1;
    const { mmdd, longDate } = dayOfYearToMMDD(doy);
    entries.push({ idx: i, mmdd, longDate });
    const arr = groups.get(mmdd) ?? [];
    arr.push(i);
    groups.set(mmdd, arr);
  }
  return { entries, groups };
}

export default function ParadoxResultBlock({ n, shareUrl }: Props) {
  const p = pAtLeastTwoShare(n);
  const pYours = pSomeoneSharesYours(n);

  // Cumulative "Run many" tally — empirical vs theoretical
  const [totalRuns, setTotalRuns] = useState(0);
  const [totalHits, setTotalHits] = useState(0);
  const [sim, setSim] = useState<Sim | null>(null);

  // Re-seed the PRNG once on mount + each time the user changes n. We use
  // Math.random for the seed so each session is fresh but reproducible
  // within a session.
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9));
  useEffect(() => {
    // Reset tally when n changes (different distribution).
    setTotalRuns(0);
    setTotalHits(0);
    setSim(null);
    setSeed(Math.floor(Math.random() * 1e9));
  }, [n]);

  const rng = useMemo(() => mulberry32(seed), [seed]);

  const runOnce = () => {
    const s = simulateRoom(n, rng);
    const collided = Array.from(s.groups.values()).some(
      (arr) => arr.length > 1
    );
    setSim(s);
    setTotalRuns((r) => r + 1);
    setTotalHits((h) => h + (collided ? 1 : 0));
  };

  const runMany = (count: number) => {
    let hits = 0;
    for (let i = 0; i < count - 1; i++) {
      if (runOneTrial(n, rng)) hits += 1;
    }
    // Last trial: keep its visualisation.
    const s = simulateRoom(n, rng);
    const collidedLast = Array.from(s.groups.values()).some(
      (arr) => arr.length > 1
    );
    setSim(s);
    setTotalRuns((r) => r + count);
    setTotalHits((h) => h + hits + (collidedLast ? 1 : 0));
  };

  const reset = () => {
    setTotalRuns(0);
    setTotalHits(0);
    setSim(null);
    setSeed(Math.floor(Math.random() * 1e9));
  };

  const empiricalPct =
    totalRuns > 0 ? ((totalHits / totalRuns) * 100).toFixed(2) : "—";

  return (
    <div className="mt-8 space-y-10" data-result="true">
      {/* Headline */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
          In a room of {n}
        </p>
        <p className="mt-1 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-ink-950">
          <span className="text-accent">{formatProb(p)}</span> chance two
          people share a birthday.
        </p>
        <p className="mt-3 text-base sm:text-lg text-ink-700 max-w-2xl">
          A room of {n} people contains <strong>{(n * (n - 1)) / 2}</strong>{" "}
          possible pairs — each one a chance to match. For comparison, the
          probability that any of {n - 1} <em>other</em> people in this room
          shares <em>your</em> specific birthday is just{" "}
          <strong>{formatProb(pSomeoneSharesYours(n - 1))}</strong>.
        </p>
      </div>

      {/* Marked probability curve */}
      <div className="card p-4 sm:p-6">
        <ProbabilityCurveSVG
          markedN={n}
          ariaDescription={`Probability curve with the user's group size n=${n} marked at ${(p * 100).toFixed(2)} percent.`}
        />
        <p className="mt-3 text-sm text-ink-500">
          Curve: the probability of at least one matching pair as the group
          grows from 1 to 100 people. Your point sits at n={n}.
        </p>
      </div>

      {/* Room-simulation grid */}
      <div className="card p-4 sm:p-6">
        <h3 className="h3-sub mb-3">Simulate a room of {n}</h3>
        <p className="prose-body">
          Hit <strong>Simulate</strong> to randomly assign {n} birthdays.
          Repeats build an empirical estimate underneath the curve — given
          enough runs, the rate of "at least one match" converges on{" "}
          <strong>{formatProb(p)}</strong>.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={runOnce}>
            Simulate a room
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-900 font-semibold px-5 py-3 hover:border-ink-300"
            onClick={() => runMany(100)}
          >
            +100 more
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-900 font-semibold px-5 py-3 hover:border-ink-300"
            onClick={() => runMany(1000)}
          >
            +1,000 more
          </button>
          {totalRuns > 0 && (
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-700 font-medium px-5 py-3 hover:border-ink-300"
              onClick={reset}
            >
              Reset
            </button>
          )}
        </div>

        {totalRuns > 0 && (
          <div className="mt-5 rounded-xl bg-ink-50 border border-ink-100 p-4 grid sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Simulations run
              </p>
              <p className="mt-1 text-2xl font-semibold text-ink-950 tabular-nums">
                {/* SlideCountUp: the +100/+1000 buttons jump the total,
                    SlideCountUp eases the displayed value to the new
                    target so the change reads as a live count-up, not
                    a snap. */}
                <SlideCountUp
                  to={totalRuns}
                  format={(v) => Math.round(v).toLocaleString()}
                  epsilon={0.4}
                />
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Empirical rate
              </p>
              <p className="mt-1 text-2xl font-semibold text-accent-600 tabular-nums">
                <SlideCountUp
                  to={(totalHits / totalRuns) * 100}
                  format={(v) => v.toFixed(2) + "%"}
                />
              </p>
              <p className="text-xs text-ink-500">
                {totalHits.toLocaleString()} of{" "}
                {totalRuns.toLocaleString()} had a match
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Theoretical
              </p>
              <p className="mt-1 text-2xl font-semibold text-ink-950 tabular-nums">
                {formatProb(p)}
              </p>
              <p className="text-xs text-ink-500">
                from the closed-form formula
              </p>
            </div>
          </div>
        )}

        {sim && (
          <div className="mt-5">
            <RoomSimulationGridSVG
              entries={sim.entries}
              collisionGroupIdx={sim.groups}
            />
            <p className="mt-2 text-sm text-ink-500">
              Each card is one randomly assigned birthday. Cards with the
              same date share a coloured outline and a "match!" pill so the
              result reads without colour. Feb 29 is set aside for this
              simulator (365 equally likely days).
            </p>
          </div>
        )}
      </div>

      {/* Misconception callout */}
      <div className="card p-4 sm:p-6">
        <h3 className="h3-sub mb-2">
          Why the paradox feels wrong
        </h3>
        <p className="prose-body">
          People intuitively picture someone matching <em>their own</em>{" "}
          birthday. That probability really is small — only{" "}
          <strong>{formatProb(pSomeoneSharesYours(n - 1))}</strong> in a room
          of {n}. But the classic problem counts every possible pair: a
          room of {n} contains{" "}
          <strong>{((n * (n - 1)) / 2).toLocaleString()}</strong> of them,
          and each one is a fresh chance to match. The 50% threshold lands
          at exactly 23 because that's where C(n, 2) hits 253.
        </p>
      </div>

      {/* Share */}
      <div className="card p-4 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          Share this result
        </p>
        <div className="mt-2 flex flex-col sm:flex-row gap-3">
          <input
            readOnly
            value={shareUrl}
            aria-label="Shareable URL"
            className="flex-1 select-field tabular-nums"
            onFocus={(e) => e.currentTarget.select()}
          />
          <button
            type="button"
            className="btn-primary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(shareUrl);
              } catch {
                /* ignore */
              }
            }}
          >
            Copy link
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper exported for the page's SSR fallback computation
export function urlFor(n: number): string {
  return `${SITE_URL}/birthday-paradox?n=${n}`;
}
