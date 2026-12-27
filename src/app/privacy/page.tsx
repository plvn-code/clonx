import type { Metadata } from "next";
import Legal from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy" };

export default function Page() {
  return (
    <Legal title="Privacy" updated="27 December 2026">
      <h2>What we don&apos;t collect</h2>
      <p>No accounts, names, emails, phone numbers, identity documents or selfies. We do not use advertising trackers or analytics cookies.</p>
      <h2>What a swap needs</h2>
      <p>To complete an order we process the coins, amounts, your receiving address, an optional memo and an optional refund address. These are stored only as long as needed to finish the swap and handle a support request.</p>
      <h2>Your order history</h2>
      <p>The list of your swaps is kept in your own browser (local storage), not on our servers. Clearing your browser data removes it — save your order ID if you may need support.</p>
      <h2>Network data</h2>
      <p>We do not link IP addresses to orders. Our hosting provider may keep short-lived technical logs for security, without order details.</p>
      <h2>Contact</h2>
      <p>Questions about privacy: write to support on Telegram. We will never ask for your seed phrase or private keys.</p>
    </Legal>
  );
}
