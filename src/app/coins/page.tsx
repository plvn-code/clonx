import type { Metadata } from "next";
import CoinsTable from "@/components/CoinsTable";
import { COINS } from "@/lib/coins";

export const metadata: Metadata = { title: "Supported coins", description: `Swap ${COINS.length} cryptocurrencies anonymously on clonx — live prices, networks and pairs.` };

export default function Page() {
  return (
    <section className="page wrap">
      <header className="page-head" data-reveal>
        <span className="eyebrow">Coins</span>
        <h1 className="page-title">{COINS.length} coins, every pair</h1>
        <p className="lead">Any coin swaps to any other. Prices are live; tap Swap to start with that coin.</p>
      </header>
      <CoinsTable />
    </section>
  );
}
