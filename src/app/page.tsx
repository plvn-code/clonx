import Widget from "@/components/Widget";
import Counter from "@/components/Counter";
import PairLink from "@/components/PairLink";
import { CoinGrid, Ticker } from "@/components/Market";
import { AlienMark, Icon, PairIcons } from "@/components/Brand";
import { COINS, coin, network } from "@/lib/coins";
import { FAQ } from "@/lib/faq";
import { LOCK_MINUTES } from "@/lib/quote";
import type { PairEvent } from "@/components/Widget";

const PAIRS: PairEvent[] = [
  { from: "BTC", to: "XMR" },
  { from: "XMR", to: "BTC" },
  { from: "USDT", fromNet: "trc20", to: "XMR" },
  { from: "ETH", to: "BTC" },
  { from: "USDT", fromNet: "trc20", to: "BTC" },
  { from: "BTC", to: "USDT", toNet: "trc20" },
  { from: "SOL", to: "USDT", toNet: "sol" },
  { from: "LTC", to: "XMR" },
  { from: "USDT", fromNet: "bep20", to: "ETH" },
  { from: "XMR", to: "USDT", toNet: "trc20" },
  { from: "GRAM", to: "USDT", toNet: "ton" },
  { from: "ETH", to: "SOL" },
];

const tag = (sym: string, net?: string) => (net && coin(sym).networks.length > 1 ? network(sym, net).tag : "");

export default function Home() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="hero">
        <div className="planet p1" aria-hidden />
        <div className="planet p2" aria-hidden />
        <div className="wrap">
          <div className="hero-top">
            <div className="hero-copy">
              <p className="kicker" data-reveal>
                <span className="dot-live" /> Crypto-to-crypto · no KYC
              </p>
              <h1 data-reveal>
                Swap crypto.
                <br />
                Leave no trace<span className="pink">.</span>
              </h1>
              <p className="lead" data-reveal>
                Anonymous instant exchange between {COINS.length}+ coins. No account, no email, no ID — pick a pair, paste your address, send. Flat 1% fee.
              </p>
            </div>
            <ul className="hero-badges" data-reveal>
              <li>
                <b>1%</b>
                <span>flat fee</span>
              </li>
              <li>
                <b>0</b>
                <span>sign-ups</span>
              </li>
              <li>
                <b>
                  <Icon name="eye-off" size={20} />
                </b>
                <span>no logs</span>
              </li>
            </ul>
          </div>
          <Widget />
        </div>
      </section>

      <Ticker />

      {/* ---------------- numbers ---------------- */}
      <section className="sec stats-sec">
        <div className="wrap stats">
          <h2 data-reveal>
            Built for privacy.
            <br />
            <span className="grad">Priced for everyone.</span>
          </h2>
          <div className="stat" data-reveal>
            <b><Counter to={1} suffix="%" /></b>
            <span>Flat service fee</span>
          </div>
          <div className="stat" data-reveal>
            <b><Counter to={COINS.length} suffix="+" /></b>
            <span>Coins & tokens</span>
          </div>
          <div className="stat" data-reveal>
            <b><Counter to={0} /></b>
            <span>Accounts needed</span>
          </div>
          <div className="stat" data-reveal>
            <b><Counter to={15} prefix="~" suffix="m" /></b>
            <span>Typical swap</span>
          </div>
        </div>
      </section>

      {/* ---------------- privacy bento ---------------- */}
      <section className="sec" id="privacy">
        <div className="wrap bento">
          <div className="bento-hero spot" data-reveal>
            <h2>
              Why
              <br />
              clonx<span className="pink">.</span>
            </h2>
            <p>An exchanger that knows nothing about you — because it never asks.</p>
            <svg className="orbits" viewBox="0 0 300 300" aria-hidden>
              {Array.from({ length: 14 }, (_, i) => (
                <ellipse key={i} cx="210" cy="230" rx={40 + i * 13} ry={14 + i * 6} transform={`rotate(${-28 + i * 2.2} 210 230)`} />
              ))}
            </svg>
            <div className="bento-alien">
              <AlienMark size={92} id="bm" />
            </div>
          </div>
          {[
            { i: "ghost" as const, t: "No account, no email", d: "Nothing to register, nothing to leak. Your order link is the only receipt — keep it, and you can track your swap from anywhere." },
            { i: "eye-off" as const, t: "No KYC, no logs", d: "We never ask for ID or selfies, and we don't tie IP addresses to orders. A swap needs two addresses — that's all we see." },
            { i: "coins" as const, t: "Crypto only", d: "No cards, no bank transfers, no cash. Nothing in the flow is connected to your name — coins in, coins out." },
            { i: "shield" as const, t: "Privacy coins welcome", d: "Monero, Zcash and Dash are first-class citizens here, not an afterthought. Route through XMR to break the trail." },
          ].map((b) => (
            <div key={b.t} className="bento-card spot" data-reveal>
              <span className="bento-ic">
                <Icon name={b.i} size={22} />
              </span>
              <h3>{b.t}</h3>
              <p>{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- how it works ---------------- */}
      <section className="sec" id="how">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>How it works</h2>
            <p>Four steps, about fifteen minutes, zero paperwork.</p>
          </div>
          <ol className="steps">
            <li className="comet-line" aria-hidden />
            {[
              { i: "coins" as const, t: "Pick a pair", d: "Choose what you send and what you get — and the network for each." },
              { i: "lock" as const, t: "Choose your rate", d: "Floating for the lowest fee, fixed to lock the exact payout." },
              { i: "paste" as const, t: "Paste your address", d: "Where your new coins should land. Add a memo if your wallet needs one." },
              { i: "bolt" as const, t: "Send & receive", d: "Send the deposit to the one-time address. Your coins arrive automatically." },
            ].map((s, i) => (
              <li key={s.t} className="step spot" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="step-top">
                  <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="step-ic">
                    <Icon name={s.i} size={20} />
                  </span>
                </span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- fixed vs float ---------------- */}
      <section className="sec" id="rates">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>
              Fixed or floating<span className="pink">?</span>
            </h2>
            <p>Same coins, two ways to price them. Here is the difference.</p>
          </div>
          <div className="ff">
            <div className="ff-chart" data-reveal>
              <div className="ff-chart-head">
                <h3>Same swap, two outcomes</h3>
                <p>What you receive between creating the order and your deposit confirming.</p>
              </div>
              <svg viewBox="0 0 600 300" aria-label="Floating payout moves with the market while the fixed payout stays flat">
                <defs>
                  <linearGradient id="ff-p" x1="0" x2="1">
                    <stop offset="0" stopColor="#ff4fb8" />
                    <stop offset="1" stopColor="#ff8ad6" />
                  </linearGradient>
                  <linearGradient id="ff-a" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ff4fb8" stopOpacity=".22" />
                    <stop offset="1" stopColor="#ff4fb8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[40, 100, 160, 220, 280].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} className="ff-grid" />)}
                <path className="ff-area" d="M0 140 C40 125 60 70 100 92 S160 205 200 175 260 40 300 80 360 240 400 205 460 100 500 125 560 170 600 150 V300 H0Z" fill="url(#ff-a)" />
                <path className="ff-float" d="M0 140 C40 125 60 70 100 92 S160 205 200 175 260 40 300 80 360 240 400 205 460 100 500 125 560 170 600 150" stroke="url(#ff-p)" />
                <path className="ff-fixed" d="M0 152 H600" />
                <circle className="ff-dot" r="6" cx="600" cy="150" />
              </svg>
              <div className="ff-axis">
                <span>Order created</span>
                <span>Deposit confirmed</span>
              </div>
              <ul className="ff-legend">
                <li><i className="lg-float" /> Floating payout — moves with the market until your deposit confirms</li>
                <li><i className="lg-fixed" /> Fixed payout — locked for {LOCK_MINUTES} min from the moment you create the order</li>
              </ul>
            </div>
            <div className="ff-cards">
              <div className="ff-card float spot" data-reveal>
                <div className="ff-card-head">
                  <Icon name="refresh" />
                  <h3>Floating rate</h3>
                  <span className="ff-fee">1%</span>
                </div>
                <ul>
                  <li><Icon name="check" size={15} /> Lowest fee — just our flat 1%</li>
                  <li><Icon name="check" size={15} /> Rate is taken when your deposit is confirmed</li>
                  <li><Icon name="check" size={15} /> Payout can move slightly, up or down</li>
                  <li><Icon name="check" size={15} /> Refund address optional</li>
                </ul>
                <p className="ff-best">Best for stablecoins and calm markets.</p>
              </div>
              <div className="ff-card fixed spot" data-reveal>
                <div className="ff-card-head">
                  <Icon name="lock" />
                  <h3>Fixed rate</h3>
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
          <p className="ff-warn" data-reveal>
            <Icon name="alert" size={16} />
            <span>
              On a fixed rate send the <b>exact</b> amount within {LOCK_MINUTES} minutes. If your wallet takes the network fee out of the amount, or the deposit arrives late, the swap runs at the floating rate — or is refunded.
            </span>
          </p>
        </div>
      </section>

      {/* ---------------- popular pairs ---------------- */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Popular pairs</h2>
            <p>One tap fills the exchange form.</p>
          </div>
          <div className="pairs">
            {PAIRS.map((p) => (
              <PairLink key={`${p.from}${p.fromNet}${p.to}${p.toNet}`} className="pair spot" pair={p} label={`Swap ${p.from} to ${p.to}`}>
                <PairIcons a={p.from} b={p.to} />
                <span className="pair-txt">
                  {p.from}
                  {tag(p.from, p.fromNet) && <sup>{tag(p.from, p.fromNet)}</sup>}
                  <i>→</i>
                  {p.to}
                  {tag(p.to, p.toNet) && <sup>{tag(p.to, p.toNet)}</sup>}
                </span>
                <Icon name="chev" size={16} />
              </PairLink>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- coins ---------------- */}
      <section className="sec" id="coins">
        <div className="wrap">
          <div className="sec-head" data-reveal>
            <h2>Supported coins</h2>
            <p>Live prices. Tap a coin to swap into it.</p>
          </div>
          <CoinGrid />
        </div>
      </section>

      {/* ---------------- faq ---------------- */}
      <section className="sec" id="faq">
        <div className="wrap faq-wrap">
          <div className="sec-head" data-reveal>
            <h2>FAQ</h2>
            <p>Short answers to what people ask most.</p>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q} data-reveal>
                <summary>
                  {f.q}
                  <span className="faq-plus" aria-hidden />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- cta ---------------- */}
      <section className="sec">
        <div className="wrap">
          <div className="cta-band" data-reveal>
            <div className="cta-band-alien">
              <AlienMark size={120} id="cm" />
            </div>
            <h2>
              Ready for liftoff<span className="pink">?</span>
            </h2>
            <p>Your first anonymous swap takes about fifteen minutes.</p>
            <a href="#swap" className="btn-grad">
              Start a swap <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
