# Template 1 — Tool / Calculator page

Used by: `/` (rarity, HERO), `/age-calculator`, `/birthday-countdown`, `/day-of-week-born`, `/generation-calculator`, `/leap-year`, `/birthday-paradox`.

Core mechanic: a visually impactful input panel + a prominent **Calculate** button. Results are hidden until Calculate is pressed; on press, reveal a rich result block that exceeds expectations. Substantial crawlable editorial sits below so the page has standalone value pre-interaction.

## Section order (top → bottom)

1. **H1** = the page's primary query.
2. **Answer-first capsule (static, ~60–100 words).** The direct, extractable answer to the primary query with its named source, present in the HTML before any interaction. Example (rarity): "The most common birthday in the U.S. is September 9; the rarest is February 29, followed by December 25 and January 1, based on U.S. births from 1994–2014 (FiveThirtyEight / CDC / SSA)."
3. **Input panel + Calculate button.** Big, friendly, mobile-first inputs (date pickers / selects). One clear primary action. No results shown yet.
4. **Result reveal (on Calculate).** Show, in this order:
   - Headline result (the single number/answer, large).
   - 1–2 **SVG charts** generated from the result (e.g. the year's distribution with the user's date marked; a rank gauge).
   - A supporting **table** (e.g. rank, percentile, count, comparison to most/least common).
   - Secondary stats (e.g. "you share it with ~X people born the same day in the U.S. per year").
   - The **profile mesh** links relevant to the input (weekday → /day-of-week-born, etc.).
   - A shareable result (deep-link URL + per-result OG image).
5. **Editorial body (static, crawlable).** Prose explaining how the tool works and what the data means, every number sourced and explained. H2/H3 phrased as real sub-queries. This is where most of the keyword targeting and the 2–3 page-level SVGs live. Length proportional to substance.
6. **Methodology + data sources.** How it's computed; source name, license, coverage; the required attribution string; last-updated date.
7. **Genuine FAQ.** Answers the question-variants from the keyword map (mirror in FAQPage schema only if visible here).
8. **Contextual interlinks** per 05-interlink-map.md + breadcrumbs.

## SVG requirements
≥2–3 total across result + body. Result charts are computed from the user input; body SVGs depict the page's general data (distribution curve, ranked bars, calendar heatmap, probability curve for the paradox). All with `<title>`/`<desc>`, legible without color alone.

## Schema
WebApplication (describe the tool) + Dataset (if data-backed) + Article (editorial section) + sitewide Organization/WebSite/BreadcrumbList. See 02-schema-spec.md.

## SEO/AI checklist (in addition to the global QA Gate)
- Static answer capsule present in initial HTML (don't hide the answer behind JS-only render).
- Tool interactive instantly; no CLS on result reveal (reserve space).
- Deep-linkable result; per-result OG image.
- Title ≤~60 chars, unique; human meta description.

## Pure-computation tools note
age / countdown / day-of-week / leap-year / paradox need no dataset — compute in code, explain the math in prose. Keep these tight and excellent; do not pad to a word target (see 01-content-quality-rules.md). The paradox page must plot the real probability curve and may state the standard result, explained step by step.

## Standing exceptions (learned in build — apply to all tool pages)
1. **Never render the same chart twice.** When a deep-link result is active, suppress the body version of any SVG that also appears (marked) in the result block. One component, two uses — not two near-identical charts on screen.
2. **Continuous/probability tools may update live.** The strict "hidden until Calculate" gate applies to the heavy interactive payload (a per-result reveal, a room simulation), not to a continuous value whose curve IS the explanation (e.g. the birthday-paradox probability curve). In that case the value/curve may update on slider input — but all key figures must still be present in the SSR HTML so they are crawlable without JS, and the answer-first capsule + any reference tables stay server-rendered regardless of slider state.
