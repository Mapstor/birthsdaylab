type QA = { q: string; a: string };

export default function FAQ({ items }: { items: QA[] }) {
  return (
    <div className="mt-6 divide-y divide-ink-100 border-y border-ink-100">
      {items.map((it) => (
        <details key={it.q} className="group py-4">
          <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-lg font-semibold text-ink-950">
            <span>{it.q}</span>
            <span
              aria-hidden
              className="mt-1 inline-block w-5 h-5 shrink-0 rounded-full bg-ink-100 text-ink-700 text-sm leading-5 text-center group-open:bg-accent group-open:text-white"
            >
              ?
            </span>
          </summary>
          <div className="mt-3 prose-body">
            <p>{it.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
