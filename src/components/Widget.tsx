"use client";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { coin, network } from "@/lib/coins";
import { useAge, useRates } from "@/lib/useRates";
import { FEE, LOCK_MINUTES, eta, quote, type Quote } from "@/lib/quote";
import { amt, parseNum, usd } from "@/lib/format";
import { ADDR_HINT, validAddress } from "@/lib/validate";
import { newId, saveOrder } from "@/lib/orders";
import type { RateMode } from "@/lib/types";
import { CoinIcon, Icon } from "./Brand";
import Picker from "./Picker";

export type PairEvent = { from: string; to: string; fromNet?: string; toNet?: string; amount?: number; mode?: RateMode };
export const PAIR_EVENT = "clonx:pair";

/** Amount for an <input>: no grouping, precision by magnitude, trailing zeros trimmed. */
function plain(n: number): string {
  if (!isFinite(n) || n <= 0) return "";
  const d = n >= 1000 ? 2 : n >= 1 ? 6 : 8;
  return n.toFixed(d).replace(/\.?0+$/, "");
}

/** A round-looking amount worth roughly `usdValue`. */
function nice(usdValue: number, price: number): number {
  const raw = usdValue / price;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  return Math.round(raw / mag) * mag;
}

const cleanNum = (s: string) => {
  const v = s.replace(",", ".").replace(/[^\d.]/g, "");
  const i = v.indexOf(".");
  return i === -1 ? v : v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, "");
};

export default function Widget() {
  const rates = useRates();
  const router = useRouter();
  const age = useAge(rates.updated);

  const [from, setFrom] = useState("BTC");
  const [fromNet, setFromNet] = useState("btc");
  const [to, setTo] = useState("XMR");
  const [toNet, setToNet] = useState("xmr");
  const [mode, setMode] = useState<RateMode>("float");
  const [side, setSide] = useState<"send" | "get">("send");
  const [value, setValue] = useState("0.01");
  const [address, setAddress] = useState("");
  const [memo, setMemo] = useState("");
  const [refund, setRefund] = useState("");
  const [showRefund, setShowRefund] = useState(false);
  const [picker, setPicker] = useState<null | "from" | "to">(null);
  const [tried, setTried] = useState(false);
  const [turn, setTurn] = useState(0);
  const [busy, setBusy] = useState(false);

  const fNet = network(from, fromNet);
  const tNet = network(to, toNet);
  const q = quote(rates, from, to, tNet, parseNum(value), side, mode);
  // compare both modes on the same amount sent
  const offers = useMemo(() => {
    const base = side === "send" ? parseNum(value) : q.amountIn;
    return {
      float: quote(rates, from, to, tNet, base, "send", "float"),
      fixed: quote(rates, from, to, tNet, base, "send", "fixed"),
    };
  }, [rates, from, to, tNet, value, side, q.amountIn]);

  const sendStr = side === "send" ? value : plain(q.amountIn);
  const getStr = side === "get" ? value : plain(q.out);

  // prefill from popular pairs / coin table anywhere on the page
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<PairEvent>).detail;
      setFrom(d.from);
      setFromNet(d.fromNet ?? coin(d.from).networks[0].id);
      setTo(d.to);
      setToNet(d.toNet ?? coin(d.to).networks[0].id);
      if (d.mode) setMode(d.mode);
      setSide("send");
      setValue(plain(d.amount ?? nice(300, rates.prices[d.from] ?? coin(d.from).price)));
      setAddress("");
      setMemo("");
      setTried(false);
    };
    window.addEventListener(PAIR_EVENT, on);
    return () => window.removeEventListener(PAIR_EVENT, on);
  }, [rates.prices]);

  const pickMode = useCallback(
    (m: RateMode) => {
      if (m === mode) return;
      // the receive field is editable only on a fixed rate
      if (m === "float" && side === "get") {
        setSide("send");
        setValue(plain(q.amountIn));
      }
      setMode(m);
    },
    [mode, side, q.amountIn],
  );

  const flip = () => {
    setTurn((t) => t + 1);
    setFrom(to);
    setFromNet(toNet);
    setTo(from);
    setToNet(fromNet);
    setSide("send");
    setValue(plain(q.ok || q.out > 0 ? q.out : nice(300, rates.prices[to] ?? coin(to).price)));
    setAddress("");
    setMemo("");
    setRefund("");
  };

  const onPick = (sym: string, net: string) => {
    if (picker === "from") {
      if (sym === to && net === toNet) {
        setTo(from);
        setToNet(fromNet);
      }
      if (sym !== from) {
        setValue(plain(nice(300, rates.prices[sym] ?? coin(sym).price)));
        setSide("send");
      }
      setFrom(sym);
      setFromNet(net);
      setRefund("");
    } else {
      if (sym === from && net === fromNet) {
        setFrom(to);
        setFromNet(toNet);
      }
      setTo(sym);
      setToNet(net);
      setAddress("");
      setMemo("");
    }
    setPicker(null);
  };

  const paste = async (set: (s: string) => void) => {
    try {
      const t = await navigator.clipboard.readText();
      if (t) set(t.trim());
    } catch {
      /* clipboard blocked — user pastes manually */
    }
  };

  const addrOk = validAddress(tNet.addr, address);
  const refundNeeded = mode === "fixed";
  const refundOk = refund ? validAddress(fNet.addr, refund) : !refundNeeded;
  const sameCoin = from === to && fromNet === toNet;
  const canGo = q.ok && addrOk && refundOk && !sameCoin;

  const submit = () => {
    setTried(true);
    if (!canGo || busy) return;
    setBusy(true);
    const id = newId();
    const now = Date.now();
    saveOrder({
      id,
      created: now,
      mode,
      from,
      fromNet,
      to,
      toNet,
      amountIn: q.amountIn,
      amountOut: q.out,
      rate: q.rate,
      address: address.trim(),
      memo: memo.trim() || undefined,
      refund: refund.trim() || undefined,
      expires: mode === "fixed" ? now + LOCK_MINUTES * 60000 : undefined,
    });
    router.push(`/order/${id}`);
  };

  const amountErr =
    q.error === "min" ? (
      <button className="amt-err" onClick={() => { setSide("send"); setValue(plain(q.minIn * 1.001)); }}>
        Minimum {amt(q.minIn)} {from} — tap to set
      </button>
    ) : q.error === "max" ? (
      <button className="amt-err" onClick={() => { setSide("send"); setValue(plain(q.maxIn)); }}>
        Maximum {amt(q.maxIn)} {from} — tap to set
      </button>
    ) : null;

  const refreshIn = Math.max(0, 30 - (age % 30));

  return (
    <div className="swap" id="swap">
      {/* ---- amounts ---- */}
      <div className="swap-amt">
        <div className={`field${q.error === "min" || q.error === "max" ? " bad" : ""}`}>
          <span className="field-label">You send</span>
          <div className="field-row">
            <input
              className="field-num"
              inputMode="decimal"
              autoComplete="off"
              aria-label={`Amount of ${from} to send`}
              placeholder="0"
              value={sendStr}
              onChange={(e) => {
                setSide("send");
                setValue(cleanNum(e.target.value));
              }}
            />
            <button className="coin-btn" onClick={() => setPicker("from")} aria-label={`Change coin to send, now ${from}`}>
              <CoinIcon sym={from} size={30} />
              <span className="coin-btn-txt">
                <b>{from}</b>
                {coin(from).networks.length > 1 && <small>{fNet.tag}</small>}
              </span>
              <Icon name="chev" size={16} />
            </button>
          </div>
          <div className="field-sub">{amountErr ?? <span>≈ {usd(q.usd || parseNum(sendStr) * (rates.prices[from] ?? 0))}</span>}</div>
        </div>

        <div className="mid-pill">
          <button className="mid-btn" onClick={flip} aria-label="Swap direction" title="Swap direction" style={{ ["--turn" as string]: `${turn * 180}deg` }}>
            <Icon name="swap" size={17} />
          </button>
          <span className="mid-sep" />
          <button
            className={`mid-btn${mode === "fixed" ? " on" : ""}`}
            onClick={() => pickMode(mode === "fixed" ? "float" : "fixed")}
            aria-pressed={mode === "fixed"}
            aria-label={mode === "fixed" ? "Fixed rate on — switch to floating" : "Lock the rate (fixed)"}
            title={mode === "fixed" ? "Rate locked (fixed)" : "Lock the rate (fixed)"}
          >
            <Icon name={mode === "fixed" ? "lock" : "unlock"} size={16} />
          </button>
        </div>

        <div className={`field get${mode === "fixed" ? " fixed" : ""}`}>
          <span className="field-label">
            You get
            <em className={`mode-tag ${mode}`}>{mode === "fixed" ? "fixed" : "≈ floating"}</em>
          </span>
          <div className="field-row">
            <input
              className="field-num"
              inputMode="decimal"
              autoComplete="off"
              aria-label={`Amount of ${to} to receive`}
              placeholder="0"
              value={getStr}
              readOnly={mode === "float"}
              onFocus={(e) => mode === "float" && e.currentTarget.blur()}
              onChange={(e) => {
                setSide("get");
                setValue(cleanNum(e.target.value));
              }}
            />
            <button className="coin-btn" onClick={() => setPicker("to")} aria-label={`Change coin to receive, now ${to}`}>
              <CoinIcon sym={to} size={30} />
              <span className="coin-btn-txt">
                <b>{to}</b>
                {coin(to).networks.length > 1 && <small>{tNet.tag}</small>}
              </span>
              <Icon name="chev" size={16} />
            </button>
          </div>
          <div className="field-sub">
            <span>{mode === "float" ? "Final amount follows the market" : "Type the exact amount you want"}</span>
          </div>
          <span key={getStr} className="field-flash" aria-hidden />
        </div>
      </div>

      {/* ---- offers: fixed vs float ---- */}
      <div className="swap-off">
        <div className="off-head">
          <span>Choose your rate</span>
          <span className="off-refresh" title="Live rates refresh every 30 s">
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden>
              <circle cx="10" cy="10" r="8" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
              <circle key={rates.updated} className="ring" cx="10" cy="10" r="8" fill="none" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {rates.live ? <>Live · {refreshIn}s</> : "Snapshot rates"}
          </span>
        </div>
        <Offer m="float" q={offers.float} cur={mode} onPick={pickMode} from={from} to={to} eta={eta(fNet, tNet)} />
        <Offer m="fixed" q={offers.fixed} cur={mode} onPick={pickMode} from={from} to={to} eta={eta(fNet, tNet)} />
      </div>

      {/* ---- recipient + go ---- */}
      <div className="swap-det">
        <AddrField
          label={`Your ${to} address`}
          tag={coin(to).networks.length > 1 ? tNet.name : undefined}
          hint={ADDR_HINT[tNet.addr]}
          value={address}
          onChange={setAddress}
          onPaste={() => paste(setAddress)}
          ok={addrOk}
          showErr={tried || address.length > 8}
          err={address ? `This doesn't look like a ${tNet.name} address` : "Paste the address where you want to receive"}
        />
        {tNet.memo && (
          <label className="addr small">
            <span className="addr-label">
              {tNet.memo} <i>optional — required by most exchange wallets</i>
            </span>
            <span className="addr-box">
              <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder={tNet.memo} autoComplete="off" spellCheck={false} />
            </span>
          </label>
        )}
        {refundNeeded || showRefund ? (
          <AddrField
            label={`Refund ${from} address`}
            tag={refundNeeded ? "required for fixed rate" : "optional"}
            hint={ADDR_HINT[fNet.addr]}
            value={refund}
            onChange={setRefund}
            onPaste={() => paste(setRefund)}
            ok={!!refund && validAddress(fNet.addr, refund)}
            showErr={(tried && refundNeeded) || refund.length > 8}
            err={refund ? `This doesn't look like a ${fNet.name} address` : "If the fixed rate can't be honoured, we send your coins back here"}
          />
        ) : (
          <button className="add-refund" onClick={() => setShowRefund(true)}>
            <Icon name="plus" size={14} /> Add refund address
          </button>
        )}

        <button className={`cta${canGo ? "" : " dim"}`} onClick={submit} disabled={busy}>
          <span>{busy ? "Creating order…" : "Exchange now"}</span>
          <Icon name="arrow" />
        </button>
        {tried && !canGo && (
          <p className="cta-err" role="alert">
            {sameCoin ? "Pick two different coins." : !q.ok ? (q.error ? "Check the amount." : "Enter an amount.") : !addrOk ? "Add a valid receiving address." : "Add a valid refund address."}
          </p>
        )}
        <ul className="trust">
          <li><Icon name="eye-off" size={14} /> No KYC</li>
          <li><Icon name="ghost" size={14} /> No account</li>
          <li><Icon name="shield" size={14} /> No logs</li>
        </ul>
      </div>

      {picker && (
        <Picker
          title={picker === "from" ? "You send" : "You get"}
          sym={picker === "from" ? from : to}
          net={picker === "from" ? fromNet : toNet}
          onPick={onPick}
          onClose={() => setPicker(null)}
        />
      )}
    </div>
  );
}

function Offer({ m, q, cur, onPick, from, to, eta }: { m: RateMode; q: Quote; cur: RateMode; onPick: (m: RateMode) => void; from: string; to: string; eta: string }) {
  const on = m === cur;
  const fixed = m === "fixed";
  return (
    <button className={`offer ${m}${on ? " on" : ""}`} onClick={() => onPick(m)} aria-pressed={on}>
      <span className="offer-top">
        <span className="offer-name">
          <Icon name={fixed ? "lock" : "refresh"} size={15} />
          {fixed ? "Fixed rate" : "Floating rate"}
        </span>
        <span className={`offer-badge ${m}`}>{fixed ? "Guaranteed" : "Best rate"}</span>
      </span>
      <span className="offer-out">
        <b>
          {fixed ? "" : "≈ "}
          {q.out > 0 ? amt(q.out) : "—"}
        </b>{" "}
        {to}
      </span>
      <span className="offer-det">
        <span>
          <i>Rate</i>
          1 {from} {fixed ? "=" : "≈"} {amt(q.rate)} {to}
        </span>
        <span>
          <i>Service fee</i>
          {(FEE[m] * 100).toFixed(1).replace(".0", "")}%{q.serviceUsd > 0 && <> · {usd(q.serviceUsd)}</>}
        </span>
        <span>
          <i>Network fee</i>
          {usd(q.networkUsd)}
        </span>
        <span>
          <i>{fixed ? "Rate lock" : "Time"}</i>
          {fixed ? `${LOCK_MINUTES} min` : eta}
        </span>
      </span>
      <span className="offer-mini">
        {(FEE[m] * 100).toFixed(1).replace(".0", "")}% fee · {fixed ? `locked ${LOCK_MINUTES} min` : "lowest cost"}
      </span>
      <span className="offer-note">{fixed ? "Exact payout, no slippage. Costs 0.5% more." : "Cheapest. Rate set when your deposit lands."}</span>
      <span className="offer-fee" aria-hidden>
        {(FEE[m] * 100).toFixed(1).replace(".0", "")}%
      </span>
    </button>
  );
}

function AddrField(p: { label: string; tag?: string; hint: string; value: string; onChange: (s: string) => void; onPaste: () => void; ok: boolean; showErr: boolean; err: string }) {
  const id = useId();
  const state = p.ok ? " ok" : p.showErr ? " bad" : "";
  return (
    <div className={`addr${state}`}>
      <label className="addr-label" htmlFor={id}>
        {p.label} {p.tag && <i>{p.tag}</i>}
      </label>
      <span className="addr-box">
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
        {p.ok ? (
          <span className="addr-ok" aria-label="Valid address">
            <Icon name="check" size={16} />
          </span>
        ) : (
          <button type="button" className="addr-paste" onClick={p.onPaste}>
            <Icon name="paste" size={15} /> Paste
          </button>
        )}
      </span>
      {!p.ok && p.showErr && <span className="addr-err">{p.err}</span>}
    </div>
  );
}
