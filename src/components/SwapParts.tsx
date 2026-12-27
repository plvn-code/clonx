"use client";
import { useId, useState } from "react";
import { coin } from "@/lib/coins";
import { LOCK_MINUTES } from "@/lib/quote";
import type { RateMode } from "@/lib/types";
import type { Swap } from "@/lib/useSwap";
import { CoinIcon, Icon } from "./Brand";
import Picker from "./Picker";

/** One amount line: label + number on the left, coin selector on the right. */
export function AmountRow({ label, value, onChange, readOnly, approx, sym, net, onCoin, bad }: {
  label: string;
  value: string;
  onChange: (s: string) => void;
  readOnly?: boolean;
  approx?: boolean;
  sym: string;
  net: string;
  onCoin: () => void;
  bad?: boolean;
}) {
  const id = useId();
  return (
    <div className={`amt${bad ? " bad" : ""}${readOnly ? " ro" : ""}`}>
      <label className="amt-in" htmlFor={id}>
        <span className="amt-label">{label}</span>
        <span className="amt-num">
          {approx && value && <i>~</i>}
          <input
            id={id}
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={value}
            readOnly={readOnly}
            tabIndex={readOnly ? -1 : 0}
            onChange={(e) => onChange(e.target.value)}
          />
        </span>
      </label>
      <button type="button" className="amt-coin" onClick={onCoin} aria-label={`${label}: ${sym}, change coin`}>
        <CoinIcon sym={sym} size={28} />
        <span className="amt-coin-txt">
          <b>{sym}</b>
          <small>{net}</small>
        </span>
        <Icon name="chev" size={16} />
      </button>
    </div>
  );
}

/** Fixed / Float segmented switch. */
export function ModeToggle({ mode, onChange, info }: { mode: RateMode; onChange: (m: RateMode) => void; info?: boolean }) {
  const [tip, setTip] = useState(false);
  return (
    <div className="mode">
      <div className="mode-seg" role="radiogroup" aria-label="Rate type">
        <button type="button" role="radio" aria-checked={mode === "fixed"} className={mode === "fixed" ? "on" : ""} onClick={() => onChange("fixed")}>
          <Icon name="lock" size={15} /> Fixed
        </button>
        <button type="button" role="radio" aria-checked={mode === "float"} className={mode === "float" ? "on" : ""} onClick={() => onChange("float")}>
          <Icon name="unlock" size={15} /> Float
        </button>
      </div>
      {info && (
        <span className="mode-info">
          <button type="button" className="mode-i" aria-label="What is fixed and float?" aria-expanded={tip} onClick={() => setTip((t) => !t)} onBlur={() => setTip(false)}>
            <Icon name="info" size={17} />
          </button>
          {tip && (
            <span className="mode-tip" role="tooltip">
              <b>Float</b> — best rate; it is set when your deposit confirms, so the payout can move a little.
              <br />
              <b>Fixed</b> — exact payout, locked for {LOCK_MINUTES} min. Send the exact amount.
            </span>
          )}
        </span>
      )}
    </div>
  );
}

export function FlipBtn({ swap }: { swap: Swap }) {
  return (
    <button type="button" className="flip" onClick={swap.flip} aria-label="Swap direction" style={{ ["--turn" as string]: `${swap.turn * 180}deg` }}>
      <Icon name="swap" size={18} />
    </button>
  );
}

/** Coin picker bound to a swap. */
export function SwapPicker({ swap, which, onClose }: { swap: Swap; which: "from" | "to"; onClose: () => void }) {
  return (
    <Picker
      title={which === "from" ? "You send" : "You get"}
      sym={which === "from" ? swap.from : swap.to}
      net={which === "from" ? swap.fromNet : swap.toNet}
      other={which === "from" ? { sym: swap.to, net: swap.toNet, label: "You get" } : { sym: swap.from, net: swap.fromNet, label: "You send" }}
      onPick={(s, n) => {
        swap.pick(which, s, n);
        onClose();
      }}
      onClose={onClose}
    />
  );
}

export const netTag = (sym: string, tag: string) => (coin(sym).networks.length > 1 ? tag : coin(sym).name);

export function AddrField(p: { label: string; tag?: string; hint: string; value: string; onChange: (s: string) => void; ok: boolean; showErr: boolean; err: string }) {
  const id = useId();
  const state = p.ok ? " ok" : p.showErr ? " bad" : "";
  const paste = async () => {
    try {
      const t = await navigator.clipboard.readText();
      if (t) p.onChange(t.trim());
    } catch {
      /* clipboard blocked — user pastes manually */
    }
  };
  return (
    <div className={`addr${state}`}>
      <span className="addr-box">
        <label className="addr-in" htmlFor={id}>
          <span className="amt-label">
            {p.label} {p.tag && <i>{p.tag}</i>}
          </span>
          <input
            id={id}
            value={p.value}
            onChange={(e) => p.onChange(e.target.value.trim())}
            placeholder={p.hint}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
        </label>
        {p.ok ? (
          <span className="addr-ok" aria-label="Valid address">
            <Icon name="check" size={17} />
          </span>
        ) : (
          <button type="button" className="addr-paste" onClick={paste}>
            <Icon name="paste" size={15} /> Paste
          </button>
        )}
      </span>
      {!p.ok && p.showErr && <span className="addr-err">{p.err}</span>}
    </div>
  );
}
