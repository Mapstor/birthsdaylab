import stability from "@/data/day-of-week-stability.json";

export type DowStabilityYear = {
  year: number;
  weekdayAvgPerDay: number;
  weekendAvgPerDay: number;
  gapPct: number;
};

export type DowStabilityStats = {
  n: number;
  meanPct: number;
  stdevPct: number;
  minPct: number;
  maxPct: number;
  minYear: number;
  maxYear: number;
  early7MeanPct: number;
  late7MeanPct: number;
  earlyLateDeltaPp: number;
  linearSlopePpPerYear: number;
  linearInterceptPct: number;
  rSquared: number;
};

export type DowStabilityData = {
  source: string;
  generated: string;
  yearly: DowStabilityYear[];
  stats: DowStabilityStats;
};

export const DOW_STABILITY: DowStabilityData = stability as DowStabilityData;
