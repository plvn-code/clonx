import type { ReactNode } from "react";

export default function Legal({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <section className="page wrap legal">
      <h1 className="page-title">{title}</h1>
      <p className="legal-upd">Last updated {updated}</p>
      <div className="legal-body">{children}</div>
    </section>
  );
}
