import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Brand";
import FaqList from "@/components/FaqList";
import TrackForm from "../track/TrackForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Support", description: "Get help with a clonx swap — Telegram and email support, order tracking and common fixes." };

const ISSUES = [
  { q: "My deposit isn’t showing yet", a: "Deposits appear once the network sees them and move to Confirming. Bitcoin can take 10–30 minutes per confirmation during busy hours. If it’s been over an hour, send us your order ID and the transaction hash." },
  { q: "I sent on the wrong network", a: "Don’t send again. Write to support with the order ID, the network you used and the transaction hash. Recovery is often possible for EVM networks, but not always." },
  { q: "I forgot the memo / destination tag", a: "Contact support with your order ID and transaction hash. We can usually match the deposit manually." },
  { q: "My fixed rate expired", a: "A deposit that arrives after the 15-minute lock is swapped at the current floating rate, or refunded to your refund address if you ask before it’s processed." },
  { q: "I lost my order link", a: "Your order ID is all we need. Find it on the Track page if you used this device, or in your wallet’s transaction note." },
];

export default function Page() {
  return (
    <section className="page wrap">
      <header className="page-head" data-reveal>
        <span className="eyebrow">Support</span>
        <h1 className="page-title">We&apos;re here 24/7</h1>
        <p className="lead">Real people, no bots in the loop. Have your order ID ready — it&apos;s all we need, no personal details.</p>
      </header>

      <div className="sup-grid">
        <a className="sup-card main spot" href={SITE.telegram} target="_blank" rel="noopener noreferrer" data-reveal>
          <span className="sup-ic"><Icon name="tg" size={24} /></span>
          <b>Telegram</b>
          <span>{SITE.telegramHandle}</span>
          <small>Fastest · usually replies within minutes</small>
          <span className="sup-go"><Icon name="arrow" size={18} /></span>
        </a>
        <a className="sup-card spot" href={`mailto:${SITE.email}`} data-reveal style={{ ["--d" as string]: "80ms" }}>
          <span className="sup-ic"><Icon name="mail" size={22} /></span>
          <b>Email</b>
          <span>{SITE.email}</span>
          <small>For longer cases · within a few hours</small>
          <span className="sup-go"><Icon name="arrow" size={18} /></span>
        </a>
        <div className="sup-card warnc" data-reveal style={{ ["--d" as string]: "160ms" }}>
          <span className="sup-ic"><Icon name="shield" size={22} /></span>
          <b>Stay safe</b>
          <span>We never message first and never ask for your seed phrase, private keys or passwords.</span>
        </div>
      </div>

      <div className="sup-two">
        <div className="sup-block" data-reveal>
          <h2>Check your order</h2>
          <p className="muted">Enter the order ID from your swap page.</p>
          <TrackForm compact />
        </div>
        <div className="sup-block" data-reveal>
          <h2>Before you write</h2>
          <ul className="ticks">
            <li><Icon name="check" size={16} /> Your order ID (10 characters)</li>
            <li><Icon name="check" size={16} /> The deposit transaction hash, if you sent coins</li>
            <li><Icon name="check" size={16} /> What you expected vs. what happened</li>
          </ul>
        </div>
      </div>

      <div className="hw-block">
        <div className="sec-head" data-reveal>
          <h2>Common issues</h2>
          <p>Quick fixes for the things that come up most. More in the <Link href="/faq">FAQ</Link>.</p>
        </div>
        <div data-reveal>
          <FaqList items={ISSUES} />
        </div>
      </div>
    </section>
  );
}
