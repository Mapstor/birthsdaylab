/**
 * Frozen constants for /birth-statistics. All figures verified at build
 * time by scripts/check-birth-stats.ts against the dossier's derivations
 * (per-day, "one every 8.7 sec", 1%-down 2024→2025, ~16%-below-2007-peak,
 * ≈2.7%-of-world). The build refuses to ship on arithmetic drift even
 * though there's no dataset to parse — protects the dossier→prose chain.
 *
 * US figures: CDC/NCHS (NCHS Data Brief No. 535, July 2025 + Vital
 * Statistics Rapid Release No. 43, April 2026). Public domain.
 * World figures: UN World Population Prospects, 2024 Revision.
 */

export const BIRTH_STATS = {
  generated: "2026-06-15",
  us: {
    final2024: 3_628_934,
    provisional2025: 3_606_400,
    fertilityRate2024: 53.8, // per 1,000 women 15-44
    peakYear: 2007,
    peakBirths: 4_316_233, // exact CDC/NCHS — verified, not "≈"
    pctOfWorld: 0.027, // ≈2.7% (US 3.63M / world ~134M)
    attribution: "U.S. births: CDC/NCHS, National Vital Statistics System.",
    sourceUrl: "https://www.cdc.gov/nchs/products/databriefs/db535.htm",
    licenseUrl: "https://www.cdc.gov/nchs/data_access/restrictions.htm",
    briefs: [
      {
        label:
          "NCHS Data Brief No. 535, July 2025 — Births in the United States, 2024",
        url: "https://www.cdc.gov/nchs/products/databriefs/db535.htm",
      },
      {
        label:
          "Vital Statistics Rapid Release No. 43, April 2026 — Provisional 2025",
        url: "https://www.cdc.gov/nchs/products/vsrr.htm",
      },
    ],
  },
  medical: {
    /** U.S. cesarean delivery rate, final NCHS figures. Values:
     *   - rate2024: 32.4% (NCHS Data Brief 535)
     *   - rate2024LowRisk: 26.6% (low-risk cesarean rate)
     *   - rate2019Trough: 31.7% (the 2019 low after the 2009 peak)
     *   - rate2009Peak: 32.9% — CROSS-PAGE ANCHOR with /day-of-week-born
     *     (the page's "Has the weekend gap widened over time?" section
     *     names the 2009 cesarean peak; this hub must agree exactly.)
     */
    cesarean: {
      rate2024: 32.4,
      rate2024LowRisk: 26.6,
      rate2019Trough: 31.7,
      rate2009Peak: 32.9,
    },
    /** U.S. preterm birth rate (delivery <37 weeks). FULL ARC values,
     *  used to write the precise multi-year characterization rather
     *  than the over-simplified "rose through 2019 then elevated"
     *  framing. */
    preterm: {
      rate2007: 10.44,
      rate2014Trough: 9.57,
      rate2019: 10.23,
      rate2021Peak: 10.49,
      rate2022: 10.38,
      rate2024: 10.41,
    },
    /** U.S. twin birth rate, latest published. EXPLICITLY 2023 — the
     *  CDC's 2024 final didn't refresh the multiples release. The year
     *  string and the rate value are BOTH gated; the prose must label
     *  "2023" within 50 characters of "30.7" or the audit fails. */
    twins: {
      rate2023: 30.7, // per 1,000 births
      year: 2023, // tripwire — must NOT drift to 2024
      changeVs2022Pct: -2,
    },
    /** Age-of-mother arc, 2024 final, three direction descriptors. The
     *  triple is set up as a tuple so the QA "direction lock" can match
     *  the rendered prose's directions exactly. */
    byAge2024: {
      directionUnder35: "decreased",
      direction35to39: "unchanged",
      direction40to44: "rose",
    },
    /** Citation strings — tripwire-locked. Drift fails the gate. */
    citations: {
      dataBrief535: "NCHS Data Brief No. 535",
      nvsr74_1: "NVSR 74-1",
    },
  },
  world: {
    yearLow: 132_000_000,
    yearHigh: 140_000_000,
    perDayLow: 360_000,
    perDayHigh: 385_000,
    perHourApprox: 15_000,
    perMinuteApprox: 250,
    perSecondApprox: 4,
    peakYear: 2012,
    peakBirthsApprox: 146_000_000,
    crudeBirthRate: 16, // per 1,000
    totalFertilityRate: 2.2, // 2.2–2.3 per dossier
    asiaBirthsPct: 0.55,
    africaBirthsPct: 0.31,
    restBirthsPct: 0.14, // Europe + Americas + Oceania combined
    nigerTFR: 6.6, // illustrative high (UN WPP 2024 Revision)
    southKoreaTFR: 0.7, // illustrative low (UN WPP 2024 Revision)
    attribution: "Global births: UN World Population Prospects, 2024 Revision.",
    sourceUrl: "https://population.un.org/wpp/",
    licenseUrl: "https://population.un.org/wpp/terms-of-use",
  },
} as const;

// Derived helpers — single source of truth so prose, SVGs and OG all
// agree. The sanity-gate script verifies each derivation.

const daysIn2024 = 366; // 2024 was a leap year

export function usPerDay(): number {
  return Math.round(BIRTH_STATS.us.final2024 / daysIn2024);
}
export function usPerHour(): number {
  return Math.round(usPerDay() / 24);
}
export function usPerMinute(): number {
  return Math.round((usPerDay() / 24 / 60) * 10) / 10;
}
export function usSecondsPerBirth(): number {
  return Math.round((86_400 / usPerDay()) * 10) / 10;
}
export function usDeclinePct(): number {
  const drop = BIRTH_STATS.us.final2024 - BIRTH_STATS.us.provisional2025;
  return drop / BIRTH_STATS.us.final2024; // ≈ 0.0062
}
export function usBelowPeakPct(): number {
  const drop = BIRTH_STATS.us.peakBirths - BIRTH_STATS.us.final2024;
  return drop / BIRTH_STATS.us.peakBirths; // ≈ 0.159
}
export function worldDayMidpoint(): number {
  return Math.round(
    (BIRTH_STATS.world.perDayLow + BIRTH_STATS.world.perDayHigh) / 2
  );
}
export function worldYearMidpoint(): number {
  return Math.round(
    (BIRTH_STATS.world.yearLow + BIRTH_STATS.world.yearHigh) / 2
  );
}
