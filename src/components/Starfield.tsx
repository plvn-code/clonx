"use client";
import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; s: number; p: number; d: number; tint: number };
type Comet = { x: number; y: number; vx: number; vy: number; life: number; max: number; len: number; hue: string };

const TINTS = ["255,255,255", "255,190,235", "200,170,255"];
const COMET = ["255,79,184", "170,110,255", "255,255,255"];

/** Fixed full-screen canvas: tiny twinkling stars with a slight scroll parallax and an occasional pink/violet comet. */
export default function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, stars: Star[] = [], comets: Comet[] = [], nextComet = 0, scrollY = window.scrollY;

    const seed = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(260, (w * h) / 6500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() < 0.9 ? Math.random() * 0.9 + 0.25 : Math.random() * 1.1 + 1,
        a: Math.random() * 0.6 + 0.2,
        s: Math.random() * 1.6 + 0.4,
        p: Math.random() * Math.PI * 2,
        d: Math.random() * 0.25 + 0.03,
        tint: Math.random() < 0.8 ? 0 : Math.random() < 0.5 ? 1 : 2,
      }));
    };

    const spawn = (t: number) => {
      const fromRight = Math.random() < 0.7;
      const speed = 7 + Math.random() * 5;
      const ang = (fromRight ? 155 : 25) * (Math.PI / 180) + (Math.random() - 0.5) * 0.25;
      comets.push({
        x: fromRight ? w * (0.45 + Math.random() * 0.6) : w * Math.random() * 0.5,
        y: -20 + Math.random() * h * 0.35,
        vx: Math.cos(ang) * speed,
        vy: Math.abs(Math.sin(ang)) * speed,
        life: 0,
        max: 60 + Math.random() * 40,
        len: 90 + Math.random() * 110,
        hue: COMET[Math.floor(Math.random() * COMET.length)],
      });
      nextComet = t + 3500 + Math.random() * 6000;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const sy = scrollY;
      for (const s of stars) {
        const tw = still ? 1 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.s + s.p);
        let y = (s.y - sy * s.d) % h;
        if (y < 0) y += h;
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = `rgb(${TINTS[s.tint]})`;
        ctx.beginPath();
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.3 && tw > 0.85) {
          ctx.globalAlpha = s.a * (tw - 0.85) * 4;
          ctx.fillRect(s.x - s.r * 3, y - 0.25, s.r * 6, 0.5);
          ctx.fillRect(s.x - 0.25, y - s.r * 3, 0.5, s.r * 6);
        }
      }
      ctx.globalAlpha = 1;
      if (still) return;
      if (t > nextComet && document.visibilityState === "visible") spawn(t);
      comets = comets.filter((c) => c.life < c.max);
      for (const c of comets) {
        c.life++;
        c.x += c.vx;
        c.y += c.vy;
        const fade = Math.sin((c.life / c.max) * Math.PI);
        const sp = Math.hypot(c.vx, c.vy);
        const tx = c.x - (c.vx / sp) * c.len;
        const ty = c.y - (c.vy / sp) * c.len;
        const g = ctx.createLinearGradient(c.x, c.y, tx, ty);
        g.addColorStop(0, `rgba(${c.hue},${0.9 * fade})`);
        g.addColorStop(1, `rgba(${c.hue},0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${fade})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };

    seed();
    nextComet = performance.now() + 1200;
    if (still) draw(0);
    else raf = requestAnimationFrame(loop);

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        // mobile URL bar resizes height only — keep the stars, just refit
        if (Math.abs(window.innerWidth - w) < 2 && Math.abs(window.innerHeight - h) < 120) return;
        seed();
        if (still) draw(0);
      }, 150);
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      if (still) draw(0);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden />;
}
