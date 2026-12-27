"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { coin, network } from "@/lib/coins";
import { burnOrder, getOrder, type Order } from "@/lib/orders";
import { depositAddress } from "@/lib/deposit";
import { FEE } from "@/lib/quote";
import { amt } from "@/lib/format";
import { SITE } from "@/lib/site";
import { CoinIcon, Icon } from "@/components/Brand";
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
  const router = useRouter();
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  const [confirmBurn, setConfirmBurn] = useState(false);
  useEffect(() => setOrder(getOrder(id)), [id]);
  const now = useNow(!!order?.expires);

  if (order === undefined) return <section className="page wrap"><div className="skel" /></section>;

  if (!order)
    return (
      <section className="page wrap empty-state">
        <span className="big-404">?</span>
        <h1 className="page-title">Order not found</h1>
        <p>
          Order <code>{id.toUpperCase()}</code> isn&apos;t saved on this device. Orders live only in the browser that created them — we keep no accounts. Need help? Write to{" "}
          <a href={SITE.telegram} target="_blank" rel="noopener noreferrer">{SITE.telegramHandle}</a> with the order ID.
        </p>
        <Link href="/" className="btn-main inline">New exchange <Icon name="arrow" size={17} /></Link>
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
    <section className="page wrap order">
      <div className="order-head" data-reveal>
        <div>
          <span className="eyebrow">
            Created {new Date(order.created).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
          </span>
          <h1 className="page-title">
            {order.from} <span className="dim-arrow">→</span> {order.to}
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
        <div className="xcard order-main" data-reveal>
          <div className="xcard-head">
            <h2>
              <span className="step-badge">2/3</span> Send your deposit
            </h2>
          </div>
          <div className="order-send">
            <span className="amt-label">Send exactly</span>
            <div className="order-amt">
              <CoinIcon sym={order.from} size={34} />
              <b>{exact}</b>
              <span>{order.from}</span>
              <CopyBtn text={exact} label="Copy amount" />
            </div>
            <span className="order-net">
              Network: <b>{fn.name}</b>
              {f.networks.length > 1 && " — sending on another network will lose funds"}
            </span>
          </div>

          <div className="dep">
            <span className="amt-label">To this one-time address</span>
            {dep ? (
              <div className="dep-box">
                <code>{dep}</code>
                <CopyBtn text={dep} />
              </div>
            ) : (
              <div className="dep-box pending">
                <span className="dep-spin" aria-hidden />
                <span>Your one-time deposit address appears here. Not showing? Message support with your order ID before sending anything.</span>
              </div>
            )}
          </div>

          {fixed ? (
            <div className={`note${expired ? " bad" : " lockn"}`}>
              <Icon name={expired ? "alert" : "clock"} size={17} />
              {expired ? (
                <span>
                  The rate lock has expired. A deposit arriving now is swapped at the floating rate. <Link href="/">Get a fresh quote</Link>
                </span>
              ) : (
                <span>
                  Rate locked for <b className="mono">{mm}:{ss}</b> — send the exact amount before the timer ends.
                </span>
              )}
            </div>
          ) : (
            <p className="note">
              <Icon name="info" size={16} />
              <span>Float rate: the final amount is calculated when your deposit confirms.</span>
            </p>
          )}
        </div>

        <aside className="xcard order-side" data-reveal>
          <div className="xcard-head">
            <h2>
              <span className="step-badge">3/3</span> You receive
            </h2>
          </div>
          <div className="order-amt">
            <CoinIcon sym={order.to} size={30} />
            <b>
              {fixed ? "" : "~"}
              {amt(order.amountOut)}
            </b>
            <span>{order.to}</span>
          </div>
          <dl className="order-dl">
            <div><dt>Rate</dt><dd>1 {order.from} {fixed ? "=" : "≈"} {amt(order.rate)} {order.to}</dd></div>
            <div><dt>Type</dt><dd>{fixed ? "Fixed" : "Float"} · {(FEE[order.mode] * 100).toFixed(1).replace(".0", "")}% fee</dd></div>
            <div><dt>Payout network</dt><dd>{tn.name}</dd></div>
            {order.memo && <div><dt>{tn.memo}</dt><dd className="mono">{order.memo}</dd></div>}
            <div className="wide"><dt>Recipient</dt><dd className="mono brk">{order.address}</dd></div>
            {order.refund && <div className="wide"><dt>Refund to</dt><dd className="mono brk">{order.refund}</dd></div>}
          </dl>
          <p className="note">
            <Icon name="eye-off" size={16} />
            <span>Bookmark this page — it&apos;s the only way back to your swap. We don&apos;t store emails.</span>
          </p>
          {t.sym === "XMR" && (
            <p className="note">
              <Icon name="shield" size={16} />
              <span>Monero payouts are private by design.</span>
            </p>
          )}
          {confirmBurn ? (
            <div className="burn-confirm">
              <span>Delete this order from your device? Save the ID first if you may need support.</span>
              <div>
                <button className="btn-ghost sm" onClick={() => setConfirmBurn(false)}>Keep</button>
                <button
                  className="btn-danger sm"
                  onClick={() => {
                    burnOrder(order.id);
                    router.push("/");
                  }}
                >
                  <Icon name="trash" size={14} /> Burn
                </button>
              </div>
            </div>
          ) : (
            <button className="burn-btn" onClick={() => setConfirmBurn(true)}>
              <Icon name="trash" size={15} /> Burn receipt
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}
