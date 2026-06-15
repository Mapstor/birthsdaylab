# 03 — Data Sources (verified primary sources + attribution)

Every page's numbers come from one of these. Each entry: what it feeds, where to get it, license, the exact attribution string to print on-page, freshness, and limits. If a needed figure isn't sourced here or in the page dossier, it does not go on the page.

## 1. Day-of-year birth frequency — the HERO (rarity)

- **Feeds:** `/` rarity calculator, birthday-twins, anything ranking dates by frequency.
- **Source:** FiveThirtyEight `births` dataset on GitHub — two files: `US_births_1994-2003_CDC_NCHS.csv` and `US_births_2000-2014_SSA.csv`. Columns: year, month, date_of_month, day_of_week, births.
- **Derivation:** 1994–2003 from CDC/NCHS natality; 2000–2014 from Social Security Administration records.
- **License:** Creative Commons Attribution 4.0 (data); MIT (code). **Attribution is required.**
- **On-page attribution string:** "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2000–2014) records, used under CC BY 4.0."
- **Freshness / limits:** US-only; frozen at 1994–2014. CANNOT be refreshed — CDC WONDER's public natality exposes month and weekday only, not day-of-month (NCHS strips it for confidentiality). Relative date rankings are highly stable over time, so this does not go stale in any meaningful way. State clearly on-page that figures are US data, 1994–2014.
- **Methodology note for pages:** explain that "rarity" = relative birth frequency by calendar date; that Feb 29 is rarest largely because it occurs ~1/4 as often; and that holidays/scheduled-delivery effects drive the dips around Dec 25, Jan 1, Jul 4, Thanksgiving.

## 2. Births by month / weekday / state / year — natality

- **Feeds:** birth-statistics hub, birth-rate-trends, birth-month rarity, day-of-week-born context.
- **Source:** CDC WONDER Natality (https://wonder.cdc.gov/natality.html). Public, free.
- **Granularity available:** year (1995–2024 + provisional), month, day-of-week/weekend, state, county, mother's age, gestation, plurality. NOT day-of-month.
- **License:** US Government public data. Cite as source; honor the WONDER data-use agreement (no attempts to identify individuals; suppressed cells where count is small).
- **On-page attribution string:** "Source: CDC WONDER Natality, U.S. births [years]."
- **Freshness:** refresh annually when CDC releases the new natality year; bump the page's last-updated date.

## 3. Global births & birth rates

- **Feeds:** births-per-day (global framing), birth-rate-trends (international comparisons).
- **Sources:** UN World Population Prospects (population.un.org/wpp) and World Bank (data.worldbank.org, indicator SP.DYN.CBRT.IN — crude birth rate). Both public.
- **Attribution strings:** "Source: UN World Population Prospects [revision year]." / "Source: World Bank, crude birth rate (per 1,000)."
- **Note:** UN WPP is already in the populationpyramids pipeline — reuse it.

## 3a. Life expectancy by age (SSA period life table)

- **Feeds:** /age-calculator (life-expectancy module), any page contextualizing age/mortality.
- **Source:** SSA Period Life Table, 2023 (as used in the 2026 Trustees Report) — https://www.ssa.gov/oact/STATS/table4c6.html. Vendored at `data/ssa-period-life-table-2023.csv` (retrieved 2026-06-14).
- **License:** US Government public domain (SSA work).
- **On-page attribution string:** "Life-expectancy figures: SSA Period Life Table, 2023 (2026 Trustees Report)."
- **Granularity:** by exact age (0–119) and sex — average remaining years (life expectancy) + survivors per 100,000. CSV vendors ages 0–100; 101–119 negligible (link to SSA for full).
- **Required framing (wellbeing):** present strictly as a **population average on a period basis** (assumes 2023 mortality holds), forward-looking ("average remaining years"), explicitly **not a personal prediction**. Never frame as a death countdown. Projected total age rounded to a whole number; remaining years at the table's 1-decimal precision. This framing is saved to project memory and applies to ALL future mortality-adjacent pages.
- **Freshness:** SSA publishes a new period table annually with each Trustees Report; refresh the CSV and bump dateModified when it lands.

## 4. Generations

- **Feeds:** generation-calculator, generation-by-year content.
- **Source:** Pew Research Center generation definitions. Standard ranges: Silent 1928–1945, Baby Boomers 1946–1964 (Census-official boundary), Gen X 1965–1980, Millennials 1981–1996, Gen Z 1997–2012.
- **Caveat to state on-page:** Gen Alpha and Gen Beta are NOT Pew-defined — they originate with McCrindle Research (Gen Alpha ~2010–2024; Gen Beta 2025–). Attribute those to McCrindle, and note Pew's 2023 caution about over-relying on generational labels.
- **Attribution strings:** "Generation ranges: Pew Research Center." / "Gen Alpha/Beta: McCrindle Research."

## 5. Zodiac sign dates

- **Feeds:** zodiac hub + 12 sign pages, date→sign tool.
- **Source:** conventional tropical-zodiac sun-sign date ranges (public-domain astronomical convention). Use the standard widely-published ranges; note that exact cusp dates shift by a day across years and that this is the tropical (Western) convention, distinct from sidereal/astronomical IAU boundaries.
- **On-page framing:** present as the conventional sun-sign dates (a cultural/calendrical fact), not as a scientific or predictive claim. No horoscope/personality/compatibility claims (fails verified-or-omitted).

## 6. Birthstones

- **Feeds:** birthstones hub + 12 month pages.
- **Source:** the modern birthstone list maintained by Jewelers of America (originating from the 1912 National Association of Jewelers list, with later additions, e.g. AGTA), as published by GIA (gia.edu). Cite GIA / Jewelers of America.
- **Attribution string:** "Modern birthstone list: Jewelers of America / GIA."
- **Note:** distinguish modern vs traditional/mystical lists where they differ; state which list a page uses.

## 7. Birth flowers

- **Feeds:** birth-flowers hub + 12 month pages.
- **Source:** traditional flower-of-the-month lists (Victorian/Almanac tradition) — e.g. The Old Farmer's Almanac, Society of American Florists. This is the WEAKEST sourcing: it's folk tradition with minor variation between sources.
- **On-page framing:** present explicitly as "traditional" birth flowers, cite the source used, and note where lists disagree. Do not assert a single authoritative standard.

## 8. Chinese zodiac

- **Feeds:** chinese-zodiac hub + 12 animal pages, year→animal tool.
- **Source:** the sexagenary cycle — animal is computable from the year, with the Chinese (lunar) New Year as the boundary (a person born in Jan/early-Feb may belong to the previous animal year). Use a published table of Chinese New Year dates for accuracy.
- **On-page framing:** cultural/calendrical fact; cite the lunar-new-year boundary explicitly. No fortune/personality claims as fact.

## 9. Pure-computation pages (NO dataset)

- **age-calculator, birthday-countdown, day-of-week-born, leap-year, birthday-paradox:** computed from date math / probability in code. No external data, no licensing. The birthday-paradox page should show the real probability curve (computed) and may cite the standard mathematical result. Explain the math in prose.

---

## Global rules

- Print the relevant attribution string in each page's data-source footer, plus a fuller citation in the methodology/references section.
- Keep a machine-readable `data/sources.json` in the repo mapping each dataset → source URL, license, retrieved-date, coverage, so footers and the `/methodology` page render consistently.
- The CC BY 4.0 attribution for the FiveThirtyEight data is mandatory wherever that data appears — this also protects AdSense/originality review (clearly licensed, not scraped).
