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
- [x] month figures computed from the vendored FiveThirtyEight data  [ ] monthly block added to build + sanity-gated (Sept/day 11,764; Jan/day 10,678; Aug total 8.90%; Feb total 7.60%)
- [ ] dual-sense answer-first capsule  [ ] every figure in prose  [ ] 3–4 sentence paragraphs  [ ] docs/08 animated ranked bars + per-day/total toggle
- [ ] Article + Dataset schema matches content  [ ] OG  [ ] interlinks + breadcrumb (cluster spoke)  [ ] CC BY 4.0 attribution + "US 1994–2014"
- [ ] 12 months in ONE table, NOT 12 pages  [ ] "February rarest" oversimplification corrected  [ ] no double-render of the bar chart on any interactive state (standing rule)
