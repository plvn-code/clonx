import { REVIEWS } from "@/lib/reviews";
import { SITE } from "@/lib/site";
import { Icon } from "./Brand";

/** Customer reviews — rendered only when real reviews exist in lib/reviews.ts. */
export default function Reviews() {
  if (REVIEWS.length === 0) return null;
  const avg = REVIEWS.reduce((a, r) => a + r.stars, 0) / REVIEWS.length;
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head row" data-reveal>
          <h2>What people say</h2>
          {SITE.trustpilot && (
            <a className="tp-link" href={SITE.trustpilot} target="_blank" rel="noopener noreferrer">
              {avg.toFixed(1)} / 5 · {REVIEWS.length} reviews on Trustpilot <Icon name="arrow" size={15} />
            </a>
          )}
        </div>
        <div className="reviews">
          {REVIEWS.map((r) => (
            <article key={r.name + r.date} className="review" data-reveal>
              <span className="stars" aria-label={`${r.stars} out of 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <i key={i} className={i < r.stars ? "on" : ""} />
                ))}
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <footer>
                <b>{r.name}</b>
                <span>{r.date}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
