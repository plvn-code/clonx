"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { listOrders, type Order } from "@/lib/orders";
import { amt } from "@/lib/format";
import { Icon, PairIcons } from "@/components/Brand";

export default function TrackForm({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [id, setId] = useState("");
  const [mine, setMine] = useState<Order[]>([]);
  useEffect(() => setMine(listOrders().slice(0, 8)), []);
  const clean = id.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  return (
    <>
      <form
        className="track-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (clean.length >= 6) router.push(`/order/${clean}`);
        }}
      >
        <label className="addr-box">
          <Icon name="search" />
          <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Order ID, e.g. 7KQ2M9XHTP" autoComplete="off" spellCheck={false} aria-label="Order ID" />
        </label>
        <button className="btn-main" disabled={clean.length < 6}>
          <span>Track</span>
          <Icon name="arrow" />
        </button>
      </form>
      {!compact && mine.length > 0 && (
        <div className="mine">
          <h2>Swaps on this device</h2>
          {mine.map((o) => (
            <Link key={o.id} href={`/order/${o.id}`} className="mine-row spot">
              <PairIcons a={o.from} b={o.to} size={24} />
              <span className="mine-pair">
                {amt(o.amountIn)} {o.from} → {amt(o.amountOut)} {o.to}
              </span>
              <code>{o.id}</code>
              <Icon name="chev" size={16} />
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
