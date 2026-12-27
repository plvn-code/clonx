import type { Faq } from "@/lib/faq";

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <span className="faq-plus" aria-hidden />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
