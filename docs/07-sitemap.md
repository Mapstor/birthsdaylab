# 07 — Sitemap (URL architecture, SERP-domination build)

Stack: Next.js App Router + TS + Tailwind, SSR/SSG, Vercel. ~63 indexable URLs total by design — depth over sprawl.

## Load-bearing decisions
1. **Homepage = the HERO tool** (rarity calculator), not a brand splash — strongest URL points at the validated money cluster, and it's the internal-link engine (profile mesh).
2. **One canonical URL per intent** — near-duplicate phrasings collapse onto one page; no cannibalization.
3. **Finite dynamic routes only** — `[sign]`, `[month]`, `[animal]` = 12 each via `generateStaticParams`. NO `[date]` (366) or `[year]` (80+) routes. The fan-out cap is structural.

## URL conventions
Lowercase, hyphenated, no trailing slash, flat (max 2 levels). Self-canonical. Tools at root level. One XML sitemap, priority-weighted (hubs 0.9–1.0, tools 0.9, spokes 0.7).

## PHASE 1 — beachhead (~11 URLs, ship first)
| URL | Type | Primary target | Schema |
|---|---|---|---|
| `/` | HERO tool (rarity) | most common / rarest / how rare is my birthday | WebApplication + Dataset + Article |
| `/birth-month` | Data article + mini-tool | most/least common birth month | Article + Dataset |
| `/birthday-twins` | Article + tool module | birthday twin · who shares my birthday | Article |
| `/birth-statistics` | Pillar hub (natality) | how many babies born each day | Article + Dataset |
| `/birth-rate-trends` | Data-viz article | declining birth rate · us birth stats by year | Article + Dataset |
| `/birthday-paradox` | Explainer + simulator (link magnet) | birthday paradox · birthday problem | Article + WebApplication |
| `/age-calculator` | Tool | how old am i · calculate age from DOB | WebApplication |
| `/birthday-countdown` | Tool | birthday countdown · days until my birthday | WebApplication |
| `/day-of-week-born` | Tool | day of week calculator · what day was i born | WebApplication |
| `/leap-year` | Hub tool + article | next leap year · leap year birthday | Article + WebApplication |
| `/generation-calculator` | Tool | what generation am i | WebApplication |

Trust pages (not keyword targets, E-E-A-T critical): `/about`, `/methodology`, `/privacy`, `/contact`.

## PHASE 2 — calendrical identity (~52 URLs, after P1 ranks; facts only)
- `/zodiac-signs` + `/zodiac-signs/[sign]` ×12 + date→sign tool
- `/birthstones` + `/birthstones/[month]` ×12 + month→stone tool
- `/birth-flowers` + `/birth-flowers/[month]` ×12 + tool
- `/chinese-zodiac` + `/chinese-zodiac/[animal]` ×12 + year→animal tool

Each spoke carries genuinely distinct verified data (own dossier). A per-date page would be near-identical to its neighbor — that's why the tool handles arbitrary dates and we ship 12 real pages, not 366 thin ones.

## Internal mesh
`/` tool result = the distributor: one DOB → rarity + weekday + share-count + generation (+ sign/stone/flower in Phase 2), each deep-linking to its page; each links back. Hub↔spoke bidirectional; breadcrumbs sitewide. (Full scheme in 05-interlink-map.md.)

## Next.js route mapping
```
app/
  page.tsx                          -> /            (HERO rarity tool)
  birth-month/page.tsx
  birthday-twins/page.tsx
  birth-statistics/page.tsx
  birth-rate-trends/page.tsx
  birthday-paradox/page.tsx
  age-calculator/page.tsx
  birthday-countdown/page.tsx
  day-of-week-born/page.tsx
  leap-year/page.tsx
  generation-calculator/page.tsx
  methodology/page.tsx  about/page.tsx  privacy/page.tsx  contact/page.tsx
  zodiac-signs/page.tsx
  zodiac-signs/[sign]/page.tsx      -> generateStaticParams() = 12 signs ONLY
  birthstones/page.tsx
  birthstones/[month]/page.tsx      -> 12 months ONLY
  birth-flowers/page.tsx
  birth-flowers/[month]/page.tsx    -> 12 months
  chinese-zodiac/page.tsx
  chinese-zodiac/[animal]/page.tsx  -> 12 animals
  sitemap.ts                        -> emits all of the above (finite)
```
Fixed 12-item `generateStaticParams` arrays are the hard guarantee against per-date/per-year fan-out.
