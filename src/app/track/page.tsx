import type { Metadata } from "next";
import TrackForm from "./TrackForm";

export const metadata: Metadata = { title: "Track order", description: "Check the status of your clonx swap with your order ID." };

export default function Page() {
  return (
    <section className="order wrap track">
      <h1 data-reveal>
        Track your swap<span className="pink">.</span>
      </h1>
      <p className="lead" data-reveal>Enter the order ID from your swap page. No login — the ID is all you need.</p>
      <TrackForm />
    </section>
  );
}
