import type { AddrKind } from "./coins";

const B58 = "1-9A-HJ-NP-Za-km-z";

const ADDR: Record<AddrKind, RegExp> = {
  btc: new RegExp(`^(bc1[a-z0-9]{25,62}|[13][${B58}]{25,34})$`),
  ln: /^(lnbc[a-z0-9]{20,}|[^@\s]+@[^@\s]+\.[a-z]{2,})$/i,
  ltc: new RegExp(`^(ltc1[a-z0-9]{25,62}|[LM3][${B58}]{26,33})$`),
  evm: /^0x[a-fA-F0-9]{40}$/,
  trx: new RegExp(`^T[${B58}]{33}$`),
  sol: new RegExp(`^[${B58}]{32,44}$`),
  ton: /^(UQ|EQ|kQ|0Q)[A-Za-z0-9_-]{46}$|^-?[01]:[a-fA-F0-9]{64}$/,
  xrp: new RegExp(`^r[${B58}]{24,34}$`),
  doge: new RegExp(`^[DA9][${B58}]{25,34}$`),
  xmr: new RegExp(`^[48][${B58}]{94,105}$`),
  ada: /^addr1[a-z0-9]{50,110}$/,
  dot: new RegExp(`^1[${B58}]{45,47}$`),
  xlm: /^G[A-Z2-7]{55}$/,
  near: /^([a-f0-9]{64}|[a-z0-9_.-]{2,59}\.near)$/,
  apt: /^0x[a-fA-F0-9]{1,64}$/,
  atom: /^cosmos1[a-z0-9]{38}$/,
  bch: /^(bitcoincash:)?[qp][a-z0-9]{41}$/,
  zec: new RegExp(`^t[13][${B58}]{33}$`),
  dash: new RegExp(`^X[${B58}]{33}$`),
};

export const validAddress = (kind: AddrKind, s: string) => ADDR[kind].test(s.trim());

/** A short human hint of what an address on this network looks like. */
export const ADDR_HINT: Record<AddrKind, string> = {
  btc: "bc1… or 1… / 3…", ln: "lnbc… invoice or name@wallet", ltc: "ltc1… or L… / M…", evm: "0x… (42 chars)", trx: "T… (34 chars)",
  sol: "Base58, 32–44 chars", ton: "UQ… / EQ…", xrp: "r…", doge: "D…", xmr: "4… or 8… (95 chars)", ada: "addr1…", dot: "1…",
  xlm: "G… (56 chars)", near: "name.near or 64-hex", apt: "0x…", atom: "cosmos1…", bch: "q… / bitcoincash:q…", zec: "t1… / t3…", dash: "X…",
};
