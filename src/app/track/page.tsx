import type { Metadata } from "next";
import TrackForm from "./TrackForm";

export const metadata: Metadata = { title: "Track order", description: "Check the status of your clonx swap with your order ID." };

export default function Page() {
  return (
    <section className="page wrap track">
      <h1 className="page-title" data-reveal>
        Track your swap
      </h1>
      <p className="lead" data-reveal>Enter the order ID from your swap page. No login — the ID is all you need.</p>
      <TrackForm />
    </section>
  );
}
