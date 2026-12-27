import { GhostMark, Icon } from "./Brand";

function PrivacyScreen({ back = false }: { back?: boolean }) {
  return (
    <div className="ph-screen priv">
      <div className="ph-hero">
        <span className="ph-orb">
          <GhostMark size={back ? 20 : 24} />
        </span>
      </div>
      <div className="ph-sheet">
        <i className="bar w70 light" />
        <i className="bar w90" />
        <div className="ph-tiles">
          <i />
          <i />
          <i />
        </div>
        <i className="ph-btn" />
      </div>
    </div>
  );
}

function SpeedScreen() {
  return (
    <div className="ph-screen speed">
      <div className="ph-top">
        <span className="ph-ava">
          <Icon name="bolt" size={13} />
        </span>
        <i className="bar w60" />
      </div>
      <i className="ph-rule" />
      <ul className="ph-steps">
        {[0, 1, 2, 3].map((k) => (
          <li key={k} style={{ ["--k" as string]: k }}>
            <span className="ph-check">
              <Icon name="check" size={10} />
            </span>
            <i className={`bar ${k % 2 ? "w50" : "w70"}`} />
          </li>
        ))}
      </ul>
      <div className="ph-timer">
        <i />
      </div>
      <div className="ph-grid">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

/** Two feature cards with tilted phone mock-ups: privacy and speed. */
export default function Showcase() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal>
          <h2>Private. And fast.</h2>
          <p>The two things a swap should be — and nothing else.</p>
        </div>
        <div className="show">
          <article className="show-card violet" data-reveal>
            <div className="show-stage" aria-hidden>
              <div className="show-glow" />
              <div className="phone back">
                <PrivacyScreen back />
              </div>
              <div className="phone front">
                <PrivacyScreen />
              </div>
            </div>
            <div className="show-copy">
              <h3>Private by design</h3>
              <p>No account, no email, no logs. Your coins move — your identity stays out of it.</p>
            </div>
          </article>
          <article className="show-card blue" data-reveal style={{ ["--d" as string]: "100ms" }}>
            <div className="show-stage" aria-hidden>
              <div className="show-glow" />
              <div className="phone back">
                <SpeedScreen />
              </div>
              <div className="phone front">
                <SpeedScreen />
              </div>
            </div>
            <div className="show-copy">
              <h3>Done in 2–15 minutes</h3>
              <p>Most swaps land before your coffee cools. Fast networks like Solana, Tron or TON take about two minutes.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
