import type { ReactNode } from "react";

export default function Legal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <section className="legal wrap">
      <h1>
        {title}
        <span className="pink">.</span>
      </h1>
      <p className="legal-upd">Last updated {updated}</p>
      <div className="legal-body">{children}</div>
    </section>
  );
}
