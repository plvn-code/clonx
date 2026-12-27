"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { COINS, coin } from "@/lib/coins";
import { useRates } from "@/lib/useRates";
import { usd } from "@/lib/format";
import { CoinIcon, Icon } from "./Brand";

type Props = {
  title: string;
  sym: string;
  net: string;
  onPick: (sym: string, net: string) => void;
  onClose: () => void;
};

/** Coin + network sheet. Bottom sheet on phones, centered dialog on desktop. */
export default function Picker({ title, sym, net, onPick, onClose }: Props) {
  const rates = useRates();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(coin(sym).networks.length > 1 ? sym : null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // don't pop the keyboard over the list on touch screens
    if (matchMedia("(pointer: fine)").matches) input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return COINS;
    return COINS.filter(
      (c) => c.sym.toLowerCase().includes(s) || c.name.toLowerCase().includes(s) || c.networks.some((n) => n.tag.toLowerCase().includes(s) || n.name.toLowerCase().includes(s)),
    );
  }, [q]);

  const choose = (s: string) => {
    const c = coin(s);
    if (c.networks.length === 1) return onPick(s, c.networks[0].id);
    setOpen(open === s ? null : s);
  };

  return (
    <div className="sheet-wrap" onClick={onClose} role="presentation">
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" aria-hidden />
        <div className="sheet-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" />
          </button>
        </div>
        <label className="sheet-search">
          <Icon name="search" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search coin or network" autoComplete="off" spellCheck={false} />
          {q && (
            <button className="icon-btn sm" onClick={() => setQ("")} aria-label="Clear">
              <Icon name="close" size={14} />
            </button>
          )}
        </label>
        {!q && (
          <div className="sheet-pop">
            {COINS.filter((c) => c.popular).map((c) => (
              <button key={c.sym} className={`chip${c.sym === sym ? " on" : ""}`} onClick={() => choose(c.sym)}>
                <CoinIcon sym={c.sym} size={18} />
                {c.sym}
              </button>
            ))}
          </div>
        )}
        <ul className="sheet-list">
          {list.map((c) => {
            const expanded = open === c.sym;
            return (
              <li key={c.sym} className={`${c.sym === sym ? "cur" : ""}${expanded ? " exp" : ""}`}>
                <button className="row" onClick={() => choose(c.sym)} aria-expanded={c.networks.length > 1 ? expanded : undefined}>
                  <CoinIcon sym={c.sym} size={32} />
                  <span className="row-name">
                    <b>
                      {c.sym}
                      {c.privacy && <em className="tag-priv">private</em>}
                    </b>
                    <small>{c.name}</small>
                  </span>
                  <span className="row-meta">
                    <span>{usd(rates.prices[c.sym] ?? c.price)}</span>
                    <small>{c.networks.length > 1 ? `${c.networks.length} networks` : c.networks[0].tag}</small>
                  </span>
                  {c.networks.length > 1 && (
                    <span className="row-chev">
                      <Icon name="chev" size={16} />
                    </span>
                  )}
                </button>
                {expanded && (
                  <div className="row-nets">
                    {c.networks.map((n) => (
                      <button key={n.id} className={`net-chip${c.sym === sym && n.id === net ? " on" : ""}`} onClick={() => onPick(c.sym, n.id)}>
                        <b>{n.tag}</b>
                        <small>{n.name}</small>
                      </button>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
          {list.length === 0 && <li className="sheet-empty">Nothing found for “{q}”</li>}
        </ul>
      </div>
    </div>
  );
}
