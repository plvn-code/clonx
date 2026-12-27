import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Brand";
import { LOCK_MINUTES } from "@/lib/quote";

export const metadata: Metadata = { title: "How it works", description: "How an anonymous clonx swap works: pick a pair, choose fixed or float, paste your address, send the deposit." };

const STEPS = [
  { i: "coins" as const, t: "Pick a pair", d: "Choose the coin you send and the coin you get, plus the network for each. Any listed coin swaps to any other." },
  { i: "lock" as const, t: "Choose fixed or float", d: "Float takes our flat 1% and follows the market until your deposit confirms. Fixed locks the exact payout for 15 minutes at 1.5%." },
  { i: "paste" as const, t: "Paste your address", d: "Enter where your new coins should land. Add a memo or tag if your wallet needs one, and a refund address for fixed-rate swaps." },
  { i: "bolt" as const, t: "Send the deposit", d: "Send the exact amount to the one-time address on your order page. Confirmations are tracked automatically." },
  { i: "check" as const, t: "Receive your coins", d: "We swap at the rate you chose and send the payout straight to your address. Then burn the receipt if you like." },
];

const STATUSES = [
  { t: "Awaiting deposit", d: "The order is created and waiting for your coins to arrive at the deposit address." },
  { t: "Confirming", d: "Your deposit is seen on-chain and collecting the confirmations its network needs." },
  { t: "Exchanging", d: "Confirmations are in. We swap at your fixed rate, or at the market rate for float." },
  { t: "Sending", d: "The payout transaction is broadcast to your recipient address." },
  { t: "Complete", d: "Coins delivered. The transaction hash appears on your order page." },
];

export default function Page() {
  return (
    <section className="page wrap">
      <header className="page-head" data-reveal>
        <span className="eyebrow">How it works</span>
        <h1 className="page-title">From one coin to another in five steps</h1>
        <p className="lead">No account, no paperwork. Most swaps finish in 5–30 minutes.</p>
      </header>

      <ol className="hw-steps">
        {STEPS.map((s, k) => (
          <li key={s.t} className="hw-step spot" data-reveal style={{ ["--d" as string]: `${k * 60}ms` }}>
            <span className="hw-n">{k + 1}</span>
            <div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
            <span className="hw-ic">
              <Icon name={s.i} size={22} />
            </span>
          </li>
        ))}
      </ol>

      <div className="hw-block" id="rates">
        <div className="sec-head" data-reveal>
          <h2>Fixed or float?</h2>
          <p>Same coins, two ways to price them.</p>
        </div>
        <div className="ff">
          <div className="ff-chart" data-reveal>
            <div className="ff-chart-head">
              <h3>Same swap, two outcomes</h3>
              <p>What you receive between creating the order and your deposit confirming.</p>
            </div>
            <svg viewBox="0 0 600 300" aria-label="Float payout moves with the market while the fixed payout stays flat">
              <defs>
                <linearGradient id="ff-a" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#8b5cf6" stopOpacity=".22" />
                  <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[40, 100, 160, 220, 280].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} className="ff-grid" />)}
              <path className="ff-area" d="M0 140 C40 125 60 70 100 92 S160 205 200 175 260 40 300 80 360 240 400 205 460 100 500 125 560 170 600 150 V300 H0Z" fill="url(#ff-a)" />
              <path className="ff-float" d="M0 140 C40 125 60 70 100 92 S160 205 200 175 260 40 300 80 360 240 400 205 460 100 500 125 560 170 600 150" />
              <path className="ff-fixed" d="M0 152 H600" />
              <circle className="ff-dot" r="6" cx="600" cy="150" />
            </svg>
            <div className="ff-axis">
              <span>Order created</span>
              <span>Deposit confirmed</span>
            </div>
            <ul className="ff-legend">
              <li><i className="lg-float" /> Float payout — moves with the market until your deposit confirms</li>
              <li><i className="lg-fixed" /> Fixed payout — locked for {LOCK_MINUTES} min from order creation</li>
            </ul>
          </div>
          <div className="ff-cards">
            <div className="ff-card spot" data-reveal>
              <div className="ff-card-head">
                <Icon name="unlock" />
                <h3>Float</h3>
                <span className="ff-fee">1%</span>
              </div>
              <ul>
                <li><Icon name="check" size={15} /> Lowest fee — just our flat 1%</li>
                <li><Icon name="check" size={15} /> Rate is taken when your deposit confirms</li>
                <li><Icon name="check" size={15} /> Payout can move slightly, up or down</li>
                <li><Icon name="check" size={15} /> Refund address optional</li>
              </ul>
              <p className="ff-best">Best for stablecoins and calm markets.</p>
            </div>
            <div className="ff-card fixed spot" data-reveal>
              <div className="ff-card-head">
                <Icon name="lock" />
                <h3>Fixed</h3>
                <span className="ff-fee">1.5%</span>
              </div>
              <ul>
                <li><Icon name="check" size={15} /> The payout you see is the payout you get</li>
                <li><Icon name="check" size={15} /> Locked for {LOCK_MINUTES} minutes after you create the order</li>
                <li><Icon name="check" size={15} /> +0.5% covers the price risk we take on</li>
                <li><Icon name="check" size={15} /> Refund address required</li>
              </ul>
              <p className="ff-best">Best for volatile coins or an exact amount.</p>
            </div>
          </div>
        </div>
        <p className="note warn" data-reveal>
          <Icon name="alert" size={16} />
          <span>
            On a fixed rate send the <b>exact</b> amount within {LOCK_MINUTES} minutes. If your wallet takes the network fee out of the amount, or the deposit arrives late, the swap runs at the floating rate — or is refunded.
          </span>
        </p>
      </div>

      <div className="hw-block">
        <div className="sec-head" data-reveal>
          <h2>Order statuses</h2>
          <p>What you&apos;ll see on your order page while the swap runs.</p>
        </div>
        <ol className="statuses">
          {STATUSES.map((s, k) => (
            <li key={s.t} data-reveal style={{ ["--d" as string]: `${k * 60}ms` }}>
              <span className="st-dot" />
              <b>{s.t}</b>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="cta-strip" data-reveal>
        <div>
          <h2>Ready to swap?</h2>
          <p>Pick a pair and get a live quote in seconds.</p>
        </div>
        <Link href="/#swap" className="btn-main inline">Start exchange <Icon name="arrow" size={17} /></Link>
      </div>
    </section>
  );
}
