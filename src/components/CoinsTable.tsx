"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { COINS } from "@/lib/coins";
import { useRates } from "@/lib/useRates";
import { pct, usd } from "@/lib/format";
import { exchangeHref } from "@/lib/useSwap";
import { CoinIcon, Icon } from "./Brand";
import { Spark } from "./Market";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "popular", label: "Popular" },
  { id: "privacy", label: "Privacy" },
  { id: "stable", label: "Stablecoins" },
  { id: "multi", label: "Multi-network" },
] as const;

export default function CoinsTable() {
  const r = useRates();
  const [q, setQ] = useState("");
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return COINS.filter((c) => {
      if (f === "popular" && !c.popular) return false;
      if (f === "privacy" && !c.privacy) return false;
      if (f === "stable" && !c.stable) return false;
      if (f === "multi" && c.networks.length < 2) return false;
      return !s || c.sym.toLowerCase().includes(s) || c.name.toLowerCase().includes(s) || c.networks.some((n) => n.tag.toLowerCase().includes(s));
    });
  }, [q, f]);

  return (
    <>
      <div className="ct-bar">
        <label className="ct-search">
          <Icon name="search" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search coin or network" autoComplete="off" spellCheck={false} aria-label="Search coins" />
        </label>
        <div className="ct-filters" role="tablist">
          {FILTERS.map((x) => (
            <button key={x.id} role="tab" aria-selected={f === x.id} className={`chip${f === x.id ? " on" : ""}`} onClick={() => setF(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <div className="ct" role="table" aria-label="Supported coins">
        <div className="ct-row ct-h" role="row">
          <span role="columnheader">Coin</span>
          <span role="columnheader">Price</span>
          <span role="columnheader">24h</span>
          <span role="columnheader" className="ct-spark-h">7 days</span>
          <span role="columnheader" className="ct-nets-h">Networks</span>
          <span role="columnheader" />
        </div>
        {list.map((c) => {
          const ch = r.change[c.sym] ?? c.change;
          const from = c.sym === "USDT" ? "BTC" : "USDT";
          const fromNet = from === "USDT" ? "trc20" : "btc";
          return (
            <div key={c.sym} className="ct-row" role="row">
              <span className="ct-coin" role="cell">
                <CoinIcon sym={c.sym} size={32} />
                <span>
                  <b>
                    {c.sym} {c.privacy && <em className="tag-priv">private</em>}
                  </b>
                  <small>{c.name}</small>
                </span>
              </span>
              <span role="cell" className="ct-price">{usd(r.prices[c.sym] ?? c.price)}</span>
              <span role="cell" className={`ct-ch ${ch >= 0 ? "up" : "down"}`}>{pct(ch)}</span>
              <span role="cell" className="ct-spark"><Spark data={r.spark[c.sym]} up={ch >= 0} /></span>
              <span role="cell" className="ct-nets">
                {c.networks.slice(0, 4).map((n) => <em key={n.id}>{n.tag}</em>)}
                {c.networks.length > 4 && <em>+{c.networks.length - 4}</em>}
              </span>
              <span role="cell" className="ct-go">
                <Link href={exchangeHref({ from, to: c.sym, fromNet, toNet: c.networks[0].id, mode: "float", amount: "" })} className="btn-ghost sm">
                  Swap
                </Link>
              </span>
            </div>
          );
        })}
        {list.length === 0 && <p className="ct-empty">Nothing found{q && ` for “${q}”`}.</p>}
      </div>
    </>
  );
}
