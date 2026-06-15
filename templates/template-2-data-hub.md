# Template 2 — Data / Hub article page

Used by: `/birth-statistics` (hub), `/birth-rate-trends`, `/birth-month`, `/birthday-twins`.

These are data-viz articles: real datasets, rendered as charts + tables, with prose explaining every figure. Heavy on information gain; this is where the natality authority is built.

## Section order
1. **H1** = primary query.
2. **Answer-first capsule** with the single headline stat + named source (e.g. "About 10,000–11,000 babies are born in the U.S. each day, per CDC natality data.").
3. **Lead chart** — the main interactive/SVG visualization, introduced and interpreted in prose immediately after.
4. **Core data sections** — each presents a slice (by month / state / year / weekday) as a chart and/or table, every number explained in prose. H2s phrased as real sub-queries.
5. **Downloadable CSV** of the underlying data (DataDownload in schema) — earns links + Dataset Search.
6. **Analysis / context** — what the trend means, why (sourced), caveats.
7. **Methodology + sources + last-updated.**
8. **FAQ** (question-variants) + **interlinks** (tight natality-cluster interlinking) + breadcrumbs.

## SVG / charts
2–3+ meaningful visualizations (trend line, ranked bars by month/state, calendar heatmap). Each introduced and read out in prose; no orphan charts. Annual refresh when CDC/UN release new data — bump dateModified.

## Schema
Article + Dataset (+ DataDownload for the CSV) + sitewide. See 02.

## Quality notes
- Every figure traces to CDC WONDER / UN WPP / World Bank per 03-data-sources.md, with the attribution string in the footer.
- Distinguish clearly between US and global figures.
- These pages genuinely support 2,000–4,000 words — use the depth, but only with real, sourced material.
