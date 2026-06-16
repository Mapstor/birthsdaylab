import { RARITY } from "@/lib/rarity";

/**
 * The 12-month ranking table. Static SSR; shows BOTH columns (avg/day and
 * total share) so scan-readers see the full picture without flipping the
 * interactive toggle on the chart. Rows are ordered by avg births/day
 * (the fair "most common month to be born" measure) — September first.
 *
 * Columns:
 *   Rank · Month · Avg births/day · % of all births
 *
 * Sources are sanity-gated in scripts/build-rarity-data.ts.
 */
export default function MonthRankingTable() {
  const rows = [...RARITY.monthly].sort((a, b) => b.avgPerDay - a.avgPerDay);
  const augTotalRank =
    [...RARITY.monthly]
      .sort((a, b) => b.share - a.share)
      .findIndex((m) => m.month === 8) + 1;

  return (
    <figure className="mt-6">
      <div className="overflow-x-auto rounded-lg border border-ink-100">
        <table className="w-full text-sm tabular-nums">
          <caption className="sr-only">
            U.S. births by calendar month, 1994–2014, ranked by average births
            per day. The August total-share rank ({augTotalRank}) differs from
            its per-day rank because August has 31 days.
          </caption>
          <thead className="bg-ink-50">
            <tr>
              <th
                scope="col"
                className="px-3 py-2 text-left font-semibold text-ink-700"
              >
                Rank (per day)
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-left font-semibold text-ink-700"
              >
                Month
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-right font-semibold text-ink-700"
              >
                Avg births / day
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-right font-semibold text-ink-700"
              >
                % of all births
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map((m, i) => {
              const isPerDayLeader = i === 0;
              const isTotalLeader = m.month === 8;
              const isPerDayLow = i === rows.length - 1;
              return (
                <tr
                  key={m.month}
                  className={isPerDayLeader ? "bg-accent-50/60" : ""}
                >
                  <td className="px-3 py-2 text-ink-600">{i + 1}</td>
                  <td className="px-3 py-2 font-medium text-ink-900">
                    {m.name}
                    {isPerDayLow ? (
                      <span className="ml-2 text-xs text-ink-500">
                        (lowest)
                      </span>
                    ) : null}
                  </td>
                  <td className="px-3 py-2 text-right text-ink-900">
                    {Math.round(m.avgPerDay).toLocaleString()}
                  </td>
                  <td className="px-3 py-2 text-right text-ink-900">
                    {(m.share * 100).toFixed(2)}%
                    {isTotalLeader ? (
                      <span className="ml-2 text-xs text-accent-700">
                        ← total leader
                      </span>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-xs text-ink-500">
        U.S. births by calendar month, 1994–2014. Ranked by average births per
        day; August leads by total count because it has 31 days. Source:
        FiveThirtyEight (CDC/NCHS, SSA), CC BY 4.0.
      </figcaption>
    </figure>
  );
}
