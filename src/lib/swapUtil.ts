import type { RateMode } from "./types";

export type SwapInit = { from: string; fromNet: string; to: string; toNet: string; mode: RateMode; amount: string };

export const DEFAULT_SWAP: SwapInit = { from: "BTC", fromNet: "btc", to: "XMR", toNet: "xmr", mode: "float", amount: "0.01" };

/** Amount for an <input>: no grouping, precision by magnitude, trailing zeros trimmed. */
export function plain(n: number): string {
  if (!isFinite(n) || n <= 0) return "";
  const d = n >= 1000 ? 2 : n >= 1 ? 6 : 8;
  return n.toFixed(d).replace(/\.?0+$/, "");
}

/** A round-looking amount worth roughly `usdValue`. */
export function nice(usdValue: number, price: number): number {
  const raw = usdValue / price;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  return Math.round(raw / mag) * mag;
}

export const cleanNum = (s: string) => {
  const v = s.replace(",", ".").replace(/[^\d.]/g, "");
  const i = v.indexOf(".");
  return i === -1 ? v : v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, "");
};

/** URL of the exchange-details step for the current swap. */
export function exchangeHref(s: { from: string; to: string; fromNet: string; toNet: string; mode: RateMode; amount: string }) {
  const q = new URLSearchParams({ a: s.amount, m: s.mode, fn: s.fromNet, tn: s.toNet });
  return `/exchange/${s.from}-${s.to}?${q}`;
}

