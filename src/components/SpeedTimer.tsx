"use client";
import { useEffect, useState } from "react";

const LOOP = 4400;
const RUN = 0.7; // share of the loop the timer runs (matches the CSS step / bar animations)
const TARGET = 134; // 2:14

/** Fast-forwarded swap timer: counts up to 2:14, holds, repeats. */
export default function SpeedTimer() {
  const [sec, setSec] = useState(TARGET);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, ((t - t0) % LOOP) / (LOOP * RUN));
      setSec(Math.round(p * TARGET));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span className="ph-clock">
      {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, "0")}
    </span>
  );
}
