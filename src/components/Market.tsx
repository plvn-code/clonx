"use client";
import { COINS } from "@/lib/coins";
import { useRates } from "@/lib/useRates";
import { pct, usd } from "@/lib/format";
import { CoinIcon } from "./Brand";

export function Spark({ data, up }: { data?: number[]; up: boolean }) {
  if (!data || data.length < 2)
    return (
      <svg className="spark" viewBox="0 0 100 30" aria-hidden>
        <path d="M0 15h100" stroke="rgba(255,255,255,.12)" />
      </svg>
    );
  const min = Math.min(...data),
    max = Math.max(...data);
  const k = max - min || 1;
  const pts = data.map(
    (v, i) =>
      `${((i / (data.length - 1)) * 100).toFixed(1)},${(27 - ((v - min) / k) * 24).toFixed(1)}`,
  );
  return (
    <svg
      className={`spark ${up ? "up" : "down"}`}
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      aria-hidden
    >
      <polyline
        points={pts.join(" ")}
        fill="none"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Thin scrolling price ticker under the hero. */
export function Ticker() {
  const r = useRates();
  const row = COINS.slice(0, 16).map((c) => {
    const ch = r.change[c.sym] ?? c.change;
    return (
      <span key={c.sym} className="tick">
        <CoinIcon sym={c.sym} size={16} />
        <b>{c.sym}</b>
        <span>{usd(r.prices[c.sym] ?? c.price)}</span>
        <em className={ch >= 0 ? "up" : "down"}>{pct(ch)}</em>
      </span>
    );
  });
  return (
    <div className="ticker" aria-label="Live prices">
      <div className="ticker-track">
        <div className="ticker-row">{row}</div>
        <div className="ticker-row" aria-hidden>
          {row}
        </div>
      </div>
    </div>
  );
}
