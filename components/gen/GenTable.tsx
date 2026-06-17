import {
  GENERATIONS,
  labelForSource,
  type GenerationSource,
} from "@/lib/generations";

/**
 * Full attributed generation table. Static SSR — so featured-snippet and
 * AI-Overview extractors see every range + every source in the initial
 * HTML. The McCrindle rows are visibly distinct (chip styling) per the
 * dossier's integrity requirement.
 */
export default function GenTable() {
  return (
    <figure className="mt-6">
      <div className="overflow-x-auto rounded-lg border border-ink-100">
        <table className="w-full text-sm tabular-nums">
          <caption className="sr-only">
            Generation birth years, with each range attributed to its source
            (Pew Research Center, McCrindle Research, or pre-Pew naming
            convention).
          </caption>
          <thead className="bg-ink-50">
            <tr>
              <th
                scope="col"
                className="px-3 py-2 text-left font-semibold text-ink-700"
              >
                Generation
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-right font-semibold text-ink-700"
              >
                Birth years
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-left font-semibold text-ink-700"
              >
                Source
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {GENERATIONS.map((g) => (
              <tr key={g.id}>
                <td className="px-3 py-2 font-medium text-ink-900">
                  {g.name}
                </td>
                <td className="px-3 py-2 text-right text-ink-900">
                  {g.startYear}–{g.endYear}
                </td>
                <td className="px-3 py-2 text-left text-ink-700">
                  <SourceChip source={g.source} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-xs text-ink-500">
        Pew Research Center defines Silent through Gen Z. Generation Alpha
        and Generation Beta are McCrindle Research labels — not Pew, not
        government. Greatest / G.I. is a pre-Pew naming convention.
      </figcaption>
    </figure>
  );
}

export function SourceChip({ source }: { source: GenerationSource }) {
  const cls =
    source === "pew"
      ? "bg-ink-100 text-ink-800"
      : source === "mccrindle"
        ? "bg-accent-100/70 text-accent-700"
        : "bg-white text-ink-600 border border-ink-200";
  const star = source === "mccrindle" ? "★ " : "";
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${cls}`}
    >
      {star}
      {labelForSource(source)}
    </span>
  );
}
