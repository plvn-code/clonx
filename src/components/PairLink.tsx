"use client";
import type { ReactNode } from "react";
import { PAIR_EVENT, type PairEvent } from "./Widget";

/** Prefills the exchange widget with a pair and scrolls up to it. */
export default function PairLink({ pair, className, children, label }: { pair: PairEvent; className?: string; children: ReactNode; label?: string }) {
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<PairEvent>(PAIR_EVENT, { detail: pair }));
        document.getElementById("swap")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </button>
  );
}
