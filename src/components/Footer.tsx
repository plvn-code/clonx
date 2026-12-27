import Link from "next/link";
import { SITE } from "@/lib/site";
import { Icon, Logo } from "./Brand";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div className="ftr-brand">
          <Logo />
          <p>Anonymous crypto-to-crypto exchange. No accounts, no KYC, no fiat — coins in, coins out, in minutes.</p>
          <a className="ftr-tg" href={SITE.telegram} target="_blank" rel="noopener noreferrer">
            <Icon name="tg" size={16} /> {SITE.telegramHandle}
          </a>
        </div>
        <div className="ftr-cols">
          <div>
            <h4>Exchange</h4>
            <Link href="/">Swap crypto</Link>
            <Link href="/coins">Coins</Link>
            <Link href="/track">Track order</Link>
          </div>
          <div>
            <h4>Help</h4>
            <Link href="/about">About us</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/support">Support</Link>
          </div>
          <div>
            <h4>Legal</h4>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </div>
      <div className="wrap ftr-base">
        <span>© {new Date().getFullYear()} clonx. All Rights Reserved.</span>
        <span>Crypto only — no cards, no banks, no cash.</span>
      </div>
    </footer>
  );
}
