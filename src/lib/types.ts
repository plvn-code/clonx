export type RateMode = "float" | "fixed";

export type Rates = {
  live: boolean;
  updated: number;
  prices: Record<string, number>;
  change: Record<string, number>;
  spark: Record<string, number[]>;
};
