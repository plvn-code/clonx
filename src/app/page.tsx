import Link from "next/link";
import SwapCard from "@/components/SwapCard";
import RotWord from "@/components/RotWord";
import Reviews from "@/components/Reviews";
import Showcase from "@/components/Showcase";
import { Ticker } from "@/components/Market";
import { Icon, PairIcons } from "@/components/Brand";
import { COINS, coin, network } from "@/lib/coins";
import { exchangeHref } from "@/lib/swapUtil";

const PAIRS = [
  { from: "BTC", to: "XMR" },
  { from: "USDT", fromNet: "trc20", to: "XMR" },
  { from: "XMR", to: "BTC" },
  { from: "ETH", to: "BTC" },
  { from: "BTC", to: "USDT", toNet: "trc20" },
  { from: "LTC", to: "XMR" },
  { from: "SOL", to: "USDT", toNet: "sol" },
  { from: "XMR", to: "USDT", toNet: "trc20" },
  { from: "GRAM", to: "USDT", toNet: "ton" },
];

const href = (p: (typeof PAIRS)[number]) =>
  exchangeHref({ from: p.from, to: p.to, fromNet: p.fromNet ?? coin(p.from).networks[0].id, toNet: p.toNet ?? coin(p.to).networks[0].id, mode: "float", amount: "" });

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker" data-reveal>
              <span className="dot-live" /> No KYC · crypto only
            </p>
            <h1 data-reveal>
              Swap <RotWord words={["Bitcoin", "Monero", "Tether", "Ethereum", "Solana", "Litecoin"]} />
              <br />
              without a trace
            </h1>
            <p className="lead" data-reveal>
              Anonymous crypto-to-crypto exchange. No account, no email, no ID — {COINS.length}+ coins, fixed or floating rate, done in minutes.
            </p>
            <ul className="hero-facts" data-reveal>
              <li>
                <b>{COINS.length}+</b>
                <span>coins</span>
              </li>
              <li>
                <b>2–15</b>
                <span>min per swap</span>
              </li>
              <li>
                <b>0</b>
                <span>sign-ups</span>
              </li>
            </ul>
          </div>
          <SwapCard />
        </div>
        <div className="wrap">
          <div className="pairs-row" data-reveal>
            {PAIRS.map((p) => (
              <Link key={`${p.from}${p.fromNet}${p.to}${p.toNet}`} href={href(p)} className="pchip">
                <PairIcons a={p.from} b={p.to} size={20} />
                <span>
                  {p.from}
                  {p.fromNet && coin(p.from).networks.length > 1 && <sup>{network(p.from, p.fromNet).tag}</sup>} / {p.to}
                  {p.toNet && coin(p.to).networks.length > 1 && <sup>{network(p.to, p.toNet).tag}</sup>}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Ticker />

      <section className="sec">
        <div className="wrap feats">
          {[
            { i: "eye-off" as const, t: "No KYC. Ever.", d: "No sign-up, no email, no selfies. A swap needs two addresses — that's all we ever see." },
            { i: "lock" as const, t: "Fixed or float", d: "Float for the best rate, or lock the exact payout for 15 minutes — you choose before you send." },
            { i: "shield" as const, t: "Privacy coins first", d: "Monero, Zcash and Dash are first-class. Route through XMR to break the on-chain trail." },
          ].map((f, k) => (
            <div key={f.t} className="feat spot" data-reveal style={{ ["--d" as string]: `${k * 80}ms` }}>
              <div className="feat-top">
                <h3>{f.t}</h3>
                <span className="feat-ic">
                  <Icon name={f.i} size={26} />
                </span>
              </div>
              <p>{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap burn">
          <div className="burn-copy" data-reveal>
            <span className="eyebrow">Self-destructing receipts</span>
            <h2>Your swap leaves nothing behind</h2>
            <p>
              There is no account to hack and no inbox to leak. Your order lives only behind its private link in your browser — and when the swap is done, one tap burns the receipt from your device.
            </p>
            <ul className="ticks">
              <li><Icon name="check" size={16} /> No account, no password, no email</li>
              <li><Icon name="check" size={16} /> Order link is your only receipt</li>
              <li><Icon name="check" size={16} /> Burn it from your device when you&apos;re done</li>
            </ul>
          </div>
          <div className="burn-mock" data-reveal aria-hidden>
            <div className="mock-card">
              <div className="mock-head">
                <span>Order</span>
                <code>7KQ2M9XHTP</code>
              </div>
              <div className="mock-row">
                <PairIcons a="BTC" b="XMR" size={26} />
                <span>
                  <b>0.0100 BTC → 1.2631 XMR</b>
                  <small>Complete · 14 min</small>
                </span>
              </div>
              <div className="mock-bar"><i /></div>
              <div className="mock-burn">
                <Icon name="trash" size={15} /> Burn receipt
              </div>
            </div>
            <div className="mock-ash">
              {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ["--k" as string]: i }} />)}
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Everything else</h2>
          </div>
          <div className="explore">
            {[
              { href: "/how-it-works", i: "list" as const, t: "How it works", d: "Four steps, statuses, fixed vs float explained." },
              { href: "/coins", i: "coins" as const, t: "Coins", d: `${COINS.length} coins and tokens with live prices.` },
              { href: "/about", i: "ghost" as const, t: "About us", d: "Who we are and what we stand for." },
              { href: "/support", i: "headset" as const, t: "Support", d: "Telegram and email, 24/7." },
            ].map((e, k) => (
              <Link key={e.href} href={e.href} className="ex-card spot" data-reveal style={{ ["--d" as string]: `${k * 70}ms` }}>
                <span className="ex-ic">
                  <Icon name={e.i} size={20} />
                </span>
                <b>{e.t}</b>
                <span>{e.d}</span>
                <span className="ex-go">
                  <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Showcase />
    </>
  );
}
