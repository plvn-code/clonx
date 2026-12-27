"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { coin } from "@/lib/coins";
import { FEE, LOCK_MINUTES, eta } from "@/lib/quote";
import { amt, usd } from "@/lib/format";
import { ADDR_HINT, validAddress } from "@/lib/validate";
import { newId, saveOrder } from "@/lib/orders";
import { exchangeHref, nice, useSwap, type SwapInit } from "@/lib/useSwap";
import type { RateMode } from "@/lib/types";
import { CoinIcon, Icon } from "@/components/Brand";
import { AddrField, AmountRow, FlipBtn, ModeToggle, SwapPicker, netTag } from "@/components/SwapParts";

const pctStr = (m: RateMode) => (FEE[m] * 100).toFixed(1).replace(".0", "") + "%";

export default function ExchangeDetails({ init }: { init: SwapInit }) {
  const s = useSwap(init);
  const router = useRouter();
  const { q, fNet, tNet } = s;
  const [picker, setPicker] = useState<null | "from" | "to">(null);
  const [address, setAddress] = useState("");
  const [memo, setMemo] = useState("");
  const [refund, setRefund] = useState("");
  const [showRefund, setShowRefund] = useState(false);
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);

  // empty amount from a bare /exchange/A-B link → a sensible default
  useEffect(() => {
    if (!init.amount) s.setSendAmount(nice(300, s.price(init.from)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep the URL in sync so the page can be shared / reloaded
  useEffect(() => {
    const t = setTimeout(() => {
      router.replace(exchangeHref({ from: s.from, to: s.to, fromNet: s.fromNet, toNet: s.toNet, mode: s.mode, amount: s.sendStr }), { scroll: false });
    }, 500);
    return () => clearTimeout(t);
  }, [s.from, s.to, s.fromNet, s.toNet, s.mode, s.sendStr, router]);

  // a new destination coin needs a new address
  useEffect(() => {
    setAddress("");
    setMemo("");
  }, [s.to, s.toNet]);
  useEffect(() => setRefund(""), [s.from, s.fromNet]);

  const addrOk = validAddress(tNet.addr, address);
  const refundNeeded = s.mode === "fixed";
  const refundOk = refund ? validAddress(fNet.addr, refund) : !refundNeeded;
  const canGo = q.ok && addrOk && refundOk && agree;
  const rangeBad = q.error === "min" || q.error === "max";
  const pt = s.price(s.to);

  const submit = () => {
    setTried(true);
    if (!canGo || busy) return;
    setBusy(true);
    const id = newId();
    const now = Date.now();
    saveOrder({
      id,
      created: now,
      mode: s.mode,
      from: s.from,
      fromNet: s.fromNet,
      to: s.to,
      toNet: s.toNet,
      amountIn: q.amountIn,
      amountOut: q.out,
      rate: q.rate,
      address: address.trim(),
      memo: memo.trim() || undefined,
      refund: refund.trim() || undefined,
      expires: s.mode === "fixed" ? now + LOCK_MINUTES * 60000 : undefined,
    });
    router.push(`/order/${id}`);
  };

  const problem = q.error === "same" ? "Pick two different coins." : !q.ok ? (rangeBad ? `Amount must be between ${amt(q.minIn)} and ${amt(q.maxIn)} ${s.from}.` : "Enter an amount.") : !addrOk ? "Add a valid recipient address." : !refundOk ? "Add a valid refund address." : !agree ? "Please accept the terms." : "";

  return (
    <div className="xd">
      <div className="xcard xd-card">
        <div className="xcard-head">
          <h2>
            <span className="step-badge">1/3</span> Exchange details
          </h2>
        </div>

        <AmountRow label="You send" value={s.sendStr} onChange={s.typeSend} sym={s.from} net={netTag(s.from, fNet.tag)} onCoin={() => setPicker("from")} bad={rangeBad} />
        {rangeBad && (
          <button type="button" className="range bad solo" onClick={() => s.setSendAmount(q.error === "min" ? q.minIn * 1.001 : q.maxIn)}>
            {q.error === "min" ? `Minimum ${amt(q.minIn)} ${s.from}` : `Maximum ${amt(q.maxIn)} ${s.from}`} — tap to set
          </button>
        )}

        <div className="xd-mode">
          <ModeToggle mode={s.mode} onChange={s.setMode} info />
          <FlipBtn swap={s} />
        </div>

        <AmountRow
          label={s.mode === "fixed" ? "You get · exact" : "You get"}
          value={s.getStr}
          onChange={s.typeGet}
          readOnly={s.mode === "float"}
          approx={s.mode === "float"}
          sym={s.to}
          net={netTag(s.to, tNet.tag)}
          onCoin={() => setPicker("to")}
        />

        <AddrField
          label={`Recipient ${s.to} address`}
          tag={coin(s.to).networks.length > 1 ? tNet.name : undefined}
          hint={ADDR_HINT[tNet.addr]}
          value={address}
          onChange={setAddress}
          ok={addrOk}
          showErr={tried || address.length > 8}
          err={address ? `This doesn't look like a ${tNet.name} address` : "Paste the address where you want to receive"}
        />

        {tNet.memo && (
          <label className="addr">
            <span className="addr-box">
              <span className="addr-in">
                <span className="amt-label">
                  {tNet.memo} <i>optional · needed by most exchange wallets</i>
                </span>
                <input value={memo} onChange={(e) => setMemo(e.target.value)} placeholder={tNet.memo} autoComplete="off" spellCheck={false} />
              </span>
            </span>
          </label>
        )}

        {refundNeeded || showRefund ? (
          <AddrField
            label={`Refund ${s.from} address`}
            tag={refundNeeded ? "required for fixed rate" : "optional"}
            hint={ADDR_HINT[fNet.addr]}
            value={refund}
            onChange={setRefund}
            ok={!!refund && validAddress(fNet.addr, refund)}
            showErr={(tried && refundNeeded) || refund.length > 8}
            err={refund ? `This doesn't look like a ${fNet.name} address` : "If the fixed rate can't be honoured, your coins go back here"}
          />
        ) : (
          <button type="button" className="add-link" onClick={() => setShowRefund(true)}>
            <Icon name="plus" size={14} /> Add refund address
          </button>
        )}

        <dl className="fees">
          <div>
            <dt>Exchange fee {pctStr(s.mode)}</dt>
            <dd>{q.serviceUsd > 0 ? `${amt(q.serviceUsd / pt)} ${s.to}` : "—"}</dd>
          </div>
          <div>
            <dt>Network fee</dt>
            <dd>
              {amt(tNet.feeUsd / pt)} {s.to} <small>({usd(tNet.feeUsd)})</small>
            </dd>
          </div>
          <div>
            <dt>Rate</dt>
            <dd>
              1 {s.from} {s.mode === "fixed" ? "=" : "≈"} {amt(q.rate)} {s.to}
            </dd>
          </div>
          <div>
            <dt>{s.mode === "fixed" ? "Rate lock" : "Estimated arrival"}</dt>
            <dd>{s.mode === "fixed" ? `${LOCK_MINUTES} min · then ${eta(fNet, tNet)}` : eta(fNet, tNet)}</dd>
          </div>
        </dl>

        <label className="agree">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span className="agree-box" aria-hidden>
            <Icon name="check" size={13} />
          </span>
          <span>
            I agree with the <Link href="/terms">Terms of use</Link> and <Link href="/privacy">Privacy policy</Link>
          </span>
        </label>

        <button className={`btn-main${canGo ? "" : " dim"}`} onClick={submit} disabled={busy}>
          {busy ? "Creating…" : "Create exchange"}
        </button>
        {tried && problem && (
          <p className="xcard-err" role="alert">
            {problem}
          </p>
        )}
      </div>

      <aside className="xd-side">
        <div className="side-card">
          <h3>Compare rates</h3>
          <p>Same amount, two ways to price it. Tap to switch.</p>
          {(["float", "fixed"] as const).map((m) => {
            const o = s.offers[m];
            return (
              <button key={m} type="button" className={`cmp${s.mode === m ? " on" : ""}`} onClick={() => s.setMode(m)} aria-pressed={s.mode === m}>
                <span className="cmp-top">
                  <span>
                    <Icon name={m === "fixed" ? "lock" : "unlock"} size={14} /> {m === "fixed" ? "Fixed" : "Float"}
                  </span>
                  <em>{pctStr(m)}</em>
                </span>
                <span className="cmp-out">
                  <CoinIcon sym={s.to} size={18} />
                  {m === "float" ? "~" : ""}
                  {o.out > 0 ? amt(o.out) : "—"} <small>{s.to}</small>
                </span>
                <span className="cmp-note">{m === "fixed" ? `Guaranteed · ${LOCK_MINUTES} min lock` : "Lowest fee · follows the market"}</span>
              </button>
            );
          })}
        </div>
        <ul className="side-list">
          <li>
            <Icon name="eye-off" size={16} /> No account, no email, no KYC
          </li>
          <li>
            <Icon name="shield" size={16} /> Your order link is your only receipt
          </li>
          <li>
            <Icon name="headset" size={16} />
            <span>
              Stuck? <Link href="/support">Support</Link> replies 24/7
            </span>
          </li>
        </ul>
      </aside>

      {picker && <SwapPicker swap={s} which={picker} onClose={() => setPicker(null)} />}
    </div>
  );
}
