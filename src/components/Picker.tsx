"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { COINS, coin, type Coin, type Network } from "@/lib/coins";
import { useRates } from "@/lib/useRates";
import { usd } from "@/lib/format";
import { eta } from "@/lib/quote";
import { CoinIcon, Icon } from "./Brand";

type Props = {
  title: string;
  sym: string;
  net: string;
  /** Coin picked on the other side — picking it here swaps the two. */
  other?: { sym: string; net: string; label: string };
  onPick: (sym: string, net: string) => void;
  onClose: () => void;
};

type Row = { c: Coin; nets: Network[]; byNet: boolean };

/**
 * Coin + network picker. Rendered in a portal on <body> so nothing on the page can cover it.
 * Centered dialog on desktop, full-height bottom sheet on phones.
 */
export default function Picker({ title, sym, net, other, onPick, onClose }: Props) {
  const rates = useRates();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(coin(sym).networks.length > 1 ? sym : null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  // parents re-render every second (rate timer) — keep the latest onClose without re-running the mount effect
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // once, on open: focus search (desktop), lock page scroll, show the current coin
  useEffect(() => {
    if (matchMedia("(pointer: fine)").matches) input.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(".pk-item.cur")?.scrollIntoView({ block: "center" }));
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, []);

  const rows: Row[] = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return COINS.map((c) => ({ c, nets: c.networks, byNet: false }));
    const out: Row[] = [];
    for (const c of COINS) {
      const coinHit = c.sym.toLowerCase().includes(s) || c.name.toLowerCase().includes(s);
      const netHits = c.networks.filter((n) => n.tag.toLowerCase().includes(s) || n.name.toLowerCase().includes(s));
      if (coinHit) out.push({ c, nets: c.networks, byNet: false });
      else if (netHits.length) out.push({ c, nets: netHits, byNet: true });
    }
    // exact ticker first
    return out.sort((a, b) => Number(b.c.sym.toLowerCase() === s) - Number(a.c.sym.toLowerCase() === s));
  }, [q]);

  // a search by network name shows those networks right away
  const isOpen = (r: Row) => r.c.networks.length > 1 && (open === r.c.sym || r.byNet || (rows.length === 1 && q.trim() !== ""));

  const choose = (c: Coin) => {
    if (c.networks.length === 1) return onPick(c.sym, c.networks[0].id);
    const next = open === c.sym ? null : c.sym;
    setOpen(next);
    if (next) requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(`[data-sym="${c.sym}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };

  const fromChip = (s: string) => {
    setQ("");
    const c = coin(s);
    if (c.networks.length === 1) return onPick(s, c.networks[0].id);
    setOpen(s);
    requestAnimationFrame(() => list.current?.querySelector<HTMLElement>(`[data-sym="${s}"]`)?.scrollIntoView({ block: "start", behavior: "smooth" }));
  };

  // Enter picks the first result (or its only matching network)
  const onSearchKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || !rows.length) return;
    e.preventDefault();
    const r = rows[0];
    if (r.nets.length === 1) onPick(r.c.sym, r.nets[0].id);
    else choose(r.c);
  };

  const ui = (
    <div className="sheet-wrap" onClick={() => closeRef.current()} role="presentation">
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-grip" aria-hidden />
        <div className="sheet-head">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={() => closeRef.current()} aria-label="Close">
            <Icon name="close" />
          </button>
        </div>
        <label className="sheet-search">
          <Icon name="search" />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onSearchKey}
            placeholder="Search coin or network (e.g. USDT, TRC20)"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          {q && (
            <button className="icon-btn sm" onClick={() => setQ("")} aria-label="Clear search">
              <Icon name="close" size={14} />
            </button>
          )}
        </label>
        {!q && (
          <div className="sheet-pop" role="toolbar" aria-label="Popular coins">
            {COINS.filter((c) => c.popular).map((c) => (
              <button key={c.sym} className={`chip${c.sym === sym ? " on" : ""}`} onClick={() => fromChip(c.sym)}>
                <CoinIcon sym={c.sym} size={20} />
                {c.sym}
              </button>
            ))}
          </div>
        )}
        <div className="sheet-cols" aria-hidden>
          <span>{q ? `${rows.length} result${rows.length === 1 ? "" : "s"}` : "All coins"}</span>
          <span>Price</span>
        </div>
        <ul className="sheet-list" ref={list}>
          {rows.map((r) => {
            const { c } = r;
            const multi = c.networks.length > 1;
            const expanded = isOpen(r);
            const cur = c.sym === sym;
            const isOther = other && c.sym === other.sym && (!multi || c.networks.length === 1);
            return (
              <li key={c.sym} data-sym={c.sym} className={`pk-item${cur ? " cur" : ""}${expanded ? " exp" : ""}`}>
                <button className="row" onClick={() => choose(c)} aria-expanded={multi ? expanded : undefined}>
                  <CoinIcon sym={c.sym} size={36} />
                  <span className="row-name">
                    <b>
                      {c.sym}
                      {c.privacy && <em className="tag-priv">private</em>}
                      {isOther && <em className="tag-other">{other!.label}</em>}
                    </b>
                    <small>{c.name}</small>
                  </span>
                  <span className="row-meta">
                    <span>{usd(rates.prices[c.sym] ?? c.price)}</span>
                    <small>{multi ? `${c.networks.length} networks` : c.networks[0].name}</small>
                  </span>
                  <span className="row-end" aria-hidden>
                    {multi ? <Icon name="chev" size={18} /> : cur ? <Icon name="check" size={18} /> : null}
                  </span>
                </button>
                {expanded && (
                  <div className="row-nets" role="group" aria-label={`${c.sym} networks`}>
                    <span className="row-nets-h">Choose network</span>
                    <div className="row-nets-grid">
                      {r.nets.map((n) => {
                        const on = cur && n.id === net;
                        const taken = other && other.sym === c.sym && other.net === n.id;
                        return (
                          <button key={n.id} className={`net-chip${on ? " on" : ""}`} onClick={() => onPick(c.sym, n.id)} aria-pressed={on}>
                            <span className="net-top">
                              <b>{n.tag}</b>
                              {on && <Icon name="check" size={15} />}
                              {taken && !on && <em className="tag-other">{other!.label}</em>}
                            </span>
                            <small className="net-name">{n.name}</small>
                            <small className="net-meta">
                              {eta(n, n)} · fee {usd(n.feeUsd)}
                            </small>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
          {rows.length === 0 && (
            <li className="sheet-empty">
              Nothing found for “{q}”.
              <button className="add-link" onClick={() => setQ("")}>
                Show all coins
              </button>
            </li>
          )}
        </ul>
      </div>
    </div>
  );

  return createPortal(ui, document.body);
}
