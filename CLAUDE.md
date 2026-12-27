# clonx — anonymous crypto-to-crypto exchanger

Brief (2026-12-27): crypto→crypto swaps only (no fiat, cards, cash), 1% fee, anonymity/privacy angle, **site copy English only** (talk to the user in Russian). Design based on swapzone.io (main reference; also looked at swapuz, splitnow, pegasusswap): graphite black + pink + violet, small space details (starfield, comets, planets, UFO), alien-head outline logo. Mobile-first exchange panel. Fixed / floating rate.

## Commands
```bash
npm run build && npm start               # production on :3122 (restart AFTER build finishes)
kill $(lsof -ti tcp:3122 -sTCP:LISTEN)
npm run lint && npx tsc --noEmit         # must stay clean
open -a "Google Chrome" http://localhost:3122
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules` (Next 15.5 / React 19).

## Stack
Next.js 15 App Router · React 19 · TS strict · plain CSS (`src/app/globals.css`, tokens in `:root`) · font **Play** (same as swapzone) + JetBrains Mono for addresses/IDs · no UI libs.

## Fee model (`src/lib/quote.ts`)
- float: 1% service fee, rate set when deposit confirms (payout ≈).
- fixed: 1.5% (1% + 0.5% lock premium), locked 15 min, refund address required, "You get" field editable (reverse quote).
- + payout network fee per network (`coins.ts` feeUsd). Min $20, max $150k.

## Layout
```
src/app/            / (hero+Widget, ticker, stats, privacy bento, how, fixed-vs-float, pairs, coins, FAQ, CTA) · /order/[id] (client, localStorage) · /track · /terms · /privacy · api/rates · 404
src/components/     Widget (send/get cards, flip + lock pill, Float/Fixed offer cards, address/memo/refund, CTA) · Picker (coin+network sheet, bottom sheet on phones)
                    Starfield (canvas stars + comets) · Brand (AlienMark logo, CoinIcon, Icon set) · Market (Ticker, CoinGrid) · PairLink (prefill via `clonx:pair` event) · Header · Footer (UFO) · Effects · Counter
src/lib/            coins.ts (31 coins, networks, fallback prices; Toncoin is now GRAM on CoinGecko) · rates.ts (CoinGecko, 60 s) · useRates · quote.ts · validate.ts (address regex per network) · orders.ts (localStorage) · deposit.ts · site.ts · faq.ts
public/coins/       64 px PNG coin icons (from CoinGecko)
```

## Not real yet (demo)
- `src/lib/deposit.ts` is empty → order page shows a blurred "Demo mode — do not send funds" deposit box. Never show an address nobody controls; verify checksums when adding wallets.
- Orders are stored only in the browser; status stays "Awaiting deposit" (no fake progress).
- Contacts in `site.ts` (@clonx_support, clonx.io) are placeholders.

Playwright: set `document.documentElement.style.scrollBehavior='auto'` and add `data-in` to `[data-reveal]` before screenshots.
