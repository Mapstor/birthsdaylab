# DOSSIER — Day of the Week Born ("What day was I born?")  ·  URL: /day-of-week-born  ·  Template: 1 (tool)

> A date→weekday calculator + the editorial payload on which weekday people are actually born. The tool is pure date math (computed); the "which day is most common" data REUSES the FiveThirtyEight 1994–2014 weekday figures already computed and vendored for `/` (rarity). CC builds only from verified facts.

## 1. Intent & keywords
- Primary (1–3): day of week calculator (2,400) · what day of the week was i born (1,000) · what day was i born on (590)
- Secondary: day i was born (480) · what day of the week is my birthday · day of the week finder · how to find what day you were born
- Tertiary / question-variants (H2/H3 + FAQ): what day of the week were most people born · busiest day of the week for births · is it rare to be born on a weekend · what weekday has the fewest births
- Intent: transactional ("tell me the weekday of my DOB") + curiosity ("what day are most babies born"). Tool answers the personal question instantly; editorial owns the "which weekday is most/least common" data — which is genuinely surprising and links the natality cluster.

## 2. Sources
- **Weekday of a date:** computed (Zeller / JS `Date` UTC) — explain in prose, no source needed.
- **Births by weekday (the editorial payload):** REUSE the FiveThirtyEight 1994–2014 weekday figures already computed/vendored for `/` (CC BY 4.0; CDC/NCHS + SSA). Same attribution string as the rarity page.
- **The "why" (scheduled deliveries):** NCHS Data Brief No. 200 (May 2015) — childbirth interventions (cesarean, induction) concentrate births in daytime/weekday hours. Same primary source already wired on `/`.

## 3. Verified facts & figures (from our own computation of the FiveThirtyEight 1994–2014 data)
**Average US births by day of week:**
| Day | Avg births |
|---|---|
| **Tuesday** | 12,788 (peak) |
| Wednesday | 12,569 |
| Thursday | 12,503 |
| Friday | 12,304 |
| Monday | 11,563 |
| Saturday | 8,593 |
| **Sunday** | 7,610 (lowest) |
- **Weekends average ~34% fewer births than weekdays;** Sunday is ~40% below Tuesday.
- Mechanism (NCHS DB-200): scheduled inductions and cesareans cluster on weekdays; almost none are booked on weekends/holidays — the same effect behind the holiday dips on `/`.
- Day-of-week math fact: any given calendar date falls on different weekdays across years; the Gregorian calendar repeats on a 400-year cycle, so dates are slightly more likely to fall on some weekdays than others over the long run (a minor curiosity, explain simply).

**Per-year weekend-gap evolution (NEW — computed from the same raw FTE CSVs that drive `build-rarity-data.ts`, re-aggregated per-year).** The gap **widened** across the 1994–2014 window, lining up with the documented rise in scheduled deliveries over the same period. This is a real, statistically robust trend (Δ early-vs-late = +8.6 pp = 2× the year-to-year stdev; R² = 0.77 on a linear fit) — the OPPOSITE finding from `/birth-month`'s seasonal-stability section, where the trend was within noise.

| Window | Mean gap |
|---|---|
| 1994 | 26.63% |
| 2009 peak | 38.88% |
| 2014 | 35.55% |
| **21-year mean** | **34.22%** |
| Range | 26.63% (1994) → 38.88% (2009) |
| Stdev (year-to-year) | 4.22 pp |
| Early-7 (1994–2000) | 29.00% |
| Late-7 (2008–2014) | 37.63% |
| **Δ early → late** | **+8.63 pp** (2× stdev — robust) |
| Linear slope | +0.60 pp/year |
| Linear intercept (1994) | 28.25% |
| R² | 0.77 |

**Mechanism alignment, NOT causation (integrity lock).** The widening lines up with the documented rise in elective scheduling over the same period — NCHS reports the U.S. cesarean rate rose from ~21% in 1996 to a 2009 peak of ~32.9%, then plateaued/slightly declined; induction followed a similar arc. Both peaked around 2009 — the same peak year as the weekend gap's. **CAUSATION LOCK on the page: do NOT use "caused," "because of," or "driven by" applied to the gap-widening. Use only "aligns with," "lines up with," "same peak year," "the relationship is alignment, not causation."** A single observational time-series + a plausible mechanism is correlation, not proof. NCHS DB-200 stays the cited mechanism; the temporal alignment extends that citation honestly without claim drift.

**Post-2010 plateau (honesty caveat).** The gap peaked around 2009-2010 at ~38.9% and slightly narrowed to ~35.6% by 2014 — the U.S. cesarean rate's small post-2009 decline tracks the same shape. The linear trendline on the chart summarizes direction; a peak callout at 2009 keeps the peak-and-plateau shape visible so the chart doesn't oversimplify into "widening forever."

**Cross-consistency anchor.** 21-year mean gap (per-year computation) = 34.22% — must match the existing static rarity-data anchor "weekends average ~34% fewer" within ±0.5pp. Build fails if they drift apart.

## 4. The narrative (prose-able — 3–4 sentence paragraphs)
- **Capsule (draft):** "Enter your date of birth and this tool tells you the exact day of the week you were born. It also shows something most people don't expect: in the US, far more babies are born on weekdays than weekends — Tuesday is the busiest day (about 12,800 births), while Sunday is the quietest (about 7,600), roughly 40% fewer. The reason is scheduling, not nature."
- **What day were you born:** the tool answers it; explain briefly how weekday-of-date is computed.
- **Which day has the most births:** the Tuesday→Sunday ranking, each figure explained; the 34% weekend gap.
- **Why weekends are quieter:** scheduled inductions/C-sections cluster on weekdays (NCHS DB-200); tie to the holiday dips on `/`. Keep it 2–3 sentences and link, don't re-explain the whole mechanism.
- **Does your weekday mean anything?** brief, honest debunk of the "Monday's child" nursery rhyme as folklore, not fact — no personality claims. (Keeps the page from straying into unsourced territory.)

## 5. Tool spec
- **Input:** date of birth (required). Prominent Calculate. Result hidden until pressed (standard T1 reveal).
- **Computation:** weekday from the date (UTC, consistent SSR/hydration); also show whether it was a weekday or weekend, and how that date's weekday compares to the "most common" ranking.
- **Result reveal:** big "You were born on a [Wednesday]" headline; a line on weekday-vs-weekend; the weekday-births bar chart with the user's weekday highlighted; "born on a weekend? you're in the rarer ~26%" type framing where apt; profile-mesh links (rarity `/`, birth-statistics).
- **docs/08:** weekday bar chart animates/draws in; the result weekday counts up or the bar highlights on reveal. No live ticker (not a rate over time). Reuse lib/anim + components/anim.
- **Deep-link:** `/day-of-week-born?dob=YYYY-MM-DD`. **OG:** "You were born on a Wednesday."

## 6. SVGs (2–3, docs/08)
- SVG 1 (body + result): **weekday births bar chart** (Tue→Sun, exact figures), the user's weekday highlighted on calculate; the 34% weekend-gap annotated. Scroll-draw entrance.
- SVG 2 (body): a simple **weekday distribution / weekend-vs-weekday split** visual (e.g. the ~74%/26% weekday/weekend share of births).
- (Optional) a small diagram of how a date maps to a weekday across years.

## 7. FAQ (genuine)
- Q: What day of the week was I born? A: the tool computes it from your date of birth instantly.
- Q: What weekday are most babies born? A: Tuesday in the US (1994–2014 data), ~12,800/day; weekends are far lower.
- Q: Why are fewer babies born on weekends? A: scheduled inductions and C-sections cluster on weekdays — about 34% fewer births on an average weekend day (NCHS).
- Q: What's the least common day to be born? A: Sunday, ~7,600 average births — about 40% below the Tuesday peak.
- Q: Does the day of the week you're born mean anything? A: no — "Monday's child" is a nursery rhyme, not data.

## 8. Interlinks
- Out to: / (rarity — the weekday effect in full), /birth-statistics (the per-day averages), /birth-month, /birthday-paradox. 
- Linked in from: / profile mesh ("the weekday you were born"), the rarity weekday section, /birth-statistics, nav/cluster.
- Breadcrumb: Home > Day of the Week Born (or Home > Birth Statistics > … if treated as a cluster spoke — keep flat: Home > Day of the Week Born, it's primarily a tool).

## 9. Meta
- Title: "What Day of the Week Was I Born? (+ Which Day Is Most Common)" — tighten ≤~60: "What Day of the Week Were You Born?"
- Meta description: "Find the exact day of the week you were born from your date of birth — plus why Tuesday is the most common US birth day and weekends have ~34% fewer births."
- Schema: WebApplication + Article + Dataset (FiveThirtyEight weekday data, CC BY 4.0) + sitewide. Match visible content; FAQ mirrors visible FAQ.
- Depth: tight, ~1,400–1,800 words — this is a focused tool page, not a hub. Do NOT pad; the substance is the weekday data + the why. (Per content rules: utilities get tight excellent pages.)

## 10. QA Gate sign-off
- [x] weekday data from the vendored FiveThirtyEight set (our own computation)
- [x] mechanism cited NCHS DB-200
- [x] **per-year stability gate at scripts/build-day-of-week-stability.ts: 9 anchors (1994/2014/peak gap, mean, stdev, early-7, late-7, delta, slope, R²)**
- [x] **cross-consistency: per-year mean 34.22% matches static rarity anchor ~34% within ±0.5pp**
- [x] **causation-lock: page prose audited for "caused"/"because of"/"driven by" applied to gap-widening — must be 0 hits**
- [x] **trendline drawn (R²=0.77 supports it); 2009 peak callout marked distinctly; caption shows R², slope, Δ-vs-noise justification**
- [x] **NCHS DB-200 framing verbatim with current "why" section — no claim drift**
- [ ] answer-first capsule  [ ] every figure in prose  [ ] 3–4 sentence paragraphs  [ ] docs/08 animated weekday chart + reveal
- [ ] WebApplication+Article+Dataset schema matches content  [ ] OG  [ ] interlinks + breadcrumb  [ ] CC BY 4.0 attribution + "US 1994–2014"
- [ ] tight, not padded  [ ] "Monday's child" handled as folklore, not personality claim  [ ] no double-render of the weekday chart on deep-link (standing T1 rule)
- [ ] new H2 between "why" and "meaning" (3 paras: finding, alignment, post-2010 plateau)
- [ ] WeekendGapEvolutionSVG present and honest-captioned
- [ ] paragraph audit: 0 offenders
```
