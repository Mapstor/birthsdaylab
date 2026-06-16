# 08 — Visual & Interaction Standards ("above and beyond")

Data visualization is a core differentiator on BirthdayLab, not decoration. Every page must feel **alive and visually compelling** — never static labeled tables with progress bars. Incumbents in this niche are flat; our viz is the reason a visitor stops, plays, and links. This standard is a QA-Gate item: a reviewer should look at any page and want to interact with it.

Ambition with discipline: "above and beyond" means *purposeful, premium motion* — not a carnival. Restraint is part of quality. Every animated element must justify itself and degrade gracefully.

## What every page must have (beyond static charts)

1. **Scroll-triggered entrance.** Charts draw in, bars grow, arcs sweep, and headline numbers **count up** when they scroll into view (IntersectionObserver, fire once). Nothing important just sits there static on load.
2. **Count-up headline stats.** Key figures animate from 0 (or a baseline) to value on reveal. Fast, eased, ~0.6–1.2s.
3. **A live/ticking element where the data is a rate or time.** Births per second, days/seconds alive, countdowns — render a real-time counter. This is our signature device; use it wherever the subject is inherently a rate or elapsed time.
4. **Interactive states.** Hover AND tap tooltips, toggles (e.g., US/World, per-unit, sex), and the existing tool sliders. Interactivity must reveal real data, not just animate for its own sake.
5. **Real chart forms.** Curves, animated arcs/donuts, proportional area, dot/unit charts, calendar heatmaps — chosen to fit the data. A "progress bar in a table row" is not a chart; replace it.
6. **Micro-interactions.** Smooth transitions on every state change (transform/opacity), subtle and quick.

## Hard guardrails (non-negotiable — ambition never overrides these)

- **`prefers-reduced-motion`: fully respected.** Every animation has a static, complete end-state. If the user opts out, render the final state immediately, no motion. Live counters show a static "≈X per second" instead of ticking.
- **Zero CLS.** Reserve final dimensions; animate only `transform`/`opacity`; never reflow layout. Counters use fixed-width tabular numerals so digits don't jump.
- **Accessibility first.**
  - Every SVG: `<title>` + `<desc>` + `role="img"`; legible without color alone (shape + label).
  - Interactive elements keyboard-operable and focus-visible; tap targets ≥44px.
  - **Rapidly-updating counters are `aria-hidden`** with a concise static `sr-only` summary (e.g. "About 4 births per second worldwide"). NEVER point `aria-live` at a fast ticker — it floods screen readers.
- **Performance.** Hand-coded SVG + CSS/Web Animations; at most one `requestAnimationFrame` loop per page (the ticker); IntersectionObserver for triggers; pause rAF when the tab/section is offscreen. No charting libraries. LCP element stays static HTML (never an animation). Keep INP < 200ms.
- **Honesty (verified-or-omitted applies to motion too).** A live counter is an **illustration of an average rate, explicitly labeled as an estimate** ("estimated from average rates — not live data"). Never imply real-time precision we don't have. Animated values must land on the verified figure.
- **Mobile-first.** Animations smooth on a mid-range phone; every hover interaction has a tap equivalent.

## Per-template expectations

- **Tool pages (T1):** the calculate-reveal already animates; ADD count-up on the result numbers, a drawing-in result chart, and a live element where apt (e.g. a "days/seconds alive" ticker on the age calculator; the probability curve easing as the slider moves).
- **Data/hub pages (T2):** scroll-animated charts + count-up stats + a live counter where the subject is a rate (births/sec on the birth-statistics hub). Real chart forms, not labeled bars.
- **Reference pages (T3):** scroll-draw the entity viz (e.g. a sign's date band sweeping onto a year wheel); hover/tap for detail.

## The bar, stated plainly

Before commit, ask: **"Would this make someone stop scrolling and play with it? Does it feel premium, or like a spreadsheet with a coat of paint?"** If it's the latter, it's not done. Every page ships at least one signature interactive/animated moment beyond static charts — within every guardrail above.
