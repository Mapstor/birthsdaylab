import intl from "@/data/tfr-international-unwpp2024.json";

/**
 * UN-DIRECT international TFR fact set for /birth-rate-trends §6.
 *
 * Provenance: every value here traces to a UN World Population Prospects
 * 2024 Revision statement. World Bank values differ from UN WPP values
 * and are NOT mixed in. Per-country precision is given ONLY for the
 * United States (which UN states directly); other countries appear in
 * their UN-named cluster sets without falsely-precise individual values.
 *
 * The two cluster sets are UN-NAMED illustrative groupings, NOT
 * threshold-defined sets — UN does not claim "ultra-low = every country
 * below 1.4." Page prose matches: "UN names X among the ultra-low," not
 * "countries below 1.4 include X."
 */
export type TfrInternational = {
  source: {
    name: string;
    shortName: string;
    publishedYear: number;
    estimateYear: number;
    citation: string;
  };
  note: string;
  global: { tfr2024: number; tfr1990: number };
  belowReplacement: {
    count: number;
    totalCountries: number;
    sharePct: number;
  };
  usTfr2024: number;
  thresholds: { replacement: number; ultraLow: number; subOne: number };
  namedClusters: {
    subOneClub: string[];
    ultraLowCluster: string[];
  };
  highFertility: {
    region: string;
    namedCountries: string[];
    approxTfr: number;
  };
  populations2024: {
    global: number;
    india: number;
    china: number;
  };
};

export const INTL: TfrInternational = intl as TfrInternational;
