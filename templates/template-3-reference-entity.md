# Template 3 — Reference / Entity page

Used by: zodiac (hub + 12 `[sign]`), birthstones (hub + 12 `[month]`), birth flowers (hub + 12 `[month]`), chinese zodiac (hub + 12 `[animal]`).

Facts-only reference pages. The anti-duplication discipline is critical: each of the 12 in a set is built from its OWN dossier with genuinely distinct content — never a shared paragraph with a variable swapped.

## Section order (spoke page)
1. **H1** = the entity's primary query (e.g. "Aries Dates", "January Birthstone").
2. **Answer-first capsule** stating the core verified fact (e.g. "Aries runs March 21 – April 19 in the tropical zodiac.").
3. **The entity's verified data** — dates/properties, presented as a small table + prose. Each fact sourced per 03-data-sources.md.
4. **2–3 SVGs depicting this specific entity** — e.g. a year-wheel band for the sign's date range; an illustrative diagram of the stone/flower; the animal's position in the 12-year cycle. Distinct per entity.
5. **Distinct body content** — genuinely different facts/context for THIS entity (history of the stone, the flower's traditional meaning with its source, the sign's date-band nuance across years). Written fresh per dossier.
6. **Sibling + hub interlinks** — link to the same-month/adjacent entity and up to the hub; pull into the profile mesh; breadcrumbs.
7. **Methodology + sources + last-updated.**

## Hub page
The hub (e.g. `/zodiac-signs`) carries: answer capsule for the head term, the date→entity tool, a complete overview table linking all 12 spokes, and a substantial sourced intro. Links down to every spoke.

## Framing rules (verified-or-omitted)
- Zodiac: conventional sun-sign dates as a calendrical/cultural fact; NO horoscope/personality/compatibility claims.
- Birthstones: state which list (modern per Jewelers of America/GIA); distinguish traditional/mystical where they differ.
- Birth flowers: label as "traditional"; cite the source; note disagreements between lists.
- Chinese zodiac: cite the lunar-new-year boundary; cultural fact, no fortune claims as fact.

## Schema
Article (+ Dataset where the page presents a real dataset, e.g. sign date ranges) + sitewide. Unique name/description/about per instance.

## Anti-duplication QA
Before commit, diff a spoke against its siblings: if more than the unavoidable scaffolding is shared wording, it fails. Each page must pass the information-gain test on its own.

## Phase-2 prerequisite
Each entity needs its own Keyword Planner pull (per-sign/month/animal) before its dossier + build. Do not build Phase 2 from the Phase-1 seed data alone.
