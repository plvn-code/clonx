import { coin, type Network } from "./coins";
import type { RateMode, Rates } from "./types";

/**
 * clonx fee model.
 * float — 1 % service fee, the rate is taken when the deposit is confirmed, so the payout can drift a little.
 * fixed — 1 % service fee + 0.5 % rate-lock premium; the payout is guaranteed if the exact amount arrives within the lock window.
 */
export const FEE: Record<RateMode, number> = { float: 0.01, fixed: 0.015 };
export const LOCK_PREMIUM = FEE.fixed - FEE.float;
export const LOCK_MINUTES = 15;
export const MIN_SWAP_USD = 20;
export const MAX_SWAP_USD = 150000;

export type Quote = {
  ok: boolean;
  /** Amount sent. */
  amountIn: number;
  /** Amount received. */
  out: number;
  /** 1 `from` = rate `to`, after the service fee. */
  rate: number;
  usd: number;
  serviceUsd: number;
  networkUsd: number;
  minIn: number;
  maxIn: number;
  error?: "same" | "min" | "max";
};

const price = (r: Rates, sym: string) => r.prices[sym] ?? coin(sym).price;

/**
 * Quote a crypto→crypto swap. `side` says which amount the user typed:
 * "send" — `value` is what they send; "get" — `value` is what they want to receive (fixed rate).
 */
export function quote(r: Rates, from: string, to: string, toNet: Network, value: number, side: "send" | "get", mode: RateMode): Quote {
  const pf = price(r, from);
  const pt = price(r, to);
  const fee = FEE[mode];
  const minIn = (MIN_SWAP_USD + toNet.feeUsd) / pf;
  const maxIn = MAX_SWAP_USD / pf;
  const rate = (pf / pt) * (1 - fee);
  const base: Quote = { ok: false, amountIn: 0, out: 0, rate, usd: 0, serviceUsd: 0, networkUsd: toNet.feeUsd, minIn, maxIn };
  if (from === to) return { ...base, error: "same" };
  if (!(value > 0)) return base;

  let amountIn: number;
  let out: number;
  if (side === "send") {
    amountIn = value;
    out = Math.max(0, (amountIn * pf * (1 - fee) - toNet.feeUsd) / pt);
  } else {
    out = value;
    amountIn = (out * pt + toNet.feeUsd) / (pf * (1 - fee));
  }
  const usd = amountIn * pf;
  const q: Quote = { ...base, amountIn, out, usd, serviceUsd: usd * fee };
  if (amountIn < minIn) return { ...q, error: "min" };
  if (amountIn > maxIn) return { ...q, error: "max" };
  return { ...q, ok: true };
}

/** Networks whose deposits need noticeably longer to confirm. */
const SLOW = new Set(["btc", "ltc", "bch", "doge", "zec", "dash", "xmr", "etc", "ada"]);

/** Typical time to finish — driven by how fast the deposit network confirms. */
export function eta(fromNet: Network, toNet: Network): string {
  void toNet;
  return SLOW.has(fromNet.id) ? "5–15 min" : "2–5 min";
}
