import "server-only";
import { COINS } from "./coins";
import type { Rates } from "./types";

const API = "https://api.coingecko.com/api/v3";

type Market = { id: string; current_price: number | null; price_change_percentage_24h: number | null; sparkline_in_7d?: { price: number[] } };

/** Downsample a 7-day hourly series to ~36 points for a light sparkline. */
function thin(series: number[], n = 36): number[] {
  if (series.length <= n) return series;
  const step = (series.length - 1) / (n - 1);
  return Array.from({ length: n }, (_, i) => series[Math.round(i * step)]);
}

export function fallbackRates(): Rates {
  return {
    live: false,
    updated: Date.parse("2026-12-27T02:00:00Z"),
    prices: Object.fromEntries(COINS.map((c) => [c.sym, c.price])),
    change: Object.fromEntries(COINS.map((c) => [c.sym, c.change])),
    spark: {},
  };
}

/** Live prices from CoinGecko, cached for a minute; falls back to the bundled snapshot. */
export async function getRates(): Promise<Rates> {
  const base = fallbackRates();
  try {
    const ids = COINS.map((c) => c.cg).join(",");
    const res = await fetch(`${API}/coins/markets?vs_currency=usd&ids=${ids}&per_page=100&sparkline=true&price_change_percentage=24h`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(6000),
      headers: { accept: "application/json" },
    });
    if (!res.ok) return base;
    const markets = (await res.json()) as Market[];
    const byId = new Map(markets.map((m) => [m.id, m]));
    for (const c of COINS) {
      const m = byId.get(c.cg);
      if (!m || !m.current_price) continue;
      base.prices[c.sym] = m.current_price;
      base.change[c.sym] = m.price_change_percentage_24h ?? 0;
      if (m.sparkline_in_7d?.price?.length) base.spark[c.sym] = thin(m.sparkline_in_7d.price);
    }
    base.live = true;
    base.updated = Date.now();
    return base;
  } catch {
    return base;
  }
}
