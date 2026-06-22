# DOSSIER — Birth Statistics Hub ("How many babies are born each day?")  ·  URL: /birth-statistics  ·  Template: 2 (data hub)

> First Template-2 page — sets the pattern for the natality cluster. The answer is dual: US ≈9,900/day, World ≈360,000–385,000/day. Headline figures come from published CDC/NCHS briefs + UN WPP 2024 (no WONDER query needed for the hub itself); the multi-year historical trend is the `/birth-rate-trends` spoke, not this page. CC builds only from the verified figures below.

## 1. Intent & keywords
- Primary (1–3): how many people born each day (14,800) · how many babies are born each day · how many people are born each year (720)
- Secondary: how many humans are born each day · average number of births per day · how many babies are born a day · how many people born each year
- Tertiary / question-variants (H2/H3 + FAQ): how many babies are born per minute / per second / per hour · how many births in the us per year · how many babies born in the world
- Intent: a single curiosity number, asked many ways. Lead with the dual US/World answer immediately, then break it down by time unit and give the real context (trend, regional split). This is the hub the natality cluster links up to.

## 2. Primary sources
- **US:** CDC/NCHS — *Births in the United States, 2024* (NCHS Data Brief No. 535, July 2025) for 2024 final; *Births: Provisional Data for 2025* (Vital Statistics Rapid Release No. 43, April 2026) for the latest. Public domain. Attribution: "U.S. births: CDC/NCHS, National Vital Statistics System."
- **World:** UN World Population Prospects, 2024 Revision (population.un.org/wpp). Attribution: "Global births: UN World Population Prospects, 2024 Revision." Confirm the exact current-year figure against the UN data portal; present as a sourced range, do not over-precise from secondary aggregators.
- The hub uses published totals (above) — no CDC WONDER query required. (WONDER params for the multi-year US series live in the `/birth-rate-trends` dossier.)

## 3. Verified facts & figures
**United States (CDC/NCHS):**
- **2024 final: 3,628,934 births** (up 1% from 2023; general fertility rate 53.8 per 1,000 women 15–44).
- **2025 provisional: 3,606,400 births** (down 1% from 2024 — the 2024 uptick did not hold).
- Per-unit (from 2024 final, 366 days): **≈9,900 births/day**, ≈413/hour, ≈6.9/minute, about **one every 8.7 seconds**.
- Context: U.S. births peaked around **4.3 million in 2007** (all-time high); 2024's 3.63M is roughly 16% below that peak. *(Spoke `/birth-rate-trends` verifies the full series; state the peak softly here and link out.)*
- U.S. ≈ **2.7%** of all births worldwide.

**World (UN WPP 2024 Revision):**
- **≈132–140 million births/year** (recent estimates near 132–134M; the widely-cited round figure is ~140M).
- Per-unit: **≈360,000–385,000 births/day**, ≈15,000/hour, ≈250/minute, about **4 every second**.
- Peaked at **≈146 million in 2012**; now roughly stable-to-declining. Global crude birth rate ≈16 per 1,000; total fertility rate ≈2.2–2.3 (just above the 2.1 replacement level).
- Distribution: **Asia ≈55%** of births; Africa a large and rising share (~31%); India and China the largest single contributors.

**Medical and demographic snapshot — Phase-2 expansion (all FINAL NCHS, no provisional, no race/ethnicity axis per standing rule):**

*Cesarean delivery rate.* 2024: **32.4%** (NCHS Data Brief 535); low-risk cesarean rate **26.6%**. Arc: peaked at **32.9% in 2009**, declined to a **31.7% trough in 2019**, has risen nearly every year 2020-2024. The 2009 peak is a **cross-page anchor with /day-of-week-born** (same source, same number — drift fails the build).

*Preterm birth rate.* 2024: **10.41%** (NCHS Data Brief 535). Precise arc: declined from **10.44% (2007)** to a **9.57% trough (2014)**, rose to **10.23% (2019)** and peaked at **10.49% (2021)**, eased to **10.38% (2022)**, essentially unchanged through 2024. Six anchor years; trough/peak ordering also asserted in the gate.

*Twin birth rate.* 2023 (latest published — NCHS didn't refresh multiples in the 2024 cycle): **30.7 per 1,000 births**, about 3 in every 100 deliveries, **~2% below 2022** (NVSR 74-1). Year-label tripwire — must NOT drift to 2024. **Triplets and higher-order skipped** (the source breaks them by race, which we don't use; standing rule held).

*By mother's age, 2024.* Direction tuple from NCHS Data Brief 535: ages 15-34 **decreased**, 35-39 **unchanged**, 40-44 **rose**. The continued rise at 40-44 is the consistent direction-of-travel signal across recent NCHS reports; the multi-decade mean-age-at-first-birth arc stays at /birth-rate-trends.

**Per-state NOT vendored on this page** — 2024 per-state extremes (C-section%, preterm%) are locked in Table 4 PDF and could not be verified at vendor time. Same discipline as the Census V2024 vintage: no recalled or stale state numbers. If a clean per-state table is dropped in later, the range extremes can be added as a follow-up.

## 4. The narrative (prose-able — every number explained, 3–4 sentence paragraphs max)
- **Capsule (draft):** "About 9,900 babies are born in the United States every day — roughly one every 8.7 seconds — adding up to 3,628,934 births in 2024. Worldwide the number is far larger: somewhere around 360,000–385,000 births a day, or about four every second, totalling roughly 130–140 million a year. Those U.S. figures come from the CDC; the global ones from the UN."
- **How many each day (US + World):** lead with both, then the per-hour/minute/second breakdown in a small table, each figure explained (e.g. what "one every 8.7 seconds" means).
- **How many each year:** the US 2024 final and 2025 provisional, the 1%-up-then-1%-down story; the world ~134M and the 2012 peak of ~146M. Frame the US decline briefly and hand off to `/birth-rate-trends`.
- **Per minute / per second:** the rate framing people search for, with the caveat that these are averages — real births cluster by weekday and time of day (link to `/day-of-week-born` and `/`).
- **Where the world's babies are born:** Asia ~55%, Africa rising; contrast high-fertility (Niger) vs low (South Korea, ~0.7) to show the spread (sourced to UN WPP).
- **Why "births per day" is only an average:** scheduled deliveries concentrate births on weekdays and in daytime hours; cross-link `/` (rarity) and `/day-of-week-born`. Keep to 2–3 sentences; the mechanism is detailed on those pages.

## 5. Data presentation
- Hardcode the verified figures from §3 (small `constants` object); no runtime fetch. Optional: a tiny vendored `data/us-births-recent.csv` with the 2–3 verified anchor years (2007 peak, 2024, 2025) — but the full series belongs to the spoke. No big dataset on the hub.
- Downloadable CSV: minimal here (the hub is summary); the substantive downloadable dataset lives on `/birth-rate-trends`.

## 6. SVGs (2–3, data-heavy, each explained in prose)
- SVG 1: **births per unit of time** — US vs World side by side (year → day → hour → minute → second), the core "how many" visual.
- SVG 2: **global births by region** — Asia ~55%, Africa ~31%, others (UN WPP); a clean proportion chart.
- SVG 3: **US scale-in-context** — US ≈2.7% of world births, OR a compact "US births: 2007 peak vs 2024 vs 2025" bar that links to the trends spoke. Pick the one that reads cleanest; explain in prose.

## 7. FAQ (genuine, sourced)
- Q: How many babies are born each day in the US? A: about 9,900 — 3,628,934 in 2024, roughly one every 8.7 seconds (CDC).
- Q: How many babies are born each day in the world? A: roughly 360,000–385,000 — about four every second, ~130–140 million a year (UN).
- Q: How many babies are born each year in the US? A: 3,628,934 in 2024 (final); 3,606,400 in 2025 (provisional, down 1%).
- Q: How many babies are born per minute / per second? A: worldwide ~250/minute and ~4/second; in the US ~7/minute.
- Q: Where are most of the world's babies born? A: Asia accounts for about 55%, with Africa a large and fast-growing share.

## 8. Interlinks
- Out to: /birth-rate-trends (the US trend deep-dive), / (rarity — why days differ), /day-of-week-born (weekday clustering), /birth-month (monthly pattern). 
- Linked in from: every natality page links UP to this hub; nav; the / profile mesh ("how many born each day").
- Breadcrumb: Home > Birth Statistics. This is the natality-cluster hub.

## 9. Meta
- Title: "How Many Babies Are Born Each Day? (US & World, 2024–2025)" — tighten ≤~60: "How Many Babies Are Born Each Day?"
- Meta description: "About 9,900 babies are born in the US each day and ~370,000 worldwide. See births per day, hour, minute, and year for 2024–2025, with US and global data."
- Schema: Article + Dataset (two: CDC US natality, UN WPP global) + sitewide. Match visible content; FAQ schema mirrors the visible FAQ.
- Depth: ~2,000–2,600 words. Data-rich but the hub stays summary — push the historical trend to the spoke; do not pad to overlap it.

## 10. QA Gate sign-off
- [x] US figures from CDC/NCHS (db535, VSRR43)
- [x] world figures from UN WPP 2024 (sourced range, not over-precise)
- [x] **medical block: cesarean 32.4 (low-risk 26.6) / 31.7 (2019 trough) / 32.9 (2009 peak); preterm precise 6-pt arc; twin 30.7 (2023 explicit); by-age direction tuple**
- [x] **cross-page anchor: 2009 cesarean peak 32.9% MUST equal /day-of-week-born's 2009 figure**
- [x] **twin year-label tripwire: 2023 must appear within 60 chars of "30.7" in the rendered §9**
- [x] **race/ethnicity rule: no axis added; QA grep on new sections returns 0 for race/Hispanic/racial/ethnicity/white/black/asian/AIAN/NHOPI patterns**
- [x] **final-2024 single vintage: 2025-provisional language NOT introduced in §6-§9 (existing FAQ mention stays)**
- [x] **triplets and higher-order multiples skipped (source breaks them by race)**
- [x] **per-state breakdown deferred (2024 per-state extremes not verified)**
- [ ] dual US/World answer-first capsule in HTML  [ ] every figure explained in prose  [ ] 3–4 sentence paragraph limit
- [ ] 2–3 SVGs explained in prose  [ ] Article + Dataset schema matches content  [ ] OG image  [ ] interlinks + breadcrumb (hub)
- [ ] does NOT duplicate /birth-rate-trends (hands off the historical series)  [ ] methodology + CDC & UN attribution + last-updated
