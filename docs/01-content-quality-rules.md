# 01 — Content & Quality Rules (the house style)

This is the writing contract for every page. The goal on every page is "best-in-class for this exact query" — better sourced, better explained, better visualized than any competitor. Nothing matters more than per-page quality.

## Voice & prose

- **Answer-first.** The first ~100 words answer the page's primary query completely, in plain extractable language. State the headline fact and its source immediately. Everything after expands it.
- **Data-heavy, but every number is explained.** Never drop a statistic, table, or chart without prose around it telling the reader what the number is, where it comes from, and why it matters. No orphan figures. No naked tables. A chart is always introduced and interpreted in text.
- **No undifferentiated blocks of text.** Hard limit: 3–4 sentences per paragraph, no exceptions. Anything longer must be split or broken with a subheading, table, list, or SVG. No walls of text anywhere — body, methodology, and FAQ answers included. The page must stay scannable and visually rhythmic throughout.
- **Plain, confident, specific.** Short sentences. Concrete nouns and exact figures over vague qualifiers. Name sources in-text ("according to the SSA…", "CDC natality data shows…").
- **Human editorial voice, never fabricated.** Interpret the data with genuine analysis and a point of view ("the September clustering lines up with a December conception peak"). Do NOT invent personal experience, anecdotes, or credentials. The expertise on display is real analysis of real data.
- **Reading level:** clear general-audience. Explain any technical term (percentile, crude birth rate) the first time it appears.

## Length = substance, not a target

Most pages will land in the 2,000–4,000 word range because they genuinely have that much verified material (rarity, birth statistics, each zodiac/birthstone page). That is the expectation for data-rich pages. But length follows substance:

- Write everything the topic genuinely supports, sourced and explained. Aim high.
- Never pad. A utility with little to say (e.g. a countdown tool) gets a tight, excellent page, not 3,000 words of filler. Padding triggers the exact AI-bloat penalty we are avoiding.
- The test is **information gain**: does this page contain substantial information a reader can't easily get elsewhere? If a section adds no information, cut it.

## Every claim is sourced

- Each number/date/fact traces to a primary source recorded in the page's dossier, and the page cites it (in-text attribution + a references/methodology section + the data-source footer).
- Prefer primary sources: SSA, CDC/NCHS, UN WPP, World Bank, Pew Research, GIA / Jewelers of America, official astronomical convention. Never cite competitors or content farms.
- If a fact can't be verified to a primary source, it does not go on the page.

## Visuals — 2–3 meaningful SVGs per page

- Every page carries 2–3 inline SVGs that **depict the actual subject/data** — a distribution curve, a ranked bar chart, a calendar heatmap, a timeline, a labeled diagram. Not decorative.
- SVGs are accessible: `<title>`/`<desc>`, sensible `aria`, readable without color alone.
- Tool result charts are generated from the computed result; reference-page SVGs illustrate that page's specific data (e.g. the date band for a zodiac sign on a year wheel).
- Each SVG is introduced and explained in the surrounding prose.

## Tool/calculator UX (applies to Template 1)

- A visually impactful input panel and a clear, prominent **Calculate** button. Inputs are obvious and friendly on mobile.
- Results are hidden until the user hits Calculate. On calculate, reveal a rich result block: the headline answer, SVG chart(s), supporting table(s), and secondary stats — substantially more than the user expected.
- The result is deep-linkable (URL encodes input) and produces a shareable per-result OG image.
- Static, crawlable editorial content sits below the tool so the page has substance for users and crawlers even before interaction.

## Structure of a typical page (adapt per template)

1. H1 = primary query. 2. Answer-first capsule. 3. (Tool, if applicable.) 4. The core data: chart + table + prose explaining every figure. 5. Deeper analysis / context sections (H2s phrased as real sub-queries). 6. Genuine FAQ answering question-variants from the keyword map. 7. Methodology + data sources + last-updated. 8. Contextual interlinks.

## Anti-patterns (automatic fail)

- Walls of text; tables or charts with no explanatory prose; orphan numbers.
- Any unsourced statistic or invented fact; any fabricated experience/credential.
- Padding to hit a word count; sections that add no information.
- Two pages in a set sharing boilerplate paragraphs (duplicate/templated content).
- Decorative-only images standing in for real data SVGs.
- Keyword stuffing; templated meta descriptions; machine-speak written "for AI."
