import { CoinIcon, GhostMark, Icon } from "./Brand";
import SpeedTimer from "./SpeedTimer";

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

const STEPS = ["Deposit received", "Confirmed", "Swapping", "Sent to wallet"];

function SpeedScreen({ live = false }: { live?: boolean }) {
  return (
    <div className="ph-screen speed">
      <div className="ph-pair">
        <CoinIcon sym="BTC" size={24} />
        <span className="ph-route">
          <i />
        </span>
        <CoinIcon sym="XMR" size={24} />
      </div>
      <div className="ph-clock-wrap">
        {live ? <SpeedTimer /> : <span className="ph-clock">2:14</span>}
        <small>swap time</small>
      </div>
      <ul className="ph-steps">
        {STEPS.map((t, k) => (
          <li key={t} style={{ ["--k" as string]: k }}>
            <span className="ph-check">
              <Icon name="check" size={10} />
            </span>
            <span className="ph-step-t">{t}</span>
          </li>
        ))}
      </ul>
      <div className="ph-timer">
        <i />
      </div>
      <div className="ph-done">
        <Icon name="bolt" size={12} /> Completed
      </div>
    </div>
  );
}

const ORBIT = ["BTC", "ETH", "USDT", "SOL", "XMR", "LTC"];
const STARS = [
  [8, 14, 0], [22, 70, 1.2], [36, 22, 0.6], [64, 12, 2], [80, 30, 0.3], [90, 76, 1.6], [12, 88, 2.4], [55, 90, 0.9], [72, 58, 1.9], [30, 48, 2.8],
];

function SpeedStage() {
  return (
    <div className="show-stage" aria-hidden>
      <div className="show-glow" />
      {STARS.map(([x, y, d], i) => (
        <i key={i} className="st-star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
      ))}
      <i className="st-comet" />
      <div className="orbit">
        <svg className="orbit-ring" viewBox="0 0 460 160">
          <ellipse cx="230" cy="80" rx="230" ry="70" transform="rotate(-14 230 80)" />
        </svg>
        {ORBIT.map((c, k) => (
          <span key={c} className="orbit-coin" style={{ animationDelay: `${(-k * 16) / ORBIT.length}s` }}>
            <CoinIcon sym={c} size={30} />
          </span>
        ))}
      </div>
      <div className="phone back">
        <SpeedScreen />
      </div>
      <div className="phone front">
        <SpeedScreen live />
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
          <article className="show-card violet speedc" data-reveal style={{ ["--d" as string]: "100ms" }}>
            <SpeedStage />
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
