import Link from "next/link";
import { AlienMark, Icon } from "@/components/Brand";

export default function NotFound() {
  return (
    <section className="order wrap order-none">
      <AlienMark size={110} id="nf" />
      <h1>Lost in space<span className="pink">.</span></h1>
      <p>This page drifted out of orbit. Let&apos;s get you back to the exchange.</p>
      <Link href="/" className="btn-grad">Back to clonx <Icon name="arrow" /></Link>
    </section>
  );
}
