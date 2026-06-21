# DOSSIER — Age Calculator ("How Old Am I?")  ·  URL: /age-calculator  ·  Template: 1 (tool)

> Pure-computation tool (date math) — the differentiator is the sourced editorial depth, not a dataset for the core answer. Two real primary sources lift it above the 10,000 commodity age calculators: the SSA period life table (life-expectancy-by-age) and the age-reckoning-systems story (incl. South Korea's 2023 law). CC builds only from the verified facts below.

## 1. Intent & keywords
- Primary (1–3): how old am i (74,000) · calculate age from date of birth (27,100) · calculate chronological age (49,500)
- Secondary (consolidate ALL onto this one page — do not make separate pages): age calculator by date of birth · calculate age using date of birth · date of birth and age calculator · how many days old am i · age in months calculator · how many days have i been alive
- Tertiary / question-variants (H2/H3 + FAQ): how is age calculated · how old will i be in [year] · how many hours have i been alive · what is my chronological age · how old am i in days/weeks/months
- HEAD (build the tool, do NOT target as primary — dominated): age calculator (673,000)
- Intent: mostly transactional ("give me my exact age"); satisfy instantly with the tool, then own the long-tail + informational variants with sourced depth.

## 2. Primary sources
- **SSA Period Life Table, 2023 (2026 Trustees Report)** — life expectancy + survivors by exact age & sex. Vendored at `data/ssa-period-life-table-2023.csv` (from https://www.ssa.gov/oact/STATS/table4c6.html, retrieved 2026-06-14, US Government public domain). Attribution string: "Life-expectancy figures: SSA Period Life Table, 2023 (2026 Trustees Report)." Note on-page: period basis (assumes 2023 mortality holds), Social Security area population, a population average — NOT a personal prediction.
- **South Korea age-system law** — international age adopted for all judicial/administrative use, effective **June 28, 2023** (law passed Dec 2022). Sources: CNN (2023-06-27), BBC (2022-12-08), CBS News (2022-12). Facts: traditional "Korean age" = 1 at birth, +1 every Jan 1; "counting age" = 0 at birth, +1 every Jan 1; "international age" = standard. Example: born Dec 2000 → 22 international / 23 counting / 24 Korean (late 2022). SK was the last East Asian country officially using it; still common socially.
- **Date math** — computed (no source needed): the rest is calendar arithmetic, explained in prose.

## 3. Verified facts & figures
- **Life expectancy anchors (period, 2023):** at birth M 75.79 / F 81.06; age 18 → 58.6 / 63.7 more yrs; age 30 → 47.5 / 52.1; age 40 → 38.6 / 42.6; age 50 → 29.9 / 33.5; age 65 → 18.1 / 20.7; age 80 → 8.5 / 9.8. (Full table in the CSV.)
- **Survival-to-age (per 100,000 born) — full milestone series read off the vendored CSV (SSA Period Life Table 2023):**
  - reach 50 → 91,126 men (91.1%) / 95,269 women (95.3%)
  - reach 65 → 79,084 men (79.1%) / 87,399 women (87.4%)
  - reach 75 → 62,797 men (62.8%) / 75,248 women (75.2%)
  - reach 80 → 50,785 men (50.8%) / 64,606 women (64.6%)
  - reach 85 → 35,529 men (35.5%) / 49,469 women (49.5%)
  - reach 90 → 19,063 men (19.1%) / 30,504 women (30.5%)
  - reach 100 → 999 men (1.0%) / 2,758 women (2.8%)
- **Median age the original cohort reaches** (linear interpolation between the two ages bracketing lx = 50,000, derived from the same CSV): about **80 for men** (computed 80.28) and about **85 for women** (computed 84.84). Anchored at ±1 yr on each side in the build.
- Prose hook: "the older you already are, the older you're expected to reach — a 65-year-old man averages 18 more years (to ~83), well past the 75.8 figure quoted at birth."
- **Age-reckoning example (verified):** a person born December 2000 was, in late 2022, 22 by international age, 23 by counting age, and 24 by Korean age.
- **Computation facts:** months have 28–31 days and years 365/366, so age must be computed by borrowing across actual month lengths, not by dividing total days by 365.25. The leap-day (Feb 29) "leapling" born has a birthday only once every 4 years on the calendar, though they age normally (in common law / most jurisdictions they're treated as having a birthday on Feb 28 or Mar 1 in common years for legal-age purposes — frame generally, note it varies).

## 4. The narrative (prose-able — this is the moat)
- **Capsule (draft):** "Enter your date of birth and this calculator gives your exact age in years, months, and days — plus how many days, hours, and minutes you've been alive, the weekday you were born, and how your age compares with statistical life expectancy. Age sounds simple, but it's calculated by counting whole years, then months, then days across calendar months of different lengths — which is why your age isn't just your total days divided by 365."
- **How age is calculated (prose + the date-math):** explain the year→month→day borrowing, why naive division fails, leap years, and the leapling edge case. A diagram SVG supports it.
- **Other ways of counting age (the information-gain section):** chronological/international age vs East Asian "Korean age" and "counting age"; the South Korea 2023 law and the worked example; note it was the last East Asian holdout and the system persists socially. Sourced.
- **What your age means statistically (the data section):** the SSA life-expectancy-by-age curve; the counter-intuitive point that remaining life expectancy rises with current age; survival-to-65/90 stats. **Framing: neutral population statistics, forward-looking ("average remaining years"), explicitly a population average and not a personal prediction. No morbid "countdown to death" framing.**
- **Days/hours/minutes alive:** the unit conversions, explained, with the caveat that "days alive" depends on leap years.
- Optional brief myth-buster: the "1 human year = 7 dog years" rule is a myth, not a calculation — keep to one honest sentence if included.

## 5. Tool spec
- **Inputs:** date of birth (required); "age at this date" (optional, default = today); optional sex selector used ONLY to pick the life-expectancy column (label clearly, optional, default to showing both M/F). Prominent **Calculate** button. Results hidden until pressed.
- **Computation:** exact age via date borrowing (years, months, days); total days/weeks/hours/minutes alive; next-birthday countdown; weekday of birth; generation (link to /generation-calculator); life-expectancy lookup from the CSV (nearest exact age) → average remaining years + projected age, shown for the chosen sex or both. No network calls; ship the life table as static JSON built from the CSV.
- **Result reveal:** headline exact age (Y/M/D) large; unit breakdown (days/weeks/hours/min); next-birthday line; weekday-born line; the life-expectancy module (your age → avg remaining years, with the SSA curve and your point marked); profile-mesh links.
- **Deep-link:** `/age-calculator?dob=YYYY-MM-DD`. **OG image:** "You are 39 years, 4 months, 2 days old" style card.

## 6. FAQ (genuine, sourced)
- Q: How is age calculated? A: count completed years, then months, then days across actual month lengths — not total days ÷ 365.25, which drifts because months and years vary in length.
- Q: How many days old am I? A: the tool computes it exactly; it varies with how many leap days fell in your lifetime.
- Q: What's the difference between Korean age and international age? A: international age starts at 0 and adds a year each birthday; Korean age made you 1 at birth and added a year every Jan 1 — South Korea standardized on international age for official use on June 28, 2023.
- Q: How long am I expected to live at my age? A: per the SSA 2023 period life table, average remaining years rise as you age — e.g. ~18 more years for a 65-year-old man, ~20.7 for a woman; it's a population average, not a personal prediction.
- Q: How are leap-year birthdays (Feb 29) counted? A: leaplings age normally; their calendar birthday lands once every four years, and laws differ on whether Feb 28 or Mar 1 counts in common years.

## 7. Interlinks
- Out to: /generation-calculator (your generation), /day-of-week-born (weekday born), /birthday-countdown (next birthday), /leap-year (leaplings), / (rarity of your birthday). Phase-2: profile mesh.
- Linked in from: hero profile mesh, nav, /generation-calculator, /day-of-week-born.
- Breadcrumb: Home > Age Calculator.

## 8. Meta
- Title: "How Old Am I? Age Calculator (Exact Age + Life Expectancy)" — tighten to ≤~60: "How Old Am I? Exact Age Calculator"
- Meta description: "Calculate your exact age in years, months, days, hours from your date of birth — plus days alive, the weekday you were born, and life expectancy at your age."
- Schema: WebApplication + Dataset (SSA life table, US Gov public domain) + Article + sitewide. Match visible content.
- Depth: genuinely supports ~2,200–2,800 words (computation + age-reckoning + life-expectancy + units). Use it; don't pad. The countdown/weekday sub-results stay light and link out to their dedicated pages rather than duplicating them.

## 9. SVGs (2–3+)
- SVG 1 (body + result): **life-expectancy-by-age curve** (M & F lines from the CSV), with the user's age marked on calculate. The data centerpiece.
- SVG 2 (body): **age-reckoning comparison** — one birthdate shown as international vs Korean vs counting age on a small timeline (illustrates the worked example).
- SVG 3 (body or result): **"your age in units"** breakdown (years→months→days→hours bars) OR a survival-curve (survivors-by-age from the CSV). Pick the one that reads cleanest; each must be explained in prose.

## 10. QA Gate sign-off
- [x] Life-table figures from primary SSA source (vendored CSV)  [x] Korean-age law verified (CNN/BBC/CBS)
- [ ] Answer-first capsule in HTML  [ ] every figure explained in prose  [ ] 2–3 SVGs  [ ] life-expectancy framed as population average, non-morbid
- [ ] WebApplication+Dataset+Article schema matches content  [ ] OG image  [ ] interlinks + breadcrumb
- [ ] consolidates all "calculate age from DOB" variants onto THIS one page (no cannibalizing pages)
- [ ] methodology + SSA attribution + "period table, population average" caveat + last-updated
