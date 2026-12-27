/**
 * Deposit wallets per `SYM:network`. Empty = demo mode: the order page shows where the address
 * will appear but never displays an address nobody controls. Fill in real wallets before launch
 * (verify every checksum), e.g. "USDT:trc20": "T…".
 */
export const DEPOSIT: Record<string, string> = {};

export const depositAddress = (sym: string, net: string): string | null => DEPOSIT[`${sym}:${net}`] ?? null;
