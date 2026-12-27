"use client";
import { useCallback, useMemo, useState } from "react";
import { coin, network } from "./coins";
import { quote } from "./quote";
import { parseNum } from "./format";
import { useRates } from "./useRates";
import type { RateMode } from "./types";

export { DEFAULT_SWAP, cleanNum, exchangeHref, nice, plain, type SwapInit } from "./swapUtil";
import { DEFAULT_SWAP, cleanNum, nice, plain, type SwapInit } from "./swapUtil";

/** Shared swap state: pair, networks, rate mode, typed side and the live quote. */
export function useSwap(init: SwapInit = DEFAULT_SWAP) {
  const rates = useRates();
  const [from, setFrom] = useState(init.from);
  const [fromNet, setFromNet] = useState(init.fromNet);
  const [to, setTo] = useState(init.to);
  const [toNet, setToNet] = useState(init.toNet);
  const [mode, setModeRaw] = useState<RateMode>(init.mode);
  const [side, setSide] = useState<"send" | "get">("send");
  const [value, setValue] = useState(init.amount);
  const [turn, setTurn] = useState(0);

  const fNet = network(from, fromNet);
  const tNet = network(to, toNet);
  const price = useCallback((s: string) => rates.prices[s] ?? coin(s).price, [rates.prices]);
  const q = quote(rates, from, to, tNet, parseNum(value), side, mode);

  const offers = useMemo(() => {
    const base = side === "send" ? parseNum(value) : q.amountIn;
    return {
      float: quote(rates, from, to, tNet, base, "send", "float"),
      fixed: quote(rates, from, to, tNet, base, "send", "fixed"),
    };
  }, [rates, from, to, tNet, value, side, q.amountIn]);

  const sendStr = side === "send" ? value : plain(q.amountIn);
  const getStr = side === "get" ? value : plain(q.out);

  const setMode = (m: RateMode) => {
    if (m === mode) return;
    // the receive amount is typed only on a fixed rate
    if (m === "float" && side === "get") {
      setSide("send");
      setValue(plain(q.amountIn));
    }
    setModeRaw(m);
  };

  const typeSend = (s: string) => {
    setSide("send");
    setValue(cleanNum(s));
  };
  const typeGet = (s: string) => {
    setSide("get");
    setValue(cleanNum(s));
  };
  const setSendAmount = (n: number) => {
    setSide("send");
    setValue(plain(n));
  };

  const flip = () => {
    setTurn((t) => t + 1);
    setFrom(to);
    setFromNet(toNet);
    setTo(from);
    setToNet(fromNet);
    setSide("send");
    setValue(plain(q.out > 0 ? q.out : nice(300, price(to))));
  };

  /** Pick a coin for one side; picking the other side's coin swaps them. */
  const pick = (which: "from" | "to", sym: string, net: string) => {
    if (which === "from") {
      if (sym === to && net === toNet) {
        setTo(from);
        setToNet(fromNet);
      }
      if (sym !== from) setSendAmount(nice(300, price(sym)));
      setFrom(sym);
      setFromNet(net);
    } else {
      if (sym === from && net === fromNet) {
        setFrom(to);
        setFromNet(toNet);
      }
      setTo(sym);
      setToNet(net);
    }
  };

  return { from, fromNet, to, toNet, fNet, tNet, mode, setMode, side, value, sendStr, getStr, q, offers, typeSend, typeGet, setSendAmount, flip, pick, turn, price, rates };
}

export type Swap = ReturnType<typeof useSwap>;
