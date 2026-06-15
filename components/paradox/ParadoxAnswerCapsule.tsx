import {
  CLASSIC_TABLE_ROWS,
  YOURS_TABLE_ROWS,
  formatProb,
  pAtLeastTwoShare,
  pSomeoneSharesYours,
} from "@/lib/paradox";

/**
 * Static answer-first capsule + the full dossier §3 probability table —
 * crawlable / AI-extractable in SSR HTML regardless of slider state. This
 * is the page's load-bearing crawlable content; the live slider that sits
 * below it only enhances it.
 */
export default function ParadoxAnswerCapsule() {
  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            In a room of just <strong>23 people</strong>, the probability that
            at least two share a birthday is{" "}
            <strong>{formatProb(pAtLeastTwoShare(23))}</strong> — better than
            even odds. At <strong>57</strong> it's{" "}
            {formatProb(pAtLeastTwoShare(57))}; at <strong>70</strong> it's{" "}
            {formatProb(pAtLeastTwoShare(70))}. It feels impossible because
            we instinctively picture someone matching <em>our own</em>{" "}
            birthday — which really does need about{" "}
            <strong>253 other people</strong> for a 50% chance — but the
            paradox counts every possible pair, and 23 people make{" "}
            <strong>253 pairs</strong>.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
                Any two share — the classic problem
              </h2>
              <table className="data-table mt-2">
                <thead>
                  <tr>
                    <th>Group size</th>
                    <th className="text-right">P(at least two share)</th>
                  </tr>
                </thead>
                <tbody>
                  {CLASSIC_TABLE_ROWS.map((r) => {
                    const p = pAtLeastTwoShare(r.n);
                    const isYes = r.emphasis === "yes";
                    return (
                      <tr
                        key={r.n}
                        className={
                          isYes
                            ? "bg-accent-100/60 ring-1 ring-accent-300/60"
                            : ""
                        }
                      >
                        <td className={isYes ? "font-semibold" : ""}>
                          {isYes && (
                            <span aria-hidden className="mr-1.5">▸</span>
                          )}
                          {r.n} people
                          {r.emphasis === "first" && (
                            <span className="ml-2 text-xs text-ink-500">
                              first past{" "}
                              {p >= 0.999 ? "99.9%" : p >= 0.99 ? "99%" : "90%"}
                            </span>
                          )}
                        </td>
                        <td className="text-right tabular-nums">
                          {formatProb(p)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-ink-500">
                P(no shared) = ∏ (365−k)/365 across k=0..n−1.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-700">
                Someone shares <em>your</em> birthday
              </h2>
              <table className="data-table mt-2">
                <thead>
                  <tr>
                    <th>Other people</th>
                    <th className="text-right">P(someone matches you)</th>
                  </tr>
                </thead>
                <tbody>
                  {YOURS_TABLE_ROWS.map((r) => {
                    const p = pSomeoneSharesYours(r.n);
                    const isYes = r.emphasis === "yes";
                    return (
                      <tr
                        key={r.n}
                        className={
                          isYes
                            ? "bg-accent-100/60 ring-1 ring-accent-300/60"
                            : ""
                        }
                      >
                        <td className={isYes ? "font-semibold" : ""}>
                          {isYes && (
                            <span aria-hidden className="mr-1.5">▸</span>
                          )}
                          {r.n} others
                        </td>
                        <td className="text-right tabular-nums">
                          {formatProb(p)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-ink-500">
                P(at least one matches you) = 1 − (364/365)<sup>n</sup>.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-ink-500">
            Both 253s — the number of pairs in a 23-person room and the
            number of others needed for a 50% chance of matching you — come
            from the same combinatorics.
          </p>
        </div>
      </div>
    </section>
  );
}
