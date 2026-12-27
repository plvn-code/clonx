/**
 * Coins clonx swaps. `cg` = CoinGecko id for live prices; `price`/`change` = fallback snapshot (2026-12-27).
 * Icons live in /public/coins/<sym lowercase>.png (64 px, from CoinGecko).
 */

export type AddrKind =
  | "btc" | "evm" | "trx" | "sol" | "ton" | "xrp" | "doge" | "ltc" | "xmr" | "ada" | "dot"
  | "xlm" | "near" | "apt" | "atom" | "bch" | "ln" | "zec" | "dash";

export type Network = {
  id: string;
  name: string;
  /** Short tag shown next to the ticker. */
  tag: string;
  /** Network fee taken from the payout, USD equivalent. */
  feeUsd: number;
  confirms: number;
  addr: AddrKind;
  /** Payout needs a memo / destination tag for exchange wallets. */
  memo?: string;
};

export type Coin = {
  sym: string;
  name: string;
  cg: string;
  color: string;
  networks: Network[];
  price: number;
  change: number;
  popular?: boolean;
  stable?: boolean;
  /** Privacy coin — shown with a badge. */
  privacy?: boolean;
};

const n = (id: string, name: string, tag: string, feeUsd: number, confirms: number, addr: AddrKind, memo?: string): Network => ({ id, name, tag, feeUsd, confirms, addr, memo });

const ERC20 = n("erc20", "Ethereum (ERC-20)", "ERC20", 2.5, 12, "evm");
const BEP20 = n("bep20", "BNB Smart Chain (BEP-20)", "BEP20", 0.2, 15, "evm");
const TRC20 = n("trc20", "Tron (TRC-20)", "TRC20", 1, 20, "trx");
const SOL = n("sol", "Solana", "SOL", 0.05, 1, "sol");
const TON = n("ton", "TON", "TON", 0.05, 1, "ton", "Memo");
const ARB = n("arb", "Arbitrum One", "ARB", 0.15, 20, "evm");
const BASE = n("base", "Base", "BASE", 0.1, 20, "evm");
const POLY = n("polygon", "Polygon PoS", "POL", 0.05, 64, "evm");
const OP = n("op", "Optimism", "OP", 0.1, 20, "evm");

export const COINS: Coin[] = [
  { sym: "BTC", name: "Bitcoin", cg: "bitcoin", color: "#f7931a", popular: true, price: 49258, change: -1.48,
    networks: [n("btc", "Bitcoin", "BTC", 1.5, 2, "btc"), n("ln", "Lightning", "LN", 0.05, 1, "ln")] },
  { sym: "ETH", name: "Ethereum", cg: "ethereum", color: "#8c8cff", popular: true, price: 1579.4, change: -0.69,
    networks: [{ ...ERC20, name: "Ethereum", tag: "ETH" }, ARB, BASE, OP] },
  { sym: "USDT", name: "Tether", cg: "tether", color: "#26a17b", popular: true, stable: true, price: 0.9993, change: -0.02,
    networks: [TRC20, ERC20, BEP20, TON, SOL, ARB, POLY] },
  { sym: "XMR", name: "Monero", cg: "monero", color: "#ff6600", popular: true, privacy: true, price: 386.11, change: -7.15,
    networks: [n("xmr", "Monero", "XMR", 0.1, 10, "xmr")] },
  { sym: "USDC", name: "USD Coin", cg: "usd-coin", color: "#2775ca", popular: true, stable: true, price: 0.9997, change: -0.02,
    networks: [ERC20, SOL, BASE, ARB, POLY, BEP20] },
  { sym: "SOL", name: "Solana", cg: "solana", color: "#14f195", popular: true, price: 59.82, change: -2.59, networks: [SOL] },
  { sym: "LTC", name: "Litecoin", cg: "litecoin", color: "#bfbbbb", popular: true, price: 42, change: -0.62,
    networks: [n("ltc", "Litecoin", "LTC", 0.05, 6, "ltc")] },
  { sym: "TRX", name: "Tron", cg: "tron", color: "#ff060a", popular: true, price: 0.2865, change: 0.12, networks: [{ ...TRC20, name: "Tron", tag: "TRX", feeUsd: 0.5 }] },
  { sym: "GRAM", name: "Gram (ex-Toncoin)", cg: "the-open-network", color: "#0098ea", popular: true, price: 0.7219, change: -1.4, networks: [TON] },
  { sym: "BNB", name: "BNB", cg: "binancecoin", color: "#f3ba2f", price: 466.74, change: -0.07, networks: [{ ...BEP20, name: "BNB Smart Chain", tag: "BSC" }] },
  { sym: "XRP", name: "XRP", cg: "ripple", color: "#9aa6b8", popular: true, price: 0.8023, change: -2,
    networks: [n("xrp", "XRP Ledger", "XRP", 0.02, 1, "xrp", "Destination tag")] },
  { sym: "ZEC", name: "Zcash", cg: "zcash", color: "#ecb244", privacy: true, price: 800.62, change: -2.08,
    networks: [n("zec", "Zcash (transparent)", "ZEC", 0.05, 10, "zec")] },
  { sym: "DASH", name: "Dash", cg: "dash", color: "#008ce7", privacy: true, price: 29.78, change: -2.8,
    networks: [n("dash", "Dash", "DASH", 0.02, 6, "dash")] },
  { sym: "DOGE", name: "Dogecoin", cg: "dogecoin", color: "#c2a633", price: 0.04864, change: -3.15,
    networks: [n("doge", "Dogecoin", "DOGE", 0.1, 20, "doge")] },
  { sym: "ADA", name: "Cardano", cg: "cardano", color: "#3468d1", price: 0.1266, change: -3.25, networks: [n("ada", "Cardano", "ADA", 0.2, 15, "ada")] },
  { sym: "DOT", name: "Polkadot", cg: "polkadot", color: "#e6007a", price: 0.5382, change: -3.8, networks: [n("dot", "Polkadot", "DOT", 0.1, 1, "dot")] },
  { sym: "AVAX", name: "Avalanche", cg: "avalanche-2", color: "#e84142", price: 5.74, change: -2.96, networks: [n("avaxc", "Avalanche C-Chain", "AVAXC", 0.1, 1, "evm")] },
  { sym: "LINK", name: "Chainlink", cg: "chainlink", color: "#2a5ada", price: 7.79, change: -1.99, networks: [ERC20, BEP20, ARB] },
  { sym: "BCH", name: "Bitcoin Cash", cg: "bitcoin-cash", color: "#8dc351", price: 184.83, change: -1.67, networks: [n("bch", "Bitcoin Cash", "BCH", 0.02, 6, "bch")] },
  { sym: "XLM", name: "Stellar", cg: "stellar", color: "#7d8ca3", price: 0.1155, change: -2.9, networks: [n("xlm", "Stellar", "XLM", 0.01, 1, "xlm", "Memo")] },
  { sym: "NEAR", name: "NEAR Protocol", cg: "near", color: "#00ec97", price: 2.24, change: -1.36, networks: [n("near", "NEAR", "NEAR", 0.02, 1, "near")] },
  { sym: "SUI", name: "Sui", cg: "sui", color: "#4da2ff", price: 0.5658, change: -3.99, networks: [n("sui", "Sui", "SUI", 0.02, 1, "apt")] },
  { sym: "APT", name: "Aptos", cg: "aptos", color: "#2ed8a7", price: 0.3437, change: -2.78, networks: [n("apt", "Aptos", "APT", 0.02, 1, "apt")] },
  { sym: "ARB", name: "Arbitrum", cg: "arbitrum", color: "#28a0f0", price: 0.1045, change: -4.13, networks: [ARB, ERC20] },
  { sym: "POL", name: "Polygon", cg: "polygon-ecosystem-token", color: "#8247e5", price: 0.05617, change: -1.81, networks: [POLY, ERC20] },
  { sym: "UNI", name: "Uniswap", cg: "uniswap", color: "#ff007a", price: 4.51, change: 0.17, networks: [ERC20, ARB, BASE] },
  { sym: "ATOM", name: "Cosmos", cg: "cosmos", color: "#6f7390", price: 0.9346, change: -2.8, networks: [n("atom", "Cosmos Hub", "ATOM", 0.02, 1, "atom", "Memo")] },
  { sym: "ETC", name: "Ethereum Classic", cg: "ethereum-classic", color: "#34d07f", price: 4.87, change: -2.62, networks: [n("etc", "Ethereum Classic", "ETC", 0.05, 40, "evm")] },
  { sym: "DAI", name: "Dai", cg: "dai", color: "#f5ac37", stable: true, price: 1, change: 0, networks: [ERC20, ARB, BASE, OP, POLY] },
  { sym: "SHIB", name: "Shiba Inu", cg: "shiba-inu", color: "#ffa409", price: 0.00000315, change: -1.87, networks: [ERC20, BEP20] },
  { sym: "PEPE", name: "Pepe", cg: "pepe", color: "#3d9a3b", price: 0.00000383, change: -3.53, networks: [ERC20, BEP20, ARB] },
];

export const COIN_BY_SYM: Record<string, Coin> = Object.fromEntries(COINS.map((c) => [c.sym, c]));

export const coin = (sym: string): Coin => COIN_BY_SYM[sym] ?? COINS[0];

export const network = (sym: string, id: string): Network => {
  const c = coin(sym);
  return c.networks.find((x) => x.id === id) ?? c.networks[0];
};
