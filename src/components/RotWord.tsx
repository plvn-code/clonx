"use client";
import { useEffect, useState } from "react";

/** Cycles through words with a slide-up swap. */
export default function RotWord({ words, ms = 2200 }: { words: string[]; ms?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % words.length), ms);
    return () => clearInterval(t);
  }, [words.length, ms]);
  return (
    <span className="rot" aria-live="off">
      <span className="rot-sizer" aria-hidden>
        {words.reduce((a, b) => (b.length > a.length ? b : a))}
      </span>
      <span key={i} className="rot-word">
        {words[i]}
      </span>
    </span>
  );
}
