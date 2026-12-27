import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { LOCK_MINUTES, MAX_SWAP_USD, MIN_SWAP_USD } from "@/lib/quote";

export const metadata: Metadata = { title: "Terms" };

export default function Page() {
  return (
    <Legal title="Terms of use" updated="27 December 2026">
      <h2>1. The service</h2>
      <p>clonx exchanges one cryptocurrency for another. We do not accept or pay out fiat money, bank cards, bank transfers or cash.</p>
      <h2>2. Fees</h2>
      <p>Our service fee is built into the exchange rate shown before you confirm; a fixed rate includes a small premium for locking the price. The blockchain fee for sending your payout is shown separately. Both are already reflected in the amount you receive — there are no hidden charges.</p>
      <h2>3. Rates</h2>
      <p>A floating rate is set when your deposit receives the required confirmations, so the final amount may differ from the estimate. A fixed rate is guaranteed for {LOCK_MINUTES} minutes from order creation for the exact quoted amount only. A different amount, or a deposit after the window, is processed at the floating rate at that moment or refunded.</p>
      <h2>4. Limits</h2>
      <p>The minimum swap is about ${MIN_SWAP_USD} worth of the coin you send plus the payout network fee; the maximum is ${MAX_SWAP_USD.toLocaleString("en-US")} per order.</p>
      <h2>5. Your responsibility</h2>
      <p>You are responsible for providing a correct receiving address, memo or destination tag, and for sending on the network shown on the order page. Transactions on a blockchain cannot be reversed; funds sent to a wrong address or network may be lost.</p>
      <h2>6. Refusal</h2>
      <p>We may refuse or refund a swap that appears connected to theft, fraud or other illegal activity. Refunds go to the refund address, or back to the sending address where possible.</p>
    </Legal>
  );
}
