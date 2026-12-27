export type Faq = { q: string; a: string };

export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "General",
    items: [
      { q: "Do I need an account or KYC?", a: "No. clonx has no sign-up, no email and no identity checks. You pick two coins, paste the address where you want to receive, send the deposit — that’s it. Your order link is your receipt." },
      { q: "Do you accept cards, bank transfers or cash?", a: "No. clonx is crypto-to-crypto only. No fiat, no cards, no banks, no cash — nothing that ties a swap to your name." },
      { q: "How long does a swap take?", a: "Most swaps finish in 2–15 minutes. The time depends mainly on the sending network — Solana, Tron or TON land in a couple of minutes, Bitcoin takes a little longer." },
      { q: "Which coins can I swap?", a: "Any listed coin to any other — over 30 coins and tokens across their main networks. See the Coins page for the full list with live prices." },
    ],
  },
  {
    title: "Rates & fees",
    items: [
      { q: "What is the fee?", a: "Our fee is already built into the rate you see — no hidden charges. The amount shown is what you receive after the blockchain fee for sending your payout, which is shown before you confirm." },
      { q: "Fixed or float — which should I pick?", a: "Float gives the best rate: it is set when your deposit is confirmed, so the final amount can move a little with the market. Fixed guarantees the exact payout you see, as long as you send the exact amount within 15 minutes — the rate includes a small premium for that guarantee. Use fixed for volatile coins or when you need a precise amount; float for stablecoins and calm markets." },
      { q: "What happens if I send a different amount on a fixed rate?", a: "The fixed rate only covers the exact amount quoted. If a different amount arrives, or it arrives after the 15-minute window, the swap is processed at the floating rate at that moment, or refunded to your refund address." },
      { q: "What are the minimum and maximum amounts?", a: "The minimum is about $20 worth of the coin you send (plus the payout network fee); the maximum is $150,000 per swap. The exchange form shows the exact range for each coin." },
    ],
  },
  {
    title: "Privacy & safety",
    items: [
      { q: "What data do you keep?", a: "Only what a swap technically needs: the two coins, the amounts and the addresses. No accounts, no emails, no phone numbers, and no IP logs tied to orders." },
      { q: "What does “burn receipt” do?", a: "Your order list lives only in your browser. Burn receipt deletes that order from your device. Keep the order ID somewhere safe first if you might need support." },
      { q: "I sent coins on the wrong network or forgot the memo — what now?", a: "Write to support with your order ID and the transaction hash. Many cases can be recovered manually, but it is not always possible, so always double-check the network and memo before sending." },
      { q: "Will support ever ask for my seed phrase?", a: "Never. We don’t message first and never ask for seed phrases, private keys or passwords. Anyone who does is not clonx." },
    ],
  },
];

export const FAQ = FAQ_GROUPS.flatMap((g) => g.items);
