"use client";
import type { RateMode } from "./types";

/** An order lives only in this browser (no accounts, no email) — the link is the receipt. */
export type Order = {
  id: string;
  created: number;
  mode: RateMode;
  from: string;
  fromNet: string;
  to: string;
  toNet: string;
  amountIn: number;
  amountOut: number;
  rate: number;
  address: string;
  memo?: string;
  refund?: string;
  /** Fixed rate: the lock ends here (ms). */
  expires?: number;
};

const KEY = "clonx:orders";

function all(): Record<string, Order> {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Record<string, Order>;
  } catch {
    return {};
  }
}

export function saveOrder(o: Order) {
  try {
    const m = all();
    m[o.id] = o;
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* private mode — the order page will say it can't find it */
  }
}

export function burnOrder(id: string) {
  try {
    const m = all();
    delete m[id];
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    /* nothing stored */
  }
}

export const getOrder = (id: string): Order | null => all()[id.toUpperCase()] ?? null;

export const listOrders = (): Order[] => Object.values(all()).sort((a, b) => b.created - a.created);

const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function newId(): string {
  const b = new Uint8Array(10);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => ALPHA[x % ALPHA.length]).join("");
}
