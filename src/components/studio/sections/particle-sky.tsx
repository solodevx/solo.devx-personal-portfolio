"use client";

import { useEffect, useRef } from "react";

/* Particle skies for "Request a quote" (Virgo + a particle Mercury, Virgo's ruling planet)
   and the FAQ (a particle solar system). Drawn sharp on any screen. */

type V3 = [number, number, number];
type Ball = { pts: V3[]; tone: number[] };

function ball(n: number, seed: number): Ball {
  const pts: V3[] = [];
  const tone: number[] = [];
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * g;
    const p: V3 = [Math.cos(a) * r, y, Math.sin(a) * r];
    pts.push(p);
    // cheap "craters": a few smooth bumps in brightness
    const v =
      Math.sin(p[0] * 7.1 + seed) * Math.sin(p[1] * 6.3 - seed) * Math.sin(p[2] * 5.7 + seed * 2) +
      0.5 * Math.sin(p[0] * 17 + p[2] * 13 + seed);
    tone.push(0.65 + 0.35 * Math.tanh(v * 2));
  }
  return { pts, tone };
}

function drawBall(
  x: CanvasRenderingContext2D,
  b: Ball,
  cx: number,
  cy: number,
  R: number,
  spin: number,
  tilt: number,
  rgb: string,
  dot: number,
  light: V3 = [-0.55, -0.45, 0.7],
  back = 0.06
) {
  const cs = Math.cos(spin),
    sn = Math.sin(spin),
    ct = Math.cos(tilt),
    st = Math.sin(tilt);
  for (let i = 0; i < b.pts.length; i++) {
    const [px, py, pz] = b.pts[i];
    const x1 = px * cs + pz * sn,
      z1 = -px * sn + pz * cs;
    const y2 = py * ct - z1 * st,
      z2 = py * st + z1 * ct;
    const sx = cx + x1 * R,
      sy = cy + y2 * R;
    if (z2 < 0) {
      if (back <= 0) continue;
      x.fillStyle = `rgba(${rgb},${back})`;
      x.fillRect(sx, sy, dot * 0.8, dot * 0.8);
      continue;
    }
    const l = Math.max(0, x1 * light[0] + y2 * light[1] + z2 * light[2]);
    const a = (0.1 + 0.9 * l) * b.tone[i];
    x.fillStyle = `rgba(${rgb},${a.toFixed(3)})`;
    x.fillRect(sx, sy, dot, dot);
  }
}

function glow(x: CanvasRenderingContext2D, cx: number, cy: number, r: number, rgb: string, a: number) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(cx - r, cy - r, r * 2, r * 2);
}

// Virgo: [RA hours, Dec degrees, magnitude]
const VIRGO: Record<string, [number, number, number]> = {
  spica: [13.42, -11.16, 1.0],
  porrima: [12.69, -1.45, 2.7],
  vindemiatrix: [13.04, 10.96, 2.8],
  zaniah: [12.33, -0.67, 3.9],
  zavijava: [11.84, 1.76, 3.6],
  delta: [12.93, 3.4, 3.4],
  zeta: [13.58, -0.6, 3.4],
  theta: [13.17, -5.54, 4.4],
  iota: [14.27, -6.0, 4.1],
  mu: [14.72, -5.66, 3.9],
  nu: [11.76, 6.53, 4.0],
  omicron: [12.09, 8.73, 4.1],
  tau: [14.03, 1.54, 4.3],
  v109: [14.77, 1.89, 3.7],
};
const VIRGO_LINES = [
  ["nu", "zavijava"],
  ["zavijava", "zaniah"],
  ["zaniah", "porrima"],
  ["porrima", "delta"],
  ["delta", "vindemiatrix"],
  ["porrima", "theta"],
  ["theta", "spica"],
  ["delta", "zeta"],
  ["zeta", "spica"],
  ["zeta", "tau"],
  ["tau", "v109"],
  ["spica", "iota"],
  ["iota", "mu"],
  ["nu", "omicron"],
];

function useCanvas(draw: (x: CanvasRenderingContext2D, W: number, H: number, t: number, small: boolean) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fn = useRef(draw);
  useEffect(() => {
    fn.current = draw;
  });
  useEffect(() => {
    const c = ref.current!;
    const x = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0,
      H = 0,
      raf = 0,
      on = false;
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = W * dpr;
      c.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (now: number) => {
      x.clearRect(0, 0, W, H);
      fn.current(x, W, H, reduce ? 0 : now / 1000, W < 760);
      if (on && !reduce) raf = requestAnimationFrame(frame);
    };
    size();
    const ro = new ResizeObserver(() => {
      size();
      if (!on) frame(performance.now());
    });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);
  return ref;
}

export function QuoteSky({ burst }: { burst: boolean }) {
  const planet = useRef<Ball | null>(null);
  const kick = useRef(0);
  useEffect(() => {
    if (burst) kick.current = performance.now() / 1000;
  }, [burst]);

  const ref = useCanvas((x, W, H, t, small) => {
    if (!planet.current) planet.current = ball(small ? 2200 : 4200, 1.3);

    // Virgo across the upper right
    const ox = small ? W * 0.08 : W * 0.5,
      oy = small ? H * 0.03 : H * 0.04,
      sw = small ? W * 0.84 : W * 0.44,
      sh = small ? H * 0.22 : H * 0.38;
    const pos = (k: string) => {
      const [ra, dec] = VIRGO[k];
      return [ox + ((14.9 - ra) / 3.2) * sw, oy + ((12 - dec) / 24) * sh] as const;
    };
    x.lineWidth = 1;
    x.strokeStyle = "rgba(182,170,240,.32)";
    x.setLineDash([3, 5]);
    x.beginPath();
    for (const [a, b] of VIRGO_LINES) {
      const [x1, y1] = pos(a),
        [x2, y2] = pos(b);
      x.moveTo(x1, y1);
      x.lineTo(x2, y2);
    }
    x.stroke();
    x.setLineDash([]);
    Object.keys(VIRGO).forEach((k, i) => {
      const [sx, sy] = pos(k);
      const m = VIRGO[k][2];
      const r = Math.max(1.2, 4.6 - m * 0.8);
      const tw = 0.75 + 0.25 * Math.sin(t * 1.4 + i * 2.1);
      glow(x, sx, sy, r * 6, "182,170,240", 0.35 * tw);
      x.fillStyle = `rgba(245,243,255,${0.9 * tw})`;
      x.beginPath();
      x.arc(sx, sy, r, 0, 7);
      x.fill();
    });
    const [lx, ly] = pos("spica");
    x.fillStyle = "rgba(182,170,240,.55)";
    x.font = "10px ui-monospace, monospace";
    x.fillText("VIRGO · SPICA", lx + 12, ly + 4);

    // Particle Mercury, half sunk at the right edge
    const R = small ? W * 0.5 : Math.min(W * 0.22, H * 0.3);
    const cx = small ? W * 0.95 : W * 0.86,
      cy = small ? H * 0.97 : H * 0.66;
    const since = t - kick.current;
    const boost = kick.current && since < 3 ? Math.sin((since / 3) * Math.PI) : 0;
    glow(x, cx, cy, R * 1.35, "124,92,255", 0.22 + boost * 0.25);
    drawBall(x, planet.current, cx, cy, R, t * (0.06 + boost * 0.6), 0.32, "214,206,255", small ? 1.4 : 1.6);
    // orbit of dust around it
    for (let i = 0; i < 160; i++) {
      const a = (i / 160) * Math.PI * 2 + t * 0.08;
      const rr = R * (1.28 + 0.04 * Math.sin(i * 7.3));
      const px = cx + Math.cos(a) * rr,
        py = cy + Math.sin(a) * rr * 0.28;
      if (Math.sin(a) < 0 && Math.hypot(px - cx, (py - cy) / 0.28) < R * 1.3 && py < cy) continue;
      x.fillStyle = `rgba(182,170,240,${0.25 + 0.35 * Math.abs(Math.sin(i * 1.7))})`;
      x.fillRect(px, py, 1.4, 1.4);
    }
    // the message beams up when it is sent
    if (boost > 0) {
      for (let i = 0; i < 90; i++) {
        const k = (since * 0.9 + i / 90) % 1;
        const px = cx - R * 0.35 + Math.sin(i * 12.9) * 10;
        const py = cy - R - k * H * 0.9;
        x.fillStyle = `rgba(236,233,251,${(1 - k) * boost})`;
        x.fillRect(px, py, 2, 2);
      }
    }
  });
  return <canvas ref={ref} className="quote-sky" aria-hidden="true" />;
}

const PLANETS = [
  { r: 0.16, size: 4, rgb: "200,190,240", ring: false },
  { r: 0.24, size: 6, rgb: "230,214,255", ring: false },
  { r: 0.33, size: 7, rgb: "170,200,255", ring: false },
  { r: 0.43, size: 5, rgb: "255,190,170", ring: false },
  { r: 0.56, size: 13, rgb: "236,220,200", ring: false },
  { r: 0.7, size: 11, rgb: "240,225,190", ring: true },
  { r: 0.84, size: 8, rgb: "180,220,255", ring: false },
];

export function FaqSky() {
  const balls = useRef<{ sun: Ball; p: Ball[] } | null>(null);
  const ref = useCanvas((x, W, H, t, small) => {
    if (!balls.current) balls.current = { sun: ball(small ? 1600 : 3000, 0.4), p: PLANETS.map((_, i) => ball(220, i)) };
    const B = balls.current;
    const cx = W * (small ? 0.5 : 0.74),
      cy = H * 0.5,
      R = small ? W * 0.95 : W * 0.46,
      tl = -0.18,
      squash = 0.36;

    // orbits as dotted particle rings
    PLANETS.forEach((p, i) => {
      const n = Math.round(120 + p.r * 260);
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + t * 0.01 * (i + 1);
        const ex = Math.cos(a) * p.r * R,
          ey = Math.sin(a) * p.r * R * squash;
        const px = cx + ex * Math.cos(tl) - ey * Math.sin(tl),
          py = cy + ex * Math.sin(tl) + ey * Math.cos(tl);
        x.fillStyle = `rgba(150,130,240,${0.12 + 0.12 * Math.sin(a * 3 + t)})`;
        x.fillRect(px, py, 1.1, 1.1);
      }
    });

    // the sun: a dense ball of particles
    const sr = small ? 46 : 62;
    glow(x, cx, cy, sr * 3.6, "150,110,255", 0.45);
    glow(x, cx, cy, sr * 1.5, "220,200,255", 0.55);
    drawBall(x, B.sun, cx, cy, sr, t * 0.15, 0.2, "246,238,255", 1.7, [0, 0, 1], 0.25);

    PLANETS.forEach((p, i) => {
      const sp = 0.25 / Math.pow(p.r * 4, 1.5);
      const a = i * 1.7 + t * sp;
      const ex = Math.cos(a) * p.r * R,
        ey = Math.sin(a) * p.r * R * squash;
      const px = cx + ex * Math.cos(tl) - ey * Math.sin(tl),
        py = cy + ex * Math.sin(tl) + ey * Math.cos(tl);
      // light comes from the sun
      const dx = cx - px,
        dy = cy - py,
        d = Math.hypot(dx, dy) || 1;
      const L: V3 = [(dx / d) * 0.8, (dy / d) * 0.8, 0.5];
      const s = p.size * (small ? 0.8 : 1.2);
      drawBall(x, B.p[i], px, py, s, t * 0.5, 0.3, p.rgb, 1.2, L, 0.03);
      if (p.ring) {
        for (let k = 0; k < 140; k++) {
          const ra = (k / 140) * Math.PI * 2;
          const rr = s * (1.6 + 0.35 * ((k * 7) % 5) / 5);
          const qx = px + Math.cos(ra) * rr,
            qy = py + Math.sin(ra) * rr * 0.3;
          if (Math.sin(ra) < 0 && Math.abs(qx - px) < s) continue;
          x.fillStyle = "rgba(236,226,200,.55)";
          x.fillRect(qx, qy, 1, 1);
        }
      }
    });
  });
  return <canvas ref={ref} className="faq-sky" aria-hidden="true" />;
}
