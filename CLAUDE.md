# clonx — anonymous crypto-to-crypto exchanger

Brief (2026-12-27): crypto→crypto swaps only (no fiat, cards, cash), 1% fee, anonymity/privacy angle, **site copy English only** (talk to the user in Russian). Fixed / floating rate. Mobile-first exchange panel.

**v2 (same day, user feedback):** must NOT look like a swapzone clone. Exchange panel + flow modelled on **swapuz.com** (card "Exchange" with Fixed/Float → /exchange/A-B "1/3 Exchange details" → order "2/3 deposit / 3/3 receive"). Font **Google Sans** (as swapuz, self-hosted `src/fonts/google-sans-latin.woff2`, OFL). Near-black (#09090b) + violet accent (#8b5cf6 / #b39dff), almost no pink. No planets, no alien logo, no UFO. Logo = user-supplied **ghost** (redrawn as SVG path `GHOST` in Brand.tsx, eyes are cut-outs) left of the "clonx" wordmark + tiny star; favicon `src/app/icon.png` / `apple-icon.png` = white ghost on #09090b rounded square. Subtle white starfield only. Separate pages: How it works, Coins, About us (nav; swapuz-like "Who are we?" layout, own copy + art, honest stats only), Support; /faq kept (footer, support links).
User asked for fake "Trustpilot reviews about us" — declined; `src/lib/reviews.ts` (empty) renders a reviews block only with real reviews; `SITE.trustpilot` for the real profile link.

## Live
GitHub **plvn-code/clonx** (public, main) · Vercel project `clonx` on the user's OWN team **plvn1** → **https://clonx-tau.vercel.app** (clonx.vercel.app is taken by someone else). Redeploy: `git push && vercel deploy --prod --yes --scope plvn1`. Fonts are self-hosted on purpose — `next/font/google` failed in the Vercel build.

## Commands
```bash
npm run build && npm start               # production on :3122 (restart AFTER build finishes)
kill $(lsof -ti tcp:3122 -sTCP:LISTEN)
npm run lint && npx tsc --noEmit         # must stay clean
open -a "Google Chrome" http://localhost:3122
```
`node_modules` → symlink to `~/Desktop/nudes/node_modules` (Next 15.5 / React 19).

## Stack
Next.js 15 App Router · React 19 · TS strict · plain CSS (`src/app/globals.css`, tokens in `:root`) · Google Sans via next/font/local + JetBrains Mono for addresses/IDs · no UI libs.

## Fee model (`src/lib/quote.ts`)
- float: 1% service fee, rate set when deposit confirms (payout ≈).
- fixed: 1.5% (1% + 0.5% lock premium), locked 15 min, refund address required, "You get" field editable (reverse quote).
- + payout network fee per network (`coins.ts` feeUsd). Min $20, max $150k.

## Layout
```
src/app/            / (hero + SwapCard, pair chips, ticker, 3 features, "burn receipt" block, reviews if any, explore links)
                    /exchange/[pair] (?a=&m=&fn=&tn=) → ExchangeDetails (step 1/3: amounts, mode, recipient/memo/refund, fees, agree, compare-rates side card)
                    /order/[id] (client, localStorage; 2/3 deposit, 3/3 receive, Burn receipt) · /how-it-works · /coins · /faq · /support · /track · /terms · /privacy · api/rates · 404
src/components/     SwapCard (home widget) · SwapParts (AmountRow, ModeToggle, FlipBtn, SwapPicker, AddrField) · Picker (coin+network sheet)
                    CoinsTable · FaqList · Reviews · RotWord · Market (Ticker, Spark) · Starfield · Brand (Logo, CoinIcon, PairIcons, Icon) · Header · Footer · Effects · CopyBtn · Legal
src/lib/            useSwap (client hook: pair/mode/side/quote) · swapUtil (server-safe helpers: exchangeHref, plain, nice, DEFAULT_SWAP) · coins · rates · useRates · quote · validate · orders (save/get/burn) · deposit · site · faq (FAQ_GROUPS) · reviews
public/coins/       64 px PNG coin icons (from CoinGecko)
```

## Not real yet (demo)
- `src/lib/deposit.ts` is empty → order page says the one-time address appears there and to message support before sending (no address shown). Never show an address nobody controls; verify checksums when adding wallets.
- Orders are stored only in the browser; status stays "Awaiting deposit" (no fake progress).
- Contacts in `site.ts` (@clonx_support, clonx.io) are placeholders.

Playwright: set `document.documentElement.style.scrollBehavior='auto'` and add `data-in` to `[data-reveal]` before screenshots.
