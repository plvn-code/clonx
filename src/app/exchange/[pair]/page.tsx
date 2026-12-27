import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COIN_BY_SYM } from "@/lib/coins";
import { DEFAULT_SWAP, type SwapInit } from "@/lib/swapUtil";
import ExchangeDetails from "./ExchangeDetails";

type Props = { params: Promise<{ pair: string }>; searchParams: Promise<Record<string, string | undefined>> };

function parsePair(pair: string) {
  const [a, b] = decodeURIComponent(pair).toUpperCase().split("-");
  if (!a || !b || !COIN_BY_SYM[a] || !COIN_BY_SYM[b]) return null;
  return { a, b };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = parsePair((await params).pair);
  if (!p) return {};
  return { title: `Exchange ${p.a} to ${p.b}`, description: `Swap ${p.a} to ${p.b} anonymously — no account, no KYC, fixed or floating rate, done in 2–15 minutes.` };
}

export default async function Page({ params, searchParams }: Props) {
  const p = parsePair((await params).pair);
  if (!p) notFound();
  const sp = await searchParams;
  const ca = COIN_BY_SYM[p.a], cb = COIN_BY_SYM[p.b];
  const init: SwapInit = {
    from: p.a,
    to: p.b,
    fromNet: ca.networks.some((n) => n.id === sp.fn) ? sp.fn! : ca.networks[0].id,
    toNet: cb.networks.some((n) => n.id === sp.tn) ? sp.tn! : cb.networks[0].id,
    mode: sp.m === "fixed" ? "fixed" : "float",
    amount: sp.a && /^\d*\.?\d+$/.test(sp.a) ? sp.a : p.a === DEFAULT_SWAP.from ? DEFAULT_SWAP.amount : "",
  };
  return (
    <section className="page wrap xd-page">
      <h1 className="page-title center">
        Exchange {p.a} to {p.b}
      </h1>
      <ExchangeDetails init={init} />
    </section>
  );
}
