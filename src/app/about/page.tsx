import type { Metadata } from "next";
import Link from "next/link";
import { CoinIcon, GhostMark, Icon } from "@/components/Brand";
import { COINS } from "@/lib/coins";

export const metadata: Metadata = {
  title: "About us",
  description: "Who is behind clonx — an anonymous crypto-to-crypto exchange built around privacy, speed and real human support.",
};

const ORBIT = ["BTC", "XMR", "ETH", "USDT", "SOL", "LTC"];

/** Solid padlock with a keyhole cut-out; the shackle clicks shut now and then. */
function Padlock() {
  return (
    <svg className="padlock" width="66" height="74" viewBox="0 0 66 74">
      <path className="padlock-shackle" d="M17 34V22a16 16 0 0 1 32 0v12" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M10 30h46a6 6 0 0 1 6 6v28a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8V36a6 6 0 0 1 6-6Zm23 13a6 6 0 0 0-3 11.2V60a3 3 0 0 0 6 0v-5.8A6 6 0 0 0 33 43Z"
      />
    </svg>
  );
}

function Art({ icon, chips, lock = false }: { icon: "eye-off" | "bolt" | "headset"; chips: string[]; lock?: boolean }) {
  return (
    <div className="ab-art" aria-hidden>
      <i className="ab-ring r1" />
      <i className="ab-ring r2" />
      <span className="ab-orb">{lock ? <Padlock /> : <Icon name={icon} size={56} />}</span>
      {chips.map((c, k) => (
        <span key={c} className={`ab-chip c${k}`}>
          {c}
        </span>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <section className="page wrap about">
      <div className="ab-hero">
        <div className="ab-hero-copy">
          <h1 className="page-title" data-reveal>
            Who are <span className="acc">we</span>?
          </h1>
          <p className="ab-lead" data-reveal>
            clonx is a crypto-to-crypto exchange for people who would rather not leave a trail. No accounts, no paperwork, no fiat — just one coin in and
            another out, usually within minutes. We built it because swapping your own money shouldn&apos;t require handing over your passport.
          </p>
          <h2 className="ab-sub" data-reveal>
            Our mission
          </h2>
          <p className="ab-text" data-reveal>
            Make private swaps simple enough for a first-timer and fast enough for a trader. Every screen, rate and support reply is designed around one
            question: does this respect the user&apos;s time and privacy?
          </p>
          <div className="ab-cta" data-reveal>
            <Link href="/" className="btn-main inline">
              Start exchange <Icon name="arrow" size={17} />
            </Link>
            <Link href="/support" className="btn-ghost">
              Talk to us
            </Link>
          </div>
        </div>
        <div className="ab-hero-art" aria-hidden>
          <div className="ab-glow" />
          <div className="ab-orbit o1">
            {ORBIT.slice(0, 3).map((c, k) => (
              <span key={c} className="ab-slot" style={{ ["--a" as string]: `${k * 120}deg` }}>
                <span className="ab-coin">
                  <CoinIcon sym={c} size={40} />
                </span>
              </span>
            ))}
          </div>
          <div className="ab-orbit o2">
            {ORBIT.slice(3).map((c, k) => (
              <span key={c} className="ab-slot" style={{ ["--a" as string]: `${k * 120 + 60}deg` }}>
                <span className="ab-coin">
                  <CoinIcon sym={c} size={32} />
                </span>
              </span>
            ))}
          </div>
          <span className="ab-ghost">
            <GhostMark size={120} />
          </span>
        </div>
      </div>

      <div className="ab-stats">
        {[
          { i: "coins" as const, b: `${COINS.length}+ coins`, p: "Any listed coin swaps to any other, across their main networks." },
          { i: "bolt" as const, b: "2–15 min", p: "Typical time from deposit to payout. Fast networks take about two." },
          { i: "ghost" as const, b: "0 accounts", p: "No sign-up, no email, no KYC. Your order link is your receipt." },
        ].map((s, k) => (
          <div key={s.b} className="ab-stat spot" data-reveal style={{ ["--d" as string]: `${k * 80}ms` }}>
            <div className="ab-stat-top">
              <b>{s.b}</b>
              <Icon name={s.i} size={30} />
            </div>
            <p>{s.p}</p>
          </div>
        ))}
      </div>

      <div className="ab-rows">
        <div className="ab-row" data-reveal>
          <div className="ab-row-copy">
            <h2>
              We are <span className="acc">privacy</span>
            </h2>
            <p>
              Privacy isn&apos;t a setting at clonx — it&apos;s the default. We never ask who you are, we don&apos;t tie IP addresses to orders, and the only
              data a swap touches is what the blockchain needs: two coins, an amount and your address. Privacy coins like Monero are first-class, so you
              can break the on-chain link whenever you need to.
            </p>
          </div>
          <Art icon="eye-off" lock chips={["No KYC", "No logs", "No email"]} />
        </div>

        <div className="ab-row rev" data-reveal>
          <div className="ab-row-copy">
            <h2>
              We are <span className="acc">speed</span>
            </h2>
            <p>
              Rates refresh live and orders are processed automatically the moment your deposit confirms. Most swaps land in 2–15 minutes; on Solana,
              Tron or TON it&apos;s closer to two. Choose a floating rate for the best price, or lock a fixed rate for 15 minutes when you need an exact
              amount.
            </p>
          </div>
          <Art icon="bolt" chips={["2–5 min", "Live rates", "Fixed or float"]} />
        </div>

        <div className="ab-row" data-reveal>
          <div className="ab-row-copy">
            <h2>
              We are <span className="acc">people</span>
            </h2>
            <p>
              Behind every swap there is a team that answers. Support runs 24/7 on Telegram and email, and you talk to someone who knows blockchains — not
              a script. All we ever need is your order ID; we will never ask for a seed phrase, a private key or your name.
            </p>
          </div>
          <Art icon="headset" chips={["24/7", "Real humans", "Order ID only"]} />
        </div>
      </div>

      <div className="ab-never" data-reveal>
        <h2>What we&apos;ll never do</h2>
        <ul>
          {[
            "Ask for ID, selfies or proof of address",
            "Require an account, email or phone number",
            "Sell or share swap data with advertisers",
            "Message you first or ask for your seed phrase",
          ].map((t) => (
            <li key={t}>
              <span className="ab-x">
                <Icon name="close" size={14} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="cta-strip" data-reveal>
        <div>
          <h2>Questions about clonx?</h2>
          <p>
            Read the <Link href="/faq">FAQ</Link> or reach a real person on support.
          </p>
        </div>
        <Link href="/support" className="btn-main inline">
          Contact support <Icon name="arrow" size={17} />
        </Link>
      </div>
    </section>
  );
}
