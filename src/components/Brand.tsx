import { coin } from "@/lib/coins";

const GHOST = "M655 160C470 160 345 300 330 470C315 640 290 800 240 880C210 930 205 990 250 1015C300 1040 350 1010 380 985C420 955 470 960 500 990C560 1050 600 1080 655 1080C710 1080 750 1050 810 990C840 960 890 955 930 985C960 1010 1010 1040 1055 1015C1095 993 1090 930 1062 876C1015 795 990 640 976 470C962 300 840 160 655 160Z M588 505a53 57 0 1 0-106 0a53 57 0 1 0 106 0ZM823 505a53 57 0 1 0-106 0a53 57 0 1 0 106 0Z";

/** Ghost mark (eyes are cut-outs, so the background shows through). */
export function GhostMark({ size = 30 }: { size?: number }) {
  return (
    <svg className="ghost" width={size} height={size * 1.03} viewBox="200 140 910 950" aria-hidden>
      <path fill="currentColor" fillRule="evenodd" d={GHOST} />
    </svg>
  );
}

/** Ghost + "clonx" wordmark with a tiny star over the x. */
export function Logo() {
  return (
    <span className="logo-wrap">
      <GhostMark />
      <span className="logo">
        clon<span className="logo-x">x</span>
        <svg className="logo-star" width="10" height="10" viewBox="0 0 10 10" aria-hidden>
          <path d="M5 0c.4 2.6 1.4 3.6 5 5-3.6 1.4-4.6 2.4-5 5-.4-2.6-1.4-3.6-5-5 3.6-1.4 4.6-2.4 5-5Z" />
        </svg>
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

type IconName = "headset" | "mail" | "trash" | "star" | "book" | "list" | "swap" | "lock" | "unlock" | "chev" | "search" | "close" | "paste" | "check" | "copy" | "arrow" | "info" | "shield" | "eye-off" | "bolt" | "ghost" | "coins" | "clock" | "tg" | "plus" | "alert" | "refresh";

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "headset": return <svg {...p}><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M19 19c0 1.5-2 2.5-5 2.5" /></svg>;
    case "mail": return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>;
    case "trash": return <svg {...p}><path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13M10 11v5M14 11v5" /></svg>;
    case "star": return <svg {...p}><path d="m12 3 2.7 5.6 6.1.8-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.8L12 3Z" /></svg>;
    case "book": return <svg {...p}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></svg>;
    case "list": return <svg {...p}><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" /></svg>;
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
