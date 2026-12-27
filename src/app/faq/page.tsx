import type { Metadata } from "next";
import Link from "next/link";
import FaqList from "@/components/FaqList";
import { FAQ_GROUPS } from "@/lib/faq";
import { Icon } from "@/components/Brand";

export const metadata: Metadata = { title: "FAQ", description: "Answers about clonx fees, fixed and floating rates, limits, refunds and privacy." };

export default function Page() {
  return (
    <section className="page wrap">
      <header className="page-head" data-reveal>
        <span className="eyebrow">FAQ</span>
        <h1 className="page-title">Questions, answered</h1>
        <p className="lead">Short answers to what people ask most. Didn&apos;t find yours? <Link href="/support">Ask support</Link>.</p>
      </header>
      <div className="faq-page">
        <nav className="faq-nav" aria-label="FAQ sections">
          {FAQ_GROUPS.map((g) => (
            <a key={g.title} href={`#${g.title.toLowerCase().replace(/\W+/g, "-")}`}>{g.title}</a>
          ))}
          <Link href="/support" className="faq-nav-help">
            <Icon name="headset" size={16} /> Still stuck?
          </Link>
        </nav>
        <div className="faq-groups">
          {FAQ_GROUPS.map((g) => (
            <div key={g.title} id={g.title.toLowerCase().replace(/\W+/g, "-")} className="faq-group" data-reveal>
              <h2>{g.title}</h2>
              <FaqList items={g.items} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
