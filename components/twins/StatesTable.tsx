import { STATES, twinsInStateAvg } from "@/lib/twinsStates";

type Props = {
  className?: string;
};

/**
 * 51-row table (50 states + DC) of birthday-twin counts on the average
 * U.S. date, from Census Vintage 2024 populations.
 *
 * Static — shows the average-date count (population ÷ 365.25). The
 * ranking is by population and doesn't change with the user's date; the
 * surrounding prose tells the reader to multiply by their date's
 * multiplier for the personal count. Keeps §3 a static, scannable
 * reference rather than coupling it to the tool's reactive state.
 *
 * Top 5 (CA / TX / FL / NY / PA) are highlighted with accent rows.
 */
export default function StatesTable({ className }: Props) {
  // Alphabetical by default — easier to find any specific state. Top-5
  // membership is signalled by row class regardless of order.
  const top5Set = new Set(STATES.top5);
  const sorted = [...STATES.rows].sort((a, b) => a.state.localeCompare(b.state));

  return (
    <div className={className}>
      <div className="overflow-x-auto">
        <table className="data-table" aria-label="U.S. states by population (Census V2024), with average-date birthday-twin counts">
          <caption className="sr-only">
            Per-state population (U.S. Census Bureau, Vintage 2024) and
            estimated birthday twins on the average calendar date,
            computed as population divided by 365.25. The five most
            populous states (California, Texas, Florida, New York,
            Pennsylvania) are highlighted.
          </caption>
          <thead>
            <tr>
              <th className="text-left">State</th>
              <th className="text-right">Population (V2024)</th>
              <th className="text-right">Birthday twins, avg date</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => {
              const isTop5 = top5Set.has(r.state);
              return (
                <tr
                  key={r.state}
                  className={
                    isTop5 ? "bg-accent-50 font-semibold text-accent-700" : ""
                  }
                >
                  <td>{r.state}</td>
                  <td className="text-right tabular-nums">
                    {r.pop.toLocaleString()}
                  </td>
                  <td className="text-right tabular-nums">
                    {twinsInStateAvg(r.pop).toLocaleString()}
                  </td>
                </tr>
              );
            })}
            <tr className="border-t-2 border-ink-300 font-bold">
              <td>United States (50 states + DC)</td>
              <td className="text-right tabular-nums">
                {STATES.total.toLocaleString()}
              </td>
              <td className="text-right tabular-nums">
                {twinsInStateAvg(STATES.total).toLocaleString()}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-500">
        Source: {STATES.source.citation}, {STATES.source.column}. Top
        five by population highlighted ({STATES.top5.join(" · ")}).
        Multiply the average-date count by your date's frequency
        multiplier to personalize — September dates run ~10% above
        average, December 25 ~40% below.
      </p>
    </div>
  );
}
