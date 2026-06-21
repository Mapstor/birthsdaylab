# DOSSIER — US Birth-Rate Trends ("declining birth rate")  ·  URL: /birth-rate-trends  ·  Template: 2 (data spoke)

> The natality cluster's deep-dive spoke — the page `/birth-statistics` hands off to. It OWNS the full historical US series + the downloadable CSV. Tells the real arc: Baby Boom peak → 1970s trough → 2007 peak → post-2007 decline to record-low fertility. CC builds only from verified figures; the full annual series is a documented data-acquisition step (see §2/§5).

## 1. Intent & keywords
- Primary (1–3): declining birth rate (4,400) · american birth rate by year (4,400) · us birth statistics by year (4,400)
- Secondary: low birth rate (1,300) · births per year united states (1,000) · us births per year (1,000) · birth rate in us graph (1,000) · us birth rate by year
- Tertiary / question-variants (H2/H3 + FAQ): plummeting birth rates · why is the us birth rate declining · birth rate by year · us fertility rate by year · lowest birth rate in us history
- Intent: informational + data-seeking ("show me the trend and explain why it's falling"). Win with the full sourced series, a great animated chart, an honest "why," and the downloadable data. This is a link-worthy data page.

## 2. Primary sources
- **Full US annual births series (1909–present):** NCHS "Natality Trends in the United States, 1909–present" data-visualization gallery (cdc.gov/nchs/data-visualization/natality-trends) — downloadable, the cleanest single long-run primary source. Note: 1909–1958 are adjusted for under-registration; 1959+ are registered live births.
- **Recent annual totals + rates:** NCHS "Births: Final Data" NVSR reports (annual) and the latest Vital Statistics Rapid Release (No. 43, April 2026 → 2025 provisional 3,606,400).
- **Cross-check / alternative for 2016–2024:** CDC WONDER Natality (Expanded), grouped by Year (params in §5).
- **Acquisition note (sandbox can't reach cdc.gov):** Marko obtains the full annual CSV from the NCHS Natality Trends dashboard (or WONDER) and drops it into the repo; CC sanity-gates it against the anchors in §3. Same pattern as the SSA/FiveThirtyEight vendoring.
- Attribution: "U.S. births and rates: CDC/NCHS, National Vital Statistics System."

## 3. Verified facts & figures (anchors — the sanity gate for the vendored series)
**Annual births (US):**
- 1957: ~4.3 million — Baby Boom peak (TFR 3.77). More than 4M/yr 1954–1964.
- 1973 & 1975: ~3.1 million — the 1970s trough.
- 1990: ~4.2 million — the "echo boom."
- **2007: 4,316,233 — all-time US peak** (TFR 2.12, last year at replacement).
- 2023 final: **3,596,017** (NVSR 74-1; corrected — an earlier secondary source said 3,591,328, the primary NVSR says 3,596,017).
- 2024 final: **3,628,934** (+1% — a one-year uptick).
- 2025 provisional: **3,606,400** (−1%; the uptick didn't hold).
- 2024 is roughly **16% below the 2007 peak**.

**Historical-event overlays on the chart (commit a).** Each event is anchored to a CSV value the build script gates exactly — the chart annotation is a label over a real number, not a free-floating claim.

| Year(s) | Annotation kind | Label on chart | Anchored CSV value |
|---|---|---|---|
| 1918–1919 | band | "1918-19 flu" | 1918 births = **2,948,000** (exact) |
| 1936 | (reference only — Depression trough, not labelled on chart) | — | 1936 births = **2,355,000** (exact) |
| 1942–1947 | band | "WWII / Baby Boom start" | 1946 post-WWII rebound births = **3,411,000** (exact) |
| 1957 | point | "1957 · Baby Boom peak" | 1957 births ≈ 4,300,000 (existing anchor) |
| 1972 | point | "1972 · below replacement" | TFR (not in CSV, sourced prose: 2.01 — first year below 2.1) |
| 1973 | point | "1973 · 1970s trough" | existing anchor |
| 1990 | point | "1990 · echo boom" | existing anchor |
| 2007 | point | "2007 · all-time peak" | existing anchor |
| 2008–2010 | band | "2008-10 recession decline" | 2008 births = **4,247,694** (exact) — first post-peak year |
| 2020 | point | "2020 · COVID dip" | 2019 births = **3,747,540**; 2020 = **3,613,647**; 2019→2020 delta = **−133,893** (exact) |
| 2023 | point | "2023" | existing anchor |

All event anchors gated in `scripts/build-birth-rate-trends.ts` at exact equality; the build refuses to ship if any drifts. Total anchor count: **17** (10 existing + 7 new for commit (a)).

**Total fertility rate (TFR, births per woman):**
- 1957 peak 3.77 → **fell below the 2.1 replacement level in 1972** and has stayed below ever since → 2.12 in 2007 (last at replacement) → **1.62 in 2023, a record low** (~1.60 in 2024).

**Crude birth rate (per 1,000 population):**
- 23.7 (1960) → 14.6 (2000) → ~11.8 (2010) → 10.7 (2023) → ~10.4 (2024) — each recent year a record low.

**Composition shift / decline drivers (verified, primary):**
- **Mean age at first birth: 21.4 (1970) → 24.9 (2000) → 27.5 (2023)** — up ~6 years; the long delayed-childbearing trend. Sources: NVSR 74-9 "Trends in Mean Age of Mothers, 2016–2023" (June 2025) for 27.5; NVSR 51-1 "Mean Age of Mother 1970–2000" / NCHS Data Brief 21 for 21.4 and 24.9.
- **Teen birth rate (15–19): 61.8 per 1,000 at the 1991 peak → 13.1 in 2023 (a record low), about a 79% decline** (continuing to ~12.7 in 2024 and a provisional 11.7 in 2025). Source: NCHS NVSS / CRS R45184 (citing NCHS); db535.
- Women 30–34 are now the largest birth-age group (~28.9% of births).
- **Crude-rate trajectory — use the vendored CSV's own values for prose/chart consistency:** 23.7 (1960) → 14.4 (2000) → 13.0 (2010) → 10.9 (2020). (Do NOT use recalled 14.6/11.8 — match the CSV.)

## 4. The narrative (prose-able — every figure explained, 3–4 sentence paragraphs)
- **Capsule (draft):** "U.S. births have fallen about 16% from their 2007 all-time peak of 4,316,233 to roughly 3.6 million today, and the total fertility rate — 1.6 births per woman — is the lowest in the nation's history. The decline isn't new: fertility dropped below the replacement level of 2.1 in 1972 and has stayed there for over 50 years. What changed after 2007 is that the *number* of births started falling too."
- **The arc:** Baby Boom (1957 peak, 4M+/yr through the early 60s) → the 1970s collapse (trough ~3.1M in 1973/75; TFR below replacement from 1972) → the echo boom (~4.2M by 1990) → the 2007 peak → the post-2007 decline. Each turning point a sentence or two, every number sourced.
- **Births vs the rate (a key distinction to explain):** the 2007 *number* peak wasn't a fertility boom — it reflected a larger population; per-woman fertility was already near replacement and falling. Explain why "most births ever" and "record-low fertility" can both be true.
- **Why it's falling (the "why" — sourced, not hand-waved):** delayed childbearing (mean first-birth age up ~6 years), record-low teen births, more childlessness, and economic factors (housing costs, student debt, childcare) cited by CDC/NCHS and demographers. The 1970s drop is attributed to widespread contraception access and women entering the workforce. Frame causes as the factors researchers cite, not settled single-cause claims.
- **Record lows in context:** 1.62 TFR and ~10.4 crude rate are historic lows; note this is a developed-world pattern (brief one-line nod; the deep international comparison is out of scope for this US page).
- Hand-off boundaries: the *current snapshot* (per day/hour/second) lives on `/birth-statistics`; this page owns the *historical series* and the *why*. Link up to the hub; don't restate the per-day rates.

## 5. Data presentation & vendoring
- **Vendored: `data/us-births-by-year.csv`** (now in the repo — pulled from primary CDC sources, see its README). Columns: `year, births, general_fertility_rate, crude_birth_rate`. Births dense 1909–2025; GFR + crude rate dense 1909–2021 (GFR also 2024–2025); **no TFR column** (separate NCHS series — TFR milestones live in §3 and go in prose). **Sanity-gate against §3 anchors** (1957 ~4.3M, 1973 ~3.1M, 2007 = 4,316,233, 2023 = 3,596,017, 2024 = 3,628,934, 2025 = 3,606,400; GFR 1957 = 122.9, 2024 = 53.8; 2024 ~16% below 2007) — refuse to ship on drift.
- Offer the CSV as a `DataDownload` (Dataset schema) — the link-magnet asset for this page.
- **CDC WONDER cross-check params (recent years):** Natality, Expanded (2016–latest) → Group Results By: *Year* → Measures: *Births* → export. Use to confirm 2016–2024 against the vendored series.

## 6. SVGs / viz (docs/08 — designed in, animated, interactive)
- **Signature: the historical trend line (1909–2025), animated.** The line **draws in** on scroll-into-view (stroke-dashoffset); an **interactive scrubber/hover** reads any year's value in a tooltip; the turning points (1957, 1973, 2007) are annotated. A pill toggle switches the series between **Births** (dense, 1909–2025) and **General Fertility Rate** (GFR, dense 1909–2021) — both are in the vendored CSV. This is the centerpiece and the link-worthy visual. *(No live ticker — historical data, not a rate; docs/08's live-element requirement is "where apt," and a trend page is not apt. Scroll-draw + scrub + count-up satisfies the standard.)*
- **TFR replacement milestones:** we do NOT have a dense annual TFR series vendored, so the replacement-level story is told with the verified TFR milestone points (3.77 in 1957; below the 2.1 replacement line since 1972; 2.12 in 2007; 1.62 in 2023) as annotated markers + prose — NOT a dense TFR line. A small milestone strip with the 2.1 reference line is fine; the "below replacement since 1972" claim is a sourced fact stated in prose, not a CSV-derived assert.
- **Births vs birth rate toggle** (optional, interactive): switch the chart between absolute births and the crude rate to make the "number vs rate" distinction visceral.
- Headline current figure (TFR 1.6 / births 3.6M) counts up on reveal. All within docs/08 guardrails (reduced-motion final state, zero CLS, accessible, one rAF, INP <200ms).

## 7. FAQ (genuine, sourced)
- Q: Is the US birth rate declining? A: yes — the total fertility rate (1.62 in 2023) is the lowest in US history, and births (~3.6M) are ~16% below the 2007 peak.
- Q: When was the US birth rate highest? A: the rate peaked in the 1957 Baby Boom (TFR 3.77); the raw *number* of births peaked later, in 2007, at 4,316,233.
- Q: When did US fertility fall below replacement? A: 1972 — and it has stayed below 2.1 ever since (briefly touching 2.12 in 2007).
- Q: Why is the US birth rate falling? A: later childbearing, record-low teen births, more childlessness, and economic factors like housing, student debt, and childcare costs.
- Q: How many babies are born in the US now? A: 3,628,934 in 2024 (final); 3,606,400 in 2025 (provisional). [link to /birth-statistics]

## 8. Interlinks
- Out to: /birth-statistics (UP to the hub — the current snapshot), / (rarity), /birth-month, /day-of-week-born. 
- Linked in from: /birth-statistics ("the full multi-year series lives on /birth-rate-trends"), nav/cluster.
- Breadcrumb: Home > Birth Statistics > Birth-Rate Trends (or Home > Birth-Rate Trends; keep the hub as parent for cluster clarity).

## 9. Meta
- Title: "US Birth Rate by Year: The Decline Explained (1909–2025)" — tighten ≤~60: "US Birth Rate by Year & Why It's Declining"
- Meta description: "US births fell ~16% from the 2007 peak of 4,316,233 to ~3.6M, and fertility (1.6) is a record low. See the full 1909–2025 trend and why the birth rate is declining."
- Schema: Article + Dataset (with DataDownload → the CSV) + sitewide. Match visible content; FAQ schema mirrors visible FAQ.
- Depth: genuinely supports ~2,400–3,000 words (the arc + the why + the number-vs-rate distinction + record-lows). Real substance — this is the deep-dive page, so use the room (but no padding).

## 10. QA Gate sign-off
- [x] anchors verified from CDC/NCHS primary (data.cdc.gov e6fc-ccez + NVSR)  [x] full series vendored (`data/us-births-by-year.csv`, 1909–2025) + README; sanity-gate against §3 anchors (2007=4,316,233, 2023=3,596,017, 2024=3,628,934, 2025=3,606,400)
- [ ] dual-distinction (number vs rate) explained  [ ] every figure in prose  [ ] 3–4 sentence paragraph limit
- [ ] docs/08: animated draw-in trend line + interactive year scrub + count-up (no forced ticker — historical data)
- [ ] Article + Dataset(+DataDownload) schema matches content  [ ] downloadable CSV offered  [ ] OG image  [ ] interlinks + breadcrumb (links UP to hub, owns the series)
- [ ] does NOT duplicate /birth-statistics' per-day snapshot  [ ] "why" framed as cited factors, not single-cause  [ ] methodology + CDC attribution + last-updated
