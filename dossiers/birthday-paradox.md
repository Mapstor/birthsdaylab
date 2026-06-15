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

**Cryptographic birthday attack:** a collision in a b-bit hash is expected after roughly 2^(b/2) hashes (≈ √N for N possible outputs), far fewer than the N you'd naively expect. E.g. a 128-bit hash → ~2^64 (~1.8×10^19) hashes for a 50% collision chance. This is why hash output sizes are chosen with the birthday bound in mind.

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
- [x] All probabilities computed & verified  [x] real-distribution figure from BirthdayLab's own data
- [ ] Answer-first capsule  [ ] every figure explained in prose  [ ] 2–3 SVGs  [ ] interactive simulator
- [ ] WebApplication+Article schema matches content  [ ] OG image  [ ] interlinks + breadcrumb
- [ ] crypto/birthday-attack claim cites a reputable reference, not overstated
- [ ] methodology (formula stated; "computed" provenance; real-dist simulation noted) + last-updated
