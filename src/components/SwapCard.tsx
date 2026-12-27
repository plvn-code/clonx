"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { coin } from "@/lib/coins";
import { FEE } from "@/lib/quote";
import { amt } from "@/lib/format";
import { useAge } from "@/lib/useRates";
import { exchangeHref, useSwap } from "@/lib/useSwap";
import { Icon } from "./Brand";
import { AmountRow, FlipBtn, ModeToggle, SwapPicker, netTag } from "./SwapParts";

/** Home exchange card: amounts, fixed/float, rate line → opens the exchange-details step. */
export default function SwapCard() {
  const s = useSwap();
  const router = useRouter();
  const age = useAge(s.rates.updated);
  const [picker, setPicker] = useState<null | "from" | "to">(null);
  const [tried, setTried] = useState(false);
  const { q } = s;

  const go = () => {
    setTried(true);
    if (!q.ok) return;
    router.push(exchangeHref({ from: s.from, to: s.to, fromNet: s.fromNet, toNet: s.toNet, mode: s.mode, amount: s.sendStr }));
  };

  const fee = (FEE[s.mode] * 100).toFixed(1).replace(".0", "");
  const rangeBad = q.error === "min" || q.error === "max";

  return (
    <div className="xcard" id="swap">
      <div className="xcard-head">
        <h2>Exchange</h2>
        <ModeToggle mode={s.mode} onChange={s.setMode} info />
      </div>

      <AmountRow label="You send" value={s.sendStr} onChange={s.typeSend} sym={s.from} net={netTag(s.from, s.fNet.tag)} onCoin={() => setPicker("from")} bad={rangeBad} />

      <div className="xcard-mid">
        <span className={`range${rangeBad ? " bad" : ""}`}>
          Amount range:{" "}
          <button type="button" onClick={() => s.setSendAmount(q.minIn * 1.001)}>{amt(q.minIn)}</button>
          {" – "}
          <button type="button" onClick={() => s.setSendAmount(q.maxIn)}>{amt(q.maxIn)}</button> {s.from}
        </span>
        <FlipBtn swap={s} />
      </div>

      <AmountRow
        label={s.mode === "fixed" ? "You get · exact" : "You get"}
        value={s.getStr}
        onChange={s.typeGet}
        readOnly={s.mode === "float"}
        approx={s.mode === "float"}
        sym={s.to}
        net={netTag(s.to, s.tNet.tag)}
        onCoin={() => setPicker("to")}
      />

      <div className="xcard-rate">
        <span>
          1 {s.from} {s.mode === "fixed" ? "=" : "≈"} {q.rate > 0 ? amt(q.rate) : "—"} {s.to}
        </span>
        <span className="xcard-chips">
          <em className="chip-s">{fee}% fee</em>
          {coin(s.to).privacy && s.to === "XMR" && (
            <em className="chip-s priv">
              <Icon name="eye-off" size={12} /> private payout
            </em>
          )}
          <em className="chip-s live" title="Live market rate">
            <i />
            {s.rates.live ? `${Math.max(0, 30 - (age % 30))}s` : "rate"}
          </em>
        </span>
      </div>

      <button className="btn-main" onClick={go}>
        Exchange now
      </button>
      {tried && !q.ok && (
        <p className="xcard-err" role="alert">
          {q.error === "same" ? "Pick two different coins." : rangeBad ? "Amount is outside the range." : "Enter an amount."}
        </p>
      )}

      {picker && <SwapPicker swap={s} which={picker} onClose={() => setPicker(null)} />}
    </div>
  );
}
