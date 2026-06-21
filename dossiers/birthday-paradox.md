# DOSSIER — Birthday Paradox (LINK MAGNET)  ·  URL: /birthday-paradox  ·  Template: 1 (tool + explainer)

> Pure computation/probability — the "primary source" is the math, computed and verified (figures below). This is the designated backlink magnet: the math + the crypto application + the real-data tie-in are what earn .edu and developer citations. CC builds only from the verified figures here.

## 1. Intent & keywords
- Primary (1–3): birthday paradox (9,900) · birthday problem (9,900) · the birthday paradox (9,900)
- Secondary: birthday paradox explained (590) · birthday paradox calculator (390) · birthday problem formula (320) · same birthday probability (260) · probability of two people having the same birthday (260)
- Tertiary / question-variants (H2/H3 + FAQ): birthday paradox 23 people · birthday problem simulation · why is the birthday paradox true · two people same birthday probability · birthday attack
- Intent: mostly informational ("explain it / show me the number"), some tool intent ("calculator"). Serve with an interactive simulator + a genuinely clear explanation + the math. This page wins on clarity + depth, not volume.

## 2. Primary source
- **The probabilities are computed**, not cited — verified via exact calculation (and Monte-Carlo for the non-uniform case). Method: P(no shared) = ∏_{k=0}^{n-1} (365−k)/365; P(shared) = 1 − that.
- **Real-distribution figure** reuses BirthdayLab's own rarity dataset (FiveThirtyEight, CC BY 4.0 — already vendored for `/`). Cross-link it.
- **Cryptographic birthday attack:** standard, stable result; cite a reputable reference (e.g. NIST glossary or a standard cryptography text) — do not overstate beyond the ~2^(b/2) result.

## 3. Verified facts & figures (computed)
**Classic birthday problem — P(at least two of n people share a birthday), 365 equally likely days:**
| n people | P(shared) |
|---|---|
| 5 | 2.71% |
| 10 | 11.69% |
| 20 | 41.14% |
| 22 | 47.57% |
| **23** | **50.73%** |
| 30 | 70.63% |
| 40 | 89.12% |
| **41** | 90.32% (first past 90%) |
| 50 | 97.04% |
| **57** | 99.01% (first past 99%) |
| **70** | 99.92% (first past 99.9%) |
| 100 | 99.99997% |
- **367 people guarantee** a shared birthday (366 possible dates incl. Feb 29 → pigeonhole principle).

**The misconception (the key teaching point):** "any two people share a birthday" vs "someone shares YOUR specific birthday":
| n other people | P(someone shares YOUR exact birthday) |
|---|---|
| 23 | 6.12% |
| 100 | 23.99% |
| **253** | **50.05%** (first past 50%) |
| 1,679 | 99.0% |
- So the paradox isn't that 23 is magic — it's that there are C(23,2) = 253 *pairs* among 23 people, each a chance to match. The "253 pairs" ≈ the "253 people you'd need for your own" is a memorable coincidence worth noting (both stem from the same combinatorics).

**Does the real world match? (the unique tie-in):** using actual US birth frequencies (BirthdayLab rarity data, Feb 29 excluded, renormalized), the probability at n=23 is **≈51.0%** (200k-trial simulation) — modestly *higher* than the uniform 50.73%. General theorem: a uniform distribution *minimizes* the coincidence probability, so any real-world clustering (like the US September peak) makes shared birthdays slightly more likely, never less. Present as "about 51%, a touch higher than the textbook figure."

**Variations on the problem — both computed in-house, dual-path verified at build time, cited by name to Wikipedia birthday-problem extensions for the published thresholds.**

*At least 3 people share a birthday (triple-birthday).*
Closed-form (no triple = every date occupies ≤ 2 people):
P(no triple, n people, 365 days) = Σ_{i=0..⌊n/2⌋} [C(365, i) · C(365−i, n−2i) · n! / 2^i] / 365^n
where i = number of dates with exactly 2 people. Independently verified at build time by a state-space DP over (people-placed, dates-with-1-person, dates-with-2-people) — both paths must agree to ±1e-12 at every n from 2 to 100 or the build fails.
| n | P(triple) |
|---|---|
| 30 | 2.85% |
| 50 | 12.64% |
| **88** | **51.11%** (first past 50% — at n=87, P=49.95%) |
| 100 | 64.59% |
Cited threshold: Wikipedia, "Birthday problem — At least three people sharing a birthday." Triple needs ~3.8× more people than the pair version (88 vs 23) because the event requires a coincidence of coincidences, not just any pair.

*Birthdays within 1 calendar day of each other (near-match), non-circular, 365-day year.*
The page explicitly defines this as: at least one pair (i, j) where |day_i − day_j| ≤ 1, with days in [1, 365] treated as a linear interval (Jan 1 and Dec 31 are NOT considered adjacent — non-circular). Other formulations exist in the literature (within-0, circular calendar, 366 days) and give different numbers; this page commits to one and labels it.
Closed-form (count of ordered n-tuples with all pairwise gaps ≥ 2 = n! · C(365 − n + 1, n) = (365 − n + 1)! / (365 − 2n + 1)!):
P(no two within 1 day, n people, 365 linear days) = (365 − n + 1)! / [(365 − 2n + 1)! · 365^n]
Independently verified at build time by exhaustive brute-force enumeration at n = 2 and n = 3 (48.6M tuples) — must agree to ±1e-12 or the build fails. Defined for n ≤ 183.
| n | P(near-match) |
|---|---|
| 5 | 7.96% |
| 10 | 31.42% |
| **14** | **53.68%** (first past 50% — at n=13, P=48.22%) |
| 20 | 80.39% |
Cited threshold: Wikipedia, "Birthday problem — Near matches" (also Abramson & Moser, 1970). Relaxing "exact match" to "within 1 day" collapses the threshold from 23 to 14 — each person effectively claims 3 calendar days instead of 1.

**Cryptographic birthday attack — verified figures.**
Core principle: for an n-bit hash function, a collision is expected after approximately 2^(n/2) attempts (the universally-cited figure; the more exact treatment gives ~2^((n/2)+1), roughly 1.25× higher, which doesn't change the security picture and is presented as a one-line footnote). The square-root reduction is a direct application of the birthday paradox: the number of pairwise comparisons among k hashes is C(k, 2) ≈ k²/2, so a 50% pair-match against an N = 2^n output space lands at k ≈ √N = 2^(n/2). Cited by name: NIST CSRC glossary "birthday attack" (URL: https://csrc.nist.gov/glossary/term/birthday_attack — page MUST be probed at build time before keeping the link); Wikipedia "Birthday attack".

| Hash | Output bits | Naive search | Birthday bound |
|------|------------:|--------------|---------------:|
| MD5 | 128 | ~2^128 | ~2^64 |
| SHA-1 | 160 | ~2^160 | ~2^80 |
| SHA-256 | 256 | ~2^256 | ~2^128 |

Hardcoded bit-size tripwires in the build script: any change to "MD5=128", "SHA-1=160", or "SHA-256=256" fails the build (these are universal constants — if one ever drifts, something is badly wrong upstream).

**Real-world hook: SHAttered (2017).** Marc Stevens, Elie Bursztein, Pierre Karpman, Ange Albertini, and Yarik Markov of Google + CWI Amsterdam published the first practical SHA-1 collision: two different PDF files that produce identical SHA-1 hashes. Reported attack cost: **~2^63.1 SHA-1 computations, as the SHAttered team reported** — treated on this page as a quoted figure, not a recomputed one, locked to that exact string. The result ended SHA-1 for security uses (browsers dropped SHA-1 cert support, Git issued warnings, TLS deprecated it). Cited by name: "the SHAttered announcement" — URL not vendored unless probed and verified.

**Theoretical-vs-practical caveat (the page's differentiator).** The birthday bound 2^(n/2) is a FLOOR on generic-attack cost — it assumes the only thing the attacker can do is hash random inputs and look for collisions. Real hash functions have additional algebraic structure that cryptanalysts can exploit, and the practical collision cost can be much lower than the birthday bound suggests:
- **MD5** — birthday bound 2^64; in practice, chosen-prefix collisions can be computed in seconds-to-minutes on commodity hardware today, far below 2^64.
- **SHA-1** — birthday bound 2^80; SHAttered (2017) found a collision at ~2^63.1, well below the birthday floor via chosen-prefix cryptanalytic techniques. After SHAttered, follow-up work (Leurent–Peyrin "SHA-1 is a Shambles", 2020) brought the cost down further.
- **SHA-256** — birthday bound 2^128; no known practical attack beats it. Considered secure for collision resistance.

The page's framing: distinguish "theoretical birthday bound" (a generic lower-bound on the easiest possible attack) from "broken in practice" (a specific weakness in a specific hash that does much better than the birthday bound). This nuance is the section's value over the standard explainer. Don't flatten it.

## 4. The narrative (prose-able — the moat)
- **Capsule (draft):** "In a room of just 23 people, there's a 50.7% chance two share a birthday — better than even odds. At 70 people it's 99.9%. It feels impossible because we instinctively picture someone matching *our own* birthday (which really does need about 253 people), but the paradox counts every possible pair: 23 people make 253 pairs, and each is a chance to match."
- **Why it feels wrong:** the pairs explanation — C(n,2) grows fast; reframe from "me vs everyone" to "every pair." This is the section that makes it click.
- **The math:** walk the formula step by step (complement: easier to compute "no one shares" first), with the probability table and the curve.
- **Does reality match?** the real-distribution result (~51%) + the uniform-minimizes-collisions theorem, linking to `/` and the September clustering. Genuinely original.
- **Where it matters — the birthday attack:** the cryptography application (hash collisions, ~2^(b/2)), plus a one-line mention of hash-table collision design. This is the link-bait for technical audiences; keep it accurate and cite a standard reference.
- **The guarantee:** 367 people and the pigeonhole principle.

## 5. Tool spec (interactive simulator)
- **Input:** a slider/number for group size n (1–100, default 23). Optional "Simulate a room" button.
- **Live output (calculate/slider):** P(at least two share) for n, the exact percentage, and the user's point marked on the probability curve. The "Simulate a room" button randomly assigns n birthdays and visually highlights any collisions in a grid (run-many-times counter showing empirical vs theoretical convergence — great for engagement + shareability).
- **No data pipeline** beyond the optional real-distribution comparison (reuse the rarity JSON).
- **Deep-link:** `/birthday-paradox?n=23`. **OG image:** "In a room of 23, there's a 50.7% chance two share a birthday."

## 6. FAQ (genuine, computed)
- Q: Why does 23 people give a 50% chance? A: 23 people form 253 possible pairs, and each pair is a chance to match — the odds count pairs, not people.
- Q: How many people for a 99% chance? A: 57 (and 70 gives 99.9%).
- Q: How many to be certain? A: 367 — with 366 possible dates (including Feb 29), the pigeonhole principle guarantees a match.
- Q: How many people share MY specific birthday? A: that's different and much rarer — you'd need about 253 other people for a 50% chance someone matches your exact date.
- Q: What is a birthday attack? A: a cryptographic technique using the same math — a collision in a b-bit hash is expected after only ~2^(b/2) tries, which is why hash sizes are chosen to resist it.

## 7. Interlinks
- Out to: / (rarity, and the real-distribution tie-in), /birthday-twins (shared-birthday framing), /day-of-week-born or /birth-month for the non-uniform point. 
- Linked in from: / hero (contextual), nav, /birthday-twins.
- Breadcrumb: Home > Birthday Paradox.
- This page should be the primary backlink target — keep it genuinely citeable.

## 8. Meta
- Title: "The Birthday Paradox: Why 23 People = 50% Odds (Calculator)" — tighten ≤~60: "Birthday Paradox Calculator & Explainer"
- Meta description: "In a room of 23 people there's a 50.7% chance two share a birthday. See the math, an interactive simulator, the 23-vs-253 misconception, and the cryptographic birthday attack."
- Schema: WebApplication + Article + sitewide. (No Dataset unless the real-distribution comparison is presented as a dataset — optional.) FAQ schema mirroring visible FAQ.
- Depth: ~2,000–2,800 words (intuition + math + real-data + crypto + guarantee). Substance, not padding.

## 9. SVGs (2–3+)
- SVG 1 (centerpiece, body + result): **probability curve** P(shared) vs n (1–100), with 23/50.7%, 57/99%, 70/99.9% labeled; result version marks the user's n.
- SVG 2 (body): **23-vs-253 contrast** — two bars/visuals showing "any two share (23 people)" vs "someone shares yours (253 people)", the core misconception.
- SVG 3 (interactive/result): **room-simulation grid** — n dots assigned random birthdays, collisions highlighted; ties to the "Simulate a room" button.

## 10. QA Gate sign-off
- [x] All classic probabilities computed & verified
- [x] real-distribution figure from BirthdayLab's own data, seeded MC, deterministic across builds
- [x] **Triple-birthday closed-form vs DP — dual-path verified at every n from 2 to 100, ±1e-12**
- [x] **Near-match closed-form vs exhaustive brute-force at n=2 and n=3 — ±1e-12**
- [x] **Triple 50% threshold lands at n=88 (matches Wikipedia)**
- [x] **Near-match 50% threshold lands at n=14 (matches Wikipedia)**
- [x] **Near-match variant explicitly labelled "within 1 calendar day, non-circular, 365-day year"**
- [x] **Hash bit-size tripwires: MD5=128, SHA-1=160, SHA-256=256 (drift fails build)**
- [x] **SHAttered cost frozen as string literal "~2^63.1, as the SHAttered team reported" — no derived claim depends on the exponent**
- [x] **2^(n/2) framing presented as standard approximation; ~2^((n/2)+1) noted in one-line footnote, no deep derivation**
- [ ] Answer-first capsule
- [ ] every figure explained in prose
- [ ] full probability table n=1..100 visible (5×20 grid)
- [ ] §2 derivation expanded to 4 numbered steps (complement → product → factorial → worked at n=5)
- [ ] §5 variants section: H3 triple + H3 near-match, each with mini-table
- [ ] §6 crypto: bit-size table + SHAttered hook + caveat list
- [ ] interactive simulator
- [ ] WebApplication + Article + FAQPage + Breadcrumbs schema matches content
- [ ] OG image (unchanged)
- [ ] interlinks + breadcrumb
- [ ] crypto/birthday-attack claim cites NIST CSRC + SHAttered by name; URL only where probed
- [ ] methodology (all formulas stated; "computed" provenance; dual-path gate documented) + last-updated
- [ ] paragraph audit: 0 offenders (3-4 sentence cap, hard rule)
- [ ] HashAttackScaleSVG present and clearly labelled LOG-SCALE; SHAttered ~2^63.1 marked distinctly from SHA-1's 2^80
- [ ] VariantsCurveSVG overlays the three curves (classic, triple, near-match) with thresholds labelled
