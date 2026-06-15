# 00 — Master Spec: BirthdayLab.com

## Thesis
A data-and-tools authority on everything encoded in a date of birth. We win a contested-but-beatable niche by being the deepest, best-sourced, best-visualized site on a tight topic, led by interactive tools that incumbents don't offer. Depth over sprawl: ~11 Phase-1 pages + ~52 Phase-2 pages ≈ ~63 indexable URLs total — every one carrying unique verified data.

## Competitive context
- The validated beachhead (birthday rarity) is dominated by `birthdayrank.com`, a thin-page site ranking #1 at low keyword difficulty (KD 31–40). Beatable by a real tool + real data.
- The broader "everything about your birthday" space has weak incumbents on generic domains (birthday-facts.com, mybirthdayfacts.com, birthdayscan.com, mybirthday.ninja) — low-quality trivia/monetization. Demand validated; quality bar low; we clear it easily.
- Unwinnable lane to avoid: celebrity "famous birthdays" (famousbirthdays.com / IMDb). We do not target it; a small dynamic "who shares this date" module on the tool is the only nod to it.

## Architecture (see 07-sitemap.md for full URL tree)
- **Homepage = the HERO tool** (rarity calculator), concentrating authority on the lowest-competition money cluster and acting as the internal-link engine (the "birthday profile" mesh).
- **Phase 1 (beachhead, ship first, ~11 URLs):** rarity hero, birth-month rarity, birthday-twins, birth-statistics hub, birth-rate-trends, birthday-paradox simulator (link magnet), age-calculator, birthday-countdown, day-of-week-born, leap-year, generation-calculator. All low-competition; half are pure-computation tools with zero data risk.
- **Phase 2 (expansion, after P1 ranks, ~52 URLs):** zodiac signs (hub + 12), birthstones (hub + 12), birth flowers (hub + 12), chinese zodiac (hub + 12). High volume, contested, calendrical facts only.
- **Spinoff (NOT on this domain):** due-date/conception/pregnancy (~6M/mo) is YMYL and saturated — keep off BirthdayLab to protect the topical core.

## Phasing & sequencing
1. Foundational files (this package).
2. Prototype + polish Template 1 (hero rarity page) with full dossier — the gold-standard reference page.
3. Prompt-by-prompt build of Phase 1, each page gated by its dossier and the QA Gate.
4. Trust pages + XML sitemap + schema QA. Apply to AdSense only when Phase-1 pages are complete and substantial (never with thin tool stubs; no empty Phase-2 routes live during review).
5. Measure Phase-1 rankings, then open Phase 2 one pillar at a time.

## Success metrics
- Primary: organic traffic to the Phase-1 cluster; rankings vs birthdayrank on the rarity terms.
- Secondary: AI-citation share (monthly manual sampling across Google AIO, ChatGPT, Gemini, Perplexity on top ~30 target queries); backlinks to the paradox simulator and downloadable datasets.
- Health: Core Web Vitals green; AdSense approved; zero core-update drops.

## Monetization
AdSense first (apply post-Phase-1 once substantial), Raptive later at scale. Parenting/family is a premium ad vertical; the value is in traffic + RPM, not page count.
