# DOSSIER — Most Common Birth Month  ·  URL: /birth-month  ·  Template: 2 (data article, with a mini date→month lookup)

> Completes the natality cluster. The hook is the per-day-vs-total subtlety: September is the most common month to be born on an average day, but August has the most births overall (it has 31 days). REUSES the FiveThirtyEight 1994–2014 data already vendored for `/`. CC builds only from the verified figures below (computed from that data).

## 1. Intent & keywords
- Primary (1–3): most common birth month (9,900) · most popular birth month (9,900) · least common birth month (1,600)
- Secondary: most popular birth months in order (1,300) · rarest birth month · busiest birth month · what month are most babies born · least popular birth month
- Tertiary / question-variants (H2/H3 + FAQ): most common birthday month · what is the most common month to be born · birth month rankings · why are most babies born in late summer
- Intent: a ranking question ("which month?") with a surprising answer that depends on how you measure. Lead with both senses immediately, give the full 12-month ranking table, explain the per-day-vs-total distinction. ONE page, 12 months in a table — NOT 12 pages.

## 2. Sources
- **Births by month:** REUSE the FiveThirtyEight 1994–2014 data already vendored for `/` (CC BY 4.0; CDC/NCHS 1994–2003 + SSA 2004–2014). Same attribution string. Figures below were computed from it — add a monthly block to the existing rarity build script (or a small derived JSON), sanity-gated against §3.
- **The "why" (late-summer peak):** the seasonal pattern is in the data; the common explanation (winter-holiday conception ~9 months earlier) is a hypothesis — frame as the commonly cited explanation, not proven. Same framing as `/`.

## 3. Verified facts & figures (computed from the vendored 1994–2014 data; total 85,386,227 births)
**By average births per DAY (the fair "most common month to be born" measure):**
| Rank | Month | Avg births/day |
|---|---|---|
| 1 | **September** | 11,764 |
| 2 | August | 11,668 |
| 3 | July | 11,522 |
| 4 | June | 11,267 |
| 5 | October | 11,158 |
| 6 | May | 10,984 |
| 7 | December | 10,942 |
| 8 | March | 10,940 |
| 9 | February | 10,940 |
| 10 | November | 10,881 |
| 11 | April | 10,836 |
| 12 | **January** | 10,678 (lowest) |
- September has **~10% more births per day than January.**

**By TOTAL share of all births (raw count over the period):**
- Most: **August 8.90%**, then July 8.78%, September 8.68%. August leads because it has 31 days and a near-top per-day rate.
- Least: **February 7.60%** — but only because it's the shortest month; per day February is mid-pack (10,940, tied with March).

**The key distinction to teach:** "most common birth month" has two correct answers. Per day → September (real late-summer peak). By total count → August (calendar artifact of 31 days). February is "least" only by total, purely because it's short.

**Within-month detail (computed from the same FiveThirtyEight 1994–2014 data, Feb 29 excluded from per-month rankings as elsewhere on the site).** "Within-month spread" = (highest day's avg/year − lowest day's avg/year) / lowest, so the metric matches the page's existing "September is ~10% above January" framing exactly. Stated plainly on the page.

| Month | Most-common date | Least-common date | Spread (max−min)/min |
|---|---|---|---|
| Jan | Jan 24 (11,049) | Jan 1 (7,792) | 41.8% |
| Feb | **Feb 14** (11,636) | Feb 13 (10,604) | 9.7% |
| Mar | Mar 21 (11,181) | Mar 13 (10,654) | 4.9% |
| Apr | Apr 4 (11,219) | Apr 1 (10,300) | 8.9% |
| May | May 23 (11,525) | May 26 (10,401) | 10.8% |
| Jun | Jun 27 (11,590) | Jun 8 (11,025) | 5.1% |
| Jul | Jul 7 (12,108) | **Jul 4** (8,796) | 37.7% |
| Aug | Aug 8 (11,951) | Aug 3 (11,332) | 5.5% |
| **Sep** | **Sep 9** (12,301 — global #1) | Sep 1 (10,930) | 12.5% |
| Oct | Oct 1 (11,720) | Oct 31 (9,978) | 17.5% |
| Nov | Nov 21 (11,567) | Nov 27 (9,718) | 19.0% |
| **Dec** | Dec 20 (12,009) | **Dec 25** (6,574 — global #365) | 82.7% |

The (max−min)/min metric is sensitive to deep single-day dips (Dec 25 = 6,574 / yr makes December's spread huge); that's the right behaviour because the dips are real and the metric is honest about them. Both spreads above 40% (January, July, December) and Nov 19% are driven by holiday-clustered date-specific dips — Jan 1, Jul 4 + Jul 5, Nov 23–27 (Thanksgiving), Dec 24–26. February's modest 9.7% is led by **Feb 14 (Valentine's Day, the within-month max)** — quietly consistent with the 9-month-shift section.

**Top 5 dates within each month (compact mini-cards — 60 data points across 12 cards). All computed from the same rarity dataset; non-leap dates only.**
- Jan: 01-24 (11,049), 01-10 (11,023), 01-04 (11,019), 01-14 (10,976), 01-11 (10,975)
- Feb: 02-14 (11,636), 02-15 (11,188), 02-07 (11,149), 02-22 (11,111), 02-08 (11,063)
- Mar: 03-21 (11,181), 03-17 (11,137), 03-01 (11,129), 03-14 (11,119), 03-07 (11,087)
- Apr: 04-04 (11,219), 04-11 (11,059), 04-02 (11,004), 04-18 (11,004), 04-25 (10,996)
- May: 05-23 (11,525), 05-24 (11,367), 05-22 (11,288), 05-16 (11,283), 05-21 (11,254)
- Jun: 06-27 (11,590), 06-28 (11,557), 06-30 (11,547), 06-20 (11,502), 06-25 (11,406)
- Jul: 07-07 (12,108), 07-08 (11,944), 07-01 (11,860), 07-02 (11,828), 07-11 (11,794)
- Aug: 08-08 (11,951), 08-29 (11,924), 08-15 (11,921), 08-28 (11,855), 08-22 (11,825)
- **Sep: 09-09 (12,301), 09-19 (12,229), 09-12 (12,224), 09-17 (12,148), 09-10 (12,143)** — global top 5 are all September
- Oct: 10-01 (11,720), 10-03 (11,674), 10-02 (11,572), 10-10 (11,556), 10-04 (11,490)
- Nov: 11-21 (11,567), 11-20 (11,442), 11-01 (11,350), 11-07 (11,308), 11-19 (11,255)
- Dec: 12-20 (12,009), 12-29 (11,956), 12-19 (11,935), 12-30 (11,889), 12-28 (11,855)

**Working back nine months — conception months (MONTHLY-LEVEL inference only).** A pure labelling shift of the monthly birth aggregate: the month-level seasonal signal in births implies a corresponding seasonal signal in conceptions ~9 months earlier. The 9-month shift is an approximation — gestation is 38–40 weeks and varies — and the inference is at the MONTH level. **The daily-level holiday dips (Christmas, Thanksgiving, July 4, New Year's) are scheduling artifacts of elective deliveries and carry NO conception-side meaning whatsoever.** Stated explicitly on the page so no reader can confuse the monthly seasonal signal with the daily scheduling signal.

| Conception month → Birth month | Births/day | Rank |
|---|---|---|
| **December → September** | 11,764 | #1 |
| November → August | 11,668 | #2 |
| October → July | 11,522 | #3 |
| September → June | 11,267 | #4 |
| August → May | 10,984 | #5 |
| July → April | 10,836 | #11 (wait, → see actual order) |
| (full table populated from monthly.avgPerDay shifted by 9) | | |

The "winter-holiday-conception" framing remains **commonly cited, not proven** — same verbatim wording as `/` and `/birth-rate-trends`. No claim drift across pages.

**Seasonal stability across the 1994–2014 window (computed from the SAME raw FTE CSVs that build the rarity data, re-aggregated per-year).** The pattern is **stable in mean** with year-to-year noise. This is a finding worth stating plainly: the seasonal peak held ~constant in magnitude across the full window, even while U.S. fertility per 1,000 population was declining over the same period — **the absolute count fell, the seasonal shape didn't**. Not overstated as a trend, not buried as a non-finding.

| Year | Sept/day | Jan/day | Sept–Jan premium |
|---|---|---|---|
| 1994 | 11,307 | 10,345 | 9.30% |
| 1995 | 11,303 | 10,194 | 10.88% |
| … (21 rows total) | | | |
| 2014 | 11,683 | 10,644 | 9.76% |

| Window | Mean premium |
|---|---|
| 1994–2014 (all 21 years) | **10.20%** |
| 1994–2000 (first 7) | 10.36% |
| 2008–2014 (last 7)  | 9.95% |
| **Difference (early → late)** | **−0.40 pp** (within year-to-year noise of ±~3 pp) |
| Year-to-year range | **5.60% (2001) → 13.85% (2006)** |

Same stitching as `scripts/build-rarity-data.ts`: CDC for 1994–2003, SSA for 2004–2014 (the 2000–2003 SSA overlap dropped). Output: `data/birth-month-stability.json`. Sanity-gated against all the figures above.

## 4. The narrative (prose-able — 3–4 sentence paragraphs)
- **Capsule (draft):** "September is the most common month to be born in the US — on an average September day about 11,764 babies are born, more than any other month, and January is the lowest at 10,678. But if you count total births, August edges ahead, simply because it has 31 days and a near-top daily rate. Both are right; they just measure different things. (Figures: 85 million US births, 1994–2014, FiveThirtyEight/CDC/SSA.)"
- **Most common by day:** September leads, late summer (Jul–Sep) clusters at the top; explain the ~10% September-vs-January gap.
- **Most common by total:** August, because 31 days; show why the per-day winner and the total winner differ.
- **Least common:** January per day; February by total (and WHY — it's short, not unpopular per day). Bust the "February is the rarest birth month" oversimplification.
- **Why late summer peaks:** the real seasonal pattern; the winter-holiday-conception explanation as the commonly cited (not proven) reason — same framing as `/`. Cross-link the rarity page (Sept 9 is the single most common day, consistent with this).
- Ties to the cluster: link UP to `/birth-statistics`, across to `/` (the day-level view) and `/day-of-week-born`.

## 5. Tool / interactive element
- A small **"what's the most common month?" is answered by the table**, plus an optional tiny date→month-rank lookup ("enter your birth month → see its rank and avg/day"). Keep it light; the page's value is the ranking + explanation, not a heavy calculator. (Template 2 with a small interactive, not a full T1 tool.)

## 6. SVGs / viz (docs/08 — animated, interactive)
- **Signature: the 12-month ranked bar chart**, by avg births/day, September highlighted, January lowest; bars draw in / count up on scroll. A toggle to switch between "per day" and "total share" makes the
  August-vs-September distinction visceral and interactive (the teaching moment). Reuse lib/anim + components/anim.
- SVG 2: a **seasonal curve** (Jan→Dec) showing the late-summer hump, annotated.
- No live ticker (not a rate over time). All docs/08 guardrails (reduced-motion final state, zero CLS, accessible, one rAF).

## 7. FAQ (genuine, computed)
- Q: What is the most common birth month? A: September, by births per day (~11,764) — late summer leads; by total count August is highest because it has 31 days.
- Q: What is the least common birth month? A: January has the fewest births per day; February has the fewest in total, only because it's the shortest month.
- Q: Why are so many babies born in late summer? A: a real seasonal peak, most commonly attributed to winter-holiday conception about nine months earlier (an explanation, not proven).
- Q: Are most birthdays in September? A: September has the highest daily birth rate and the single most common day (September 9) — see the rarity page.
- Q: Most popular birth months in order? A: by avg/day: September, August, July, June, October, May, December, March, February, November, April, January.

## 8. Interlinks
- Out to: / (rarity — the day-level detail + Sept 9), /birth-statistics (hub), /day-of-week-born, /birthstones/[month] + /birth-flowers/[month] (Phase 2, plain text until built).
- Linked in from: /birth-statistics hub, / profile mesh ("the month you were born"), nav/cluster.
- Breadcrumb: Home > Birth Statistics > Birth Month (cluster spoke).

## 9. Meta
- Title: "Most Common Birth Month: September vs August (US Data)" — tighten ≤~60: "The Most Common Birth Month (US Data)"
- Meta description: "September is the most common month to be born per day; August has the most births overall. See the full 12-month ranking and why late summer peaks, from 85M US births."
- Schema: Article + Dataset (FiveThirtyEight, CC BY 4.0) + sitewide. Match visible content; FAQ mirrors visible FAQ.
- Depth: ~1,600–2,200 words. The ranking + the two-senses distinction + the seasonal "why" carry it; don't pad.

## 10. QA Gate sign-off
- [x] month figures computed from the vendored FiveThirtyEight data
- [x] monthly block added to build + sanity-gated (Sept/day 11,764; Jan/day 10,678; Aug total 8.90%; Feb total 7.60%)
- [x] **within-month detail anchors: Sep 9 = within-Sep #1 + global #1; Dec 25 = within-Dec #last + global #last; Feb 14 = within-Feb #1; Jul 4 = within-Jul #last; Jan 1 = within-Jan #last**
- [x] **within-month spread metric = (max−min)/min, stated plainly on page**
- [x] **per-year premium anchors: mean 10.20%, range 5.60%–13.85%, early-vs-late delta −0.40pp (within noise)**
- [x] **stability finding worded as "absolute count fell, seasonal shape didn't" — stable-despite-decline result**
- [x] **conception inference at MONTHLY level only; daily holiday dips are scheduling artifacts, explicitly distinguished — no reader can conflate the two**
- [x] **"winter-holiday-conception" framing verbatim with `/` and `/birth-rate-trends` (commonly cited, not proven)**
- [x] **Feb 29 excluded from per-month tables, labeled — consistent with `/`**
- [ ] dual-sense answer-first capsule  [ ] every figure in prose  [ ] 3–4 sentence paragraphs  [ ] docs/08 animated ranked bars + per-day/total toggle
- [ ] Article + Dataset schema matches content  [ ] OG  [ ] interlinks + breadcrumb (cluster spoke)  [ ] CC BY 4.0 attribution + "US 1994–2014"
- [ ] 12 months in ONE table, NOT 12 pages  [ ] "February rarest" oversimplification corrected  [ ] no double-render of the bar chart on any interactive state (standing rule)
- [ ] §4 within-month detail: extrema table (12 rows) + top-5 cards (12 × 5)
- [ ] §5 conception H3: 12-row table + monthly-vs-daily distinction visible
- [ ] §5 stability H3: YearlyPremiumSVG (scatter + mean line + ±1σ band, NO trendline) + paragraph
- [ ] paragraph audit: 0 offenders (3–4 sentence cap, hard rule)
- [ ] word count within 1,800–2,200 range
