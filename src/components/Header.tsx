"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon, Logo } from "./Brand";

const NAV = [
  { href: "/#swap", label: "Exchange" },
  { href: "/#how", label: "How it works" },
  { href: "/#rates", label: "Fixed vs Float" },
  { href: "/#coins", label: "Coins" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);

  return (
    <header className={`hdr${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="wrap hdr-in">
        <Link href="/" className="hdr-logo" aria-label="clonx — home">
          <Logo />
        </Link>
        <nav className="hdr-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hdr-end">
          <Link href="/track" className="hdr-track">
            <Icon name="search" size={16} />
            <span>Track order</span>
          </Link>
          <Link href="/#swap" className="btn-grad sm hdr-cta" onClick={() => setOpen(false)}>
            Swap now
          </Link>
          <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
