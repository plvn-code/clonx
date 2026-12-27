import { coin } from "@/lib/coins";

/** Outline alien head with blinking eyes and a tiny comet on an orbit. */
export function AlienMark({ size = 36, id = "am" }: { size?: number; id?: string }) {
  return (
    <svg className="alien" width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4fb8" />
          <stop offset="1" stopColor="#9a5cff" />
        </linearGradient>
        <radialGradient id={`${id}-e`} cx="0.35" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffd1ef" />
          <stop offset="0.35" stopColor="#ff4fb8" />
          <stop offset="1" stopColor="#7b3dff" />
        </radialGradient>
      </defs>
      <ellipse className="alien-orbit" cx="24" cy="25" rx="22" ry="7.5" transform="rotate(-18 24 25)" fill="none" stroke={`url(#${id}-g)`} strokeWidth="0.8" strokeDasharray="1.5 2.5" opacity="0.55" />
      <path
        className="alien-head"
        d="M24 5.5c9.6 0 16 6.6 16 15.4 0 9.2-8.4 17.6-16 21.6-7.6-4-16-12.4-16-21.6C8 12.1 14.4 5.5 24 5.5Z"
        fill="rgba(12,11,16,.85)"
        stroke={`url(#${id}-g)`}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g className="alien-eyes">
        <path d="M12.6 21.2c.4-3.6 4.6-4.9 8.2-3 1 3.6-1.8 7.6-5.6 7.2-1.9-.3-2.8-2.3-2.6-4.2Z" fill={`url(#${id}-e)`} />
        <path d="M35.4 21.2c-.4-3.6-4.6-4.9-8.2-3-1 3.6 1.8 7.6 5.6 7.2 1.9-.3 2.8-2.3 2.6-4.2Z" fill={`url(#${id}-e)`} />
        <circle cx="15.4" cy="20.6" r="1" fill="#fff" opacity=".9" />
        <circle cx="32.6" cy="20.6" r="1" fill="#fff" opacity=".9" />
      </g>
      <path d="M22 33.2q2 1 4 0" fill="none" stroke={`url(#${id}-g)`} strokeWidth="1.4" strokeLinecap="round" />
      <circle className="alien-comet" r="1.6" fill="#fff">
        <animateMotion dur="6s" repeatCount="indefinite" path="M3.08 31.8a22 7.5 -18 1 0 41.84 -13.6a22 7.5 -18 1 0 -41.84 13.6" />
      </circle>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <AlienMark />
      <span className="logo-word">
        clon<b>x</b>
      </span>
    </span>
  );
}

export function CoinIcon({ sym, size = 28 }: { sym: string; size?: number }) {
  const c = coin(sym);
  return (
    <img
      className="coin-ic"
      src={`/coins/${c.sym.toLowerCase()}.png`}
      width={size}
      height={size}
      alt=""
      loading="lazy"
      decoding="async"
      style={{ ["--c" as string]: c.color }}
    />
  );
}

/** Two overlapping coin icons for a pair. */
export function PairIcons({ a, b, size = 28 }: { a: string; b: string; size?: number }) {
  return (
    <span className="pair-ic" style={{ ["--s" as string]: `${size}px` }}>
      <CoinIcon sym={a} size={size} />
      <CoinIcon sym={b} size={size} />
    </span>
  );
}

type IconName = "swap" | "lock" | "unlock" | "chev" | "search" | "close" | "paste" | "check" | "copy" | "arrow" | "info" | "shield" | "eye-off" | "bolt" | "ghost" | "coins" | "clock" | "tg" | "plus" | "alert" | "refresh";

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "swap": return <svg {...p}><path d="M7 4v16M7 4 3.5 7.5M7 4l3.5 3.5M17 20V4m0 16-3.5-3.5M17 20l3.5-3.5" /></svg>;
    case "lock": return <svg {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>;
    case "unlock": return <svg {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 7.6-1.7" /></svg>;
    case "chev": return <svg {...p}><path d="m6 9 6 6 6-6" /></svg>;
    case "search": return <svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>;
    case "close": return <svg {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
    case "paste": return <svg {...p}><rect x="6" y="5" width="12" height="16" rx="2.5" /><path d="M9 5V3.8c0-.4.4-.8.8-.8h4.4c.4 0 .8.4.8.8V5M9.5 11h5M9.5 15h3" /></svg>;
    case "check": return <svg {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
    case "copy": return <svg {...p}><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></svg>;
    case "arrow": return <svg {...p}><path d="M5 12h14m-5-5 5 5-5 5" /></svg>;
    case "info": return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5M12 7.6v.1" /></svg>;
    case "shield": return <svg {...p}><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m9 12 2.2 2.2L15.5 10" /></svg>;
    case "eye-off": return <svg {...p}><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3.1 3.9M6.6 6.6C4 8.3 2.5 12 2.5 12S6 19 12 19c1.8 0 3.4-.6 4.7-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2" /></svg>;
    case "bolt": return <svg {...p}><path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12l1-8Z" /></svg>;
    case "ghost": return <svg {...p}><path d="M5 20V11a7 7 0 0 1 14 0v9l-2.3-1.6L14.3 20 12 18.4 9.7 20l-2.4-1.6L5 20Z" /><path d="M9.5 11v.5M14.5 11v.5" /></svg>;
    case "coins": return <svg {...p}><ellipse cx="9" cy="7" rx="5.5" ry="2.5" /><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5M3.5 11v4c0 1.4 2.5 2.5 5.5 2.5" /><ellipse cx="15.5" cy="13.5" rx="5" ry="2.3" /><path d="M10.5 13.5v3.8c0 1.3 2.2 2.3 5 2.3s5-1 5-2.3v-3.8" /></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
    case "tg": return <svg {...p}><path d="M21 4.5 3 11.4l5.6 2.1L18 7.2l-7.4 7.5.2 5.3 3.1-3.4 4.3 3.2L21 4.5Z" /></svg>;
    case "plus": return <svg {...p}><path d="M12 5v14M5 12h14" /></svg>;
    case "alert": return <svg {...p}><path d="M12 3.5 2.5 20h19L12 3.5Z" /><path d="M12 10v4.5M12 17.3v.1" /></svg>;
    case "refresh": return <svg {...p}><path d="M20 11a8 8 0 0 0-14.3-4.6L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0 0 14.3 4.6l1.7-2.1M20 20v-4.5h-4.5" /></svg>;
  }
}
