import Link from "next/link";
import { SITE } from "@/lib/site";
import { AlienMark, Icon, Logo } from "./Brand";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ufo" aria-hidden>
        <svg width="78" height="58" viewBox="0 0 54 40">
          <defs>
            <linearGradient id="ufo-b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff4fb8" stopOpacity=".55" />
              <stop offset="1" stopColor="#9a5cff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="ufo-beam" d="M20 17h14l8 23H12Z" fill="url(#ufo-b)" />
          <path d="M18 10a9 7 0 0 1 18 0" fill="none" stroke="#c9b8ff" strokeWidth="1.4" />
          <ellipse cx="27" cy="12.5" rx="19" ry="5" fill="#0c0b10" stroke="#ff4fb8" strokeWidth="1.4" />
          <circle cx="17" cy="12.5" r="1" fill="#ff4fb8" />
          <circle cx="27" cy="13.5" r="1" fill="#c9b8ff" />
          <circle cx="37" cy="12.5" r="1" fill="#ff4fb8" />
        </svg>
      </div>
      <div className="wrap ftr-in">
        <div className="ftr-brand">
          <Logo />
          <p>Anonymous crypto-to-crypto swaps. No accounts, no KYC, no fiat — just coins in, coins out, for a flat 1%.</p>
          <a className="ftr-tg" href={SITE.telegram} target="_blank" rel="noopener noreferrer">
            <Icon name="tg" size={16} /> Support {SITE.telegramHandle}
          </a>
        </div>
        <div className="ftr-cols">
          <div>
            <h4>Swap</h4>
            <Link href="/#swap">Exchange</Link>
            <Link href="/#rates">Fixed vs Float</Link>
            <Link href="/#coins">Supported coins</Link>
            <Link href="/track">Track order</Link>
          </div>
          <div>
            <h4>Info</h4>
            <Link href="/#how">How it works</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </div>
      <div className="wrap ftr-base">
        <span>© {new Date().getFullYear()} clonx. Crypto only — no cards, no banks, no cash.</span>
        <span className="ftr-sig">
          <AlienMark size={18} id="fm" /> We come in peace.
        </span>
      </div>
    </footer>
  );
}
