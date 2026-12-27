"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { coin, network } from "@/lib/coins";
import { getOrder, type Order } from "@/lib/orders";
import { depositAddress } from "@/lib/deposit";
import { FEE } from "@/lib/quote";
import { amt } from "@/lib/format";
import { SITE } from "@/lib/site";
import { AlienMark, CoinIcon, Icon } from "@/components/Brand";
import CopyBtn from "@/components/CopyBtn";

const STEPS = ["Awaiting deposit", "Confirming", "Exchanging", "Sending", "Complete"];

function useNow(on: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [on]);
  return now;
}

export default function OrderView({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => setOrder(getOrder(id)), [id]);
  const now = useNow(!!order?.expires);

  if (order === undefined) return <section className="order wrap"><div className="order-skel" /></section>;

  if (!order)
    return (
      <section className="order wrap order-none">
        <AlienMark size={88} id="on" />
        <h1>Order not found</h1>
        <p>
          Order <code>{id.toUpperCase()}</code> isn&apos;t saved on this device. Orders live only in the browser that created them — we keep no accounts. If you need help, write to{" "}
          <a href={SITE.telegram} target="_blank" rel="noopener noreferrer">{SITE.telegramHandle}</a> with the order ID.
        </p>
        <Link href="/#swap" className="btn-grad">New swap <Icon name="arrow" /></Link>
      </section>
    );

  const f = coin(order.from), t = coin(order.to);
  const fn = network(order.from, order.fromNet), tn = network(order.to, order.toNet);
  const dep = depositAddress(order.from, order.fromNet);
  const left = order.expires ? Math.max(0, order.expires - now) : 0;
  const expired = !!order.expires && left === 0;
  const mm = String(Math.floor(left / 60000)).padStart(2, "0");
  const ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
  const fixed = order.mode === "fixed";
  const exact = order.amountIn.toFixed(8).replace(/\.?0+$/, "");

  return (
    <section className="order wrap">
      <div className="order-head" data-reveal>
        <div>
          <p className="kicker">
            <span className="dot-live" /> Swap created {new Date(order.created).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
          </p>
          <h1>
            {order.from} <span className="pink">→</span> {order.to}
          </h1>
        </div>
        <div className="order-id">
          <span>Order ID</span>
          <code>{order.id}</code>
          <CopyBtn text={order.id} />
        </div>
      </div>

      <ol className="track-steps" aria-label="Status">
        {STEPS.map((s, i) => (
          <li key={s} className={i === 0 ? "cur" : ""}>
            <span className="track-dot" />
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <div className="order-grid">
        <div className="order-main card" data-reveal>
          <div className="order-send">
            <span className="field-label">Send exactly</span>
            <div className="order-amt">
              <CoinIcon sym={order.from} size={34} />
              <b>{exact}</b>
              <span>{order.from}</span>
              <CopyBtn text={exact} label="Copy amount" />
            </div>
            <span className="order-net">Network: <b>{fn.name}</b>{f.networks.length > 1 && " — sending on another network will lose funds"}</span>
          </div>

          <div className="dep">
            <span className="field-label">To this one-time address</span>
            {dep ? (
              <div className="dep-box">
                <code>{dep}</code>
                <CopyBtn text={dep} />
              </div>
            ) : (
              <div className="dep-box demo">
                <code aria-hidden>{"•".repeat(34)}</code>
                <span className="dep-demo">
                  <Icon name="lock" size={16} /> Demo mode — deposit wallets are connected at launch. Do not send funds.
                </span>
              </div>
            )}
          </div>

          {fixed && (
            <div className={`lock${expired ? " gone" : ""}`}>
              <Icon name={expired ? "alert" : "clock"} />
              {expired ? (
                <span>The rate lock has expired. A deposit arriving now is swapped at the floating rate. <Link href="/#swap">Get a fresh quote</Link></span>
              ) : (
                <span>
                  Rate locked for <b className="mono">{mm}:{ss}</b> — send the exact amount before the timer ends.
                </span>
              )}
            </div>
          )}
          {!fixed && <p className="order-hint"><Icon name="info" size={15} /> Floating rate: the final amount is calculated when your deposit is confirmed.</p>}
        </div>

        <aside className="order-side card" data-reveal>
          <span className="field-label">You get {fixed ? "" : "≈"}</span>
          <div className="order-amt">
            <CoinIcon sym={order.to} size={30} />
            <b>{amt(order.amountOut)}</b>
            <span>{order.to}</span>
          </div>
          <dl className="order-dl">
            <div><dt>Rate</dt><dd>1 {order.from} {fixed ? "=" : "≈"} {amt(order.rate)} {order.to}</dd></div>
            <div><dt>Type</dt><dd>{fixed ? "Fixed" : "Floating"} · {(FEE[order.mode] * 100).toFixed(1).replace(".0", "")}% fee</dd></div>
            <div><dt>Payout network</dt><dd>{tn.name}</dd></div>
            <div className="wide"><dt>Recipient</dt><dd className="mono brk">{order.address}</dd></div>
            {order.memo && <div><dt>{tn.memo}</dt><dd className="mono">{order.memo}</dd></div>}
            {order.refund && <div className="wide"><dt>Refund to</dt><dd className="mono brk">{order.refund}</dd></div>}
          </dl>
          <p className="order-note">
            <Icon name="eye-off" size={15} /> Bookmark this page — it&apos;s the only way back to your swap. We don&apos;t store emails, so we can&apos;t send you a link.
          </p>
          {t.privacy && <p className="order-note"><Icon name="shield" size={15} /> {t.name} payouts are private by design.</p>}
        </aside>
      </div>
    </section>
  );
}
