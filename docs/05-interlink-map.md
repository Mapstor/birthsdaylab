# 05 — Internal Linking Map (topical cluster + profile mesh)

Internal links do three jobs here: pass authority to the money pages, prove topical depth to crawlers and LLMs, and route users into the tools (engagement). Build the graph deliberately; no orphan pages, no random link dumps.

## The hub-and-spoke skeleton
- **Pillar hubs:** `/` (rarity, also homepage), `/birth-statistics`, `/zodiac-signs`, `/birthstones`, `/birth-flowers`, `/chinese-zodiac`.
- Each hub links DOWN to all its spokes; every spoke links UP to its hub. Bidirectional, always.
- Breadcrumbs on every page (Home > Hub > Page) with BreadcrumbList schema.

## The profile mesh (the engine)
The `/` rarity tool, on Calculate, renders a shareable "birthday profile" for the entered date. Each module deep-links to the relevant page:
- rarity rank → stays on `/` (with link to `/birth-month` for context)
- weekday → `/day-of-week-born`
- how many share it → `/birthday-twins`
- generation → `/generation-calculator`
- zodiac sign → `/zodiac-signs/[sign]` (Phase 2)
- birthstone → `/birthstones/[month]` (Phase 2)
- birth flower → `/birth-flowers/[month]` (Phase 2)
Each of those pages links back to the `/` tool ("see how rare this date is"). This makes one entered date traverse the whole site and is also the shareable unit that earns off-site mentions.

## Cross-pillar contextual links (only where genuinely related)
- `/leap-year` ↔ `/zodiac-signs` (Feb 29 sign note) and ↔ `/birthday-paradox` (leap-year edge case).
- `/birth-month` ↔ that month's `/birthstones/[month]` and `/birth-flowers/[month]`.
- `/birthstones/[month]` ↔ `/birth-flowers/[month]` (same month, sibling attributes).
- `/birthday-paradox` ↔ `/birthday-twins` (shared-birthday probability).
- `/birth-statistics` ↔ `/birth-rate-trends` ↔ `/birth-month` (the natality cluster, tightly interlinked).

## Anchor text
- Descriptive, varied, human ("how rare your birthday is", "which day of the week you were born"). Never exact-match-stuffed, never "click here".
- Match the destination page's primary query loosely, not robotically.

## Rules
- Every new page must add its links to its hub and receive a link from its hub in the same commit (no orphans).
- 3–8 contextual in-body links per page is plenty; quality over quantity.
- Phase-2 pages are wired into the profile mesh as they ship; until then those modules link to the relevant hub.
