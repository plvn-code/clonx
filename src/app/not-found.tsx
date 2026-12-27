import Link from "next/link";
import { Icon } from "@/components/Brand";

export default function NotFound() {
  return (
    <section className="page wrap empty-state">
      <span className="big-404">404</span>
      <h1 className="page-title">Lost in space</h1>
      <p>This page drifted out of orbit. Let&apos;s get you back to the exchange.</p>
      <Link href="/" className="btn-main inline">Back to clonx <Icon name="arrow" size={17} /></Link>
    </section>
  );
}
