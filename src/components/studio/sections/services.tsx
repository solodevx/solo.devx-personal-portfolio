"use client";

import { useEffect, useRef, useState } from "react";
import { Alien } from "../alien";
import { services } from "../data";

type Ctx = CanvasRenderingContext2D;
const LAV = "182,170,240",
  WHITE = "236,233,251",
  GREEN = "34,197,94";

/* Line diagrams for each service, drawn into a 400x400 box (BAM83-style court diagrams) */
const DRAW: ((x: Ctx, t: number, a: number) => void)[] = [
  // Websites: a browser window being laid out, cursor moving through it
  (x, t, a) => {
    x.strokeStyle = `rgba(${LAV},${0.7 * a})`;
    x.strokeRect(50, 70, 300, 260);
    x.beginPath();
    x.moveTo(50, 98);
    x.lineTo(350, 98);
    x.stroke();
    for (let i = 0; i < 3; i++) {
      x.beginPath();
      x.arc(66 + i * 12, 84, 3, 0, 7);
      x.stroke();
    }
    const grow = (k: number) => Math.min(1, Math.max(0, ((t * 0.5) % 3) - k * 0.3));
    x.strokeRect(70, 115, 260 * grow(0), 60);
    x.strokeRect(70, 190, 120, 120 * grow(1));
    x.strokeRect(210, 190, 120, 55 * grow(2));
    x.strokeRect(210, 255, 120, 55 * grow(3));
    const cx = 200 + Math.cos(t * 0.9) * 110,
      cy = 210 + Math.sin(t * 1.3) * 80;
    x.fillStyle = `rgba(${WHITE},${a})`;
    x.beginPath();
    x.arc(cx, cy, 4, 0, 7);
    x.fill();
    x.strokeStyle = `rgba(${GREEN},${0.8 * a})`;
    x.beginPath();
    x.arc(cx, cy, 8 + ((t * 2) % 1) * 12, 0, 7);
    x.stroke();
  },
  // Web apps: dashboard with a live chart and data moving between panels
  (x, t, a) => {
    x.strokeStyle = `rgba(${LAV},${0.7 * a})`;
    x.strokeRect(50, 70, 300, 260);
    x.strokeRect(50, 70, 60, 260);
    for (let i = 0; i < 5; i++) {
      x.beginPath();
      x.moveTo(64, 100 + i * 26);
      x.lineTo(96, 100 + i * 26);
      x.stroke();
    }
    x.strokeRect(125, 85, 210, 120);
    x.beginPath();
    for (let i = 0; i <= 40; i++) {
      const px = 130 + i * 5,
        py = 170 - Math.sin(i * 0.35 + t * 1.6) * 22 - i * 1.1;
      if (i) x.lineTo(px, py);
      else x.moveTo(px, py);
    }
    x.stroke();
    for (let i = 0; i < 3; i++) x.strokeRect(125 + i * 72, 220, 66, 95);
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.4 + i / 6) % 1,
        px = 160 + p * 140,
        py = 270 + Math.sin(p * 6.28) * 18;
      x.fillStyle = `rgba(${i % 2 ? WHITE : GREEN},${a * (1 - Math.abs(p - 0.5) * 1.6)})`;
      x.beginPath();
      x.arc(px, py, 3, 0, 7);
      x.fill();
    }
  },
  // Security: shield with a scanning line and blocked attempts
  (x, t, a) => {
    x.strokeStyle = `rgba(${LAV},${0.7 * a})`;
    x.beginPath();
    x.moveTo(200, 70);
    x.lineTo(310, 110);
    x.quadraticCurveTo(310, 280, 200, 335);
    x.quadraticCurveTo(90, 280, 90, 110);
    x.closePath();
    x.stroke();
    x.strokeRect(170, 185, 60, 50);
    x.beginPath();
    x.arc(200, 185, 20, Math.PI, 0);
    x.stroke();
    const sy = 90 + ((t * 0.5) % 1) * 230;
    x.strokeStyle = `rgba(${GREEN},${0.6 * a})`;
    x.beginPath();
    x.moveTo(100, sy);
    x.lineTo(300, sy);
    x.stroke();
    for (let i = 0; i < 5; i++) {
      const p = (t * 0.35 + i / 5) % 1,
        ang = i * 1.3,
        r = 190 - p * 70;
      const px = 200 + Math.cos(ang) * r,
        py = 200 + Math.sin(ang) * r;
      const hit = p > 0.85;
      x.fillStyle = hit ? `rgba(248,113,113,${a})` : `rgba(${WHITE},${a * 0.8})`;
      x.beginPath();
      x.arc(px, py, hit ? 5 : 3, 0, 7);
      x.fill();
    }
  },
  // AI: small neural network with signals travelling through it
  (x, t, a) => {
    const cols = [3, 5, 5, 2].map((n, c) =>
      Array.from(
        { length: n },
        (_, i) => [80 + c * 80, 200 + (i - (n - 1) / 2) * 52] as [number, number]
      )
    );
    x.strokeStyle = `rgba(${LAV},${0.25 * a})`;
    for (let c = 0; c < 3; c++)
      for (const [x1, y1] of cols[c])
        for (const [x2, y2] of cols[c + 1]) {
          x.beginPath();
          x.moveTo(x1, y1);
          x.lineTo(x2, y2);
          x.stroke();
        }
    cols.flat().forEach(([px, py], i) => {
      x.strokeStyle = `rgba(${LAV},${0.8 * a})`;
      x.fillStyle = "#07060e";
      x.beginPath();
      x.arc(px, py, 9, 0, 7);
      x.fill();
      x.stroke();
      if (Math.sin(t * 2 + i) > 0.6) {
        x.fillStyle = `rgba(${GREEN},${a})`;
        x.beginPath();
        x.arc(px, py, 4, 0, 7);
        x.fill();
      }
    });
    for (let k = 0; k < 8; k++) {
      const p = (t * 0.45 + k / 8) % 1,
        c = Math.min(2, Math.floor(p * 3)),
        q = p * 3 - c;
      const [x1, y1] = cols[c][k % cols[c].length],
        [x2, y2] = cols[c + 1][(k * 3) % cols[c + 1].length];
      x.fillStyle = `rgba(${WHITE},${a})`;
      x.beginPath();
      x.arc(x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, 2.5, 0, 7);
      x.fill();
    }
  },
];

export function Services() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const act = useRef(0);

  // Scroll through the pinned panel: each quarter of the track is one service
  useEffect(() => {
    const onScroll = () => {
      const el = track.current;
      if (!el) return; // the Studio was left; nothing to update
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(0.999, -r.top / (r.height - innerHeight)));
      const i = Math.floor(p * services.length);
      if (i !== act.current) {
        act.current = i;
        setActive(i);
      }
      el.style.setProperty("--p", String(p));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const c = cv.current!,
      x = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0,
      shown = 0,
      fade = 1;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const b = c.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) return;
      const d = Math.min(devicePixelRatio || 1, 2),
        S = c.clientWidth;
      if (c.width !== S * d) {
        c.width = S * d;
        c.height = S * d;
      }
      x.setTransform((S * d) / 400, 0, 0, (S * d) / 400, 0, 0);
      x.clearRect(0, 0, 400, 400);
      if (shown !== act.current) {
        fade -= 0.08;
        if (fade <= 0) {
          shown = act.current;
          fade = 0;
        }
      } else fade = Math.min(1, fade + 0.05);
      x.lineWidth = 1.2;
      DRAW[shown](x, reduce ? 0 : now / 1000, fade);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const s = services[active];

  return (
    <section id="services" className="svc" data-sec="services">
      <header className="sec-head svc-head" data-rv="zoom">
        <p className="kick mono">01 · SERVICES</p>
        <Alien as="h2" text="What I build." />
        <p className="lede">Websites, web apps, security and AI. One developer, start to finish.</p>
      </header>
      <div className="svc-track" ref={track} style={{ height: `${services.length * 100}vh` }}>
        <div className="svc-pin">
          <div className="svc-ghost" aria-hidden="true">
            {active + 1}
          </div>
          <div className="svc-grid">
            <div className="svc-diagram">
              <canvas ref={cv} aria-hidden="true" />
              <div className="svc-legend mono">
                <span>
                  <i className="lg-w" /> YOU
                </span>
                <span>
                  <i className="lg-g" /> LIVE
                </span>
                <span>
                  <i className="lg-l" /> STRUCTURE
                </span>
              </div>
            </div>
            <div className="svc-copy" key={active}>
              <p className="mono svc-n">SERVICE {String(active + 1).padStart(2, "0")} / 04</p>
              <h3>{s.title}</h3>
              <p className="svc-blurb">{s.blurb}</p>
              <ul className="svc-stats">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <a className="svc-cta mono" href="#quote">
                REQUEST A QUOTE →
              </a>
            </div>
          </div>
          <div className="svc-tabs mono">
            {services.map((sv, i) => (
              <span key={sv.title} className={i === active ? "on" : ""}>
                S{i + 1} · {sv.title.toUpperCase()}
              </span>
            ))}
            <i className="svc-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}