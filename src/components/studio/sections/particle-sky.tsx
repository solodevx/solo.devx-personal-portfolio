"use client";

import { useEffect, useRef } from "react";

/* Skies for "Request a quote" (the Virgo constellation, drawn like a real star chart)
   and the FAQ (drifting sparks around the astronaut's lantern). Drawn sharp on any screen. */

function glow(
  x: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  rgb: string,
  a: number
) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(cx - r, cy - r, r * 2, r * 2);
}

// Virgo: [RA hours, Dec degrees, magnitude] (real positions)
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

function useCanvas(
  draw: (x: CanvasRenderingContext2D, W: number, H: number, t: number, small: boolean) => void
) {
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

// Faint background stars, fixed so they don't jump between frames
const FIELD = Array.from({ length: 260 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  return { x: r(1), y: r(2), s: r(3) < 0.9 ? 0.6 + r(4) * 0.6 : 1.2 + r(4), tw: r(5) * 6 };
});

const NAMES: Record<string, string> = {
  spica: "SPICA",
  porrima: "PORRIMA",
  vindemiatrix: "VINDEMIATRIX",
  zavijava: "ZAVIJAVA",
};

export function QuoteSky({ burst }: { burst: boolean }) {
  const kick = useRef(0);
  useEffect(() => {
    if (burst) kick.current = performance.now() / 1000;
  }, [burst]);

  const ref = useCanvas((x, W, H, t, small) => {
    // background star field
    for (const st of FIELD) {
      const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 0.8 + st.tw));
      x.fillStyle = `rgba(226,222,245,${a.toFixed(3)})`;
      x.fillRect(st.x * W, st.y * H, st.s, st.s);
    }

    // Virgo, upper left-middle (the astronaut sits bottom right)
    const ox = small ? W * 0.06 : W * 0.34,
      oy = small ? H * 0.03 : H * 0.05,
      sw = small ? W * 0.88 : W * 0.4,
      sh = small ? H * 0.24 : H * 0.42;
    const pos = (k: string) => {
      const [ra, dec] = VIRGO[k];
      return [ox + ((14.9 - ra) / 3.2) * sw, oy + ((12 - dec) / 24) * sh] as const;
    };
    const since = t - kick.current;
    const lit = kick.current && since < 3.5 ? Math.sin((since / 3.5) * Math.PI) : 0;

    // constellation lines: thin and solid, like a star chart
    x.lineWidth = 0.8;
    x.strokeStyle = `rgba(182,170,240,${0.28 + lit * 0.4})`;
    x.beginPath();
    for (const [a, b] of VIRGO_LINES) {
      const [x1, y1] = pos(a),
        [x2, y2] = pos(b);
      // stop the line just short of each star
      const dx = x2 - x1,
        dy = y2 - y1,
        d = Math.hypot(dx, dy) || 1,
        g = Math.min(7, d / 4);
      x.moveTo(x1 + (dx / d) * g, y1 + (dy / d) * g);
      x.lineTo(x2 - (dx / d) * g, y2 - (dy / d) * g);
    }
    x.stroke();

    // stars: size and glow by brightness; Spica is blue-white
    Object.keys(VIRGO).forEach((k, i) => {
      const [sx, sy] = pos(k);
      const m = VIRGO[k][2];
      const r = Math.max(0.9, 3.6 - m * 0.62);
      const tw = 0.82 + 0.18 * Math.sin(t * 1.6 + i * 2.1);
      const rgb = k === "spica" ? "190,210,255" : "246,242,255";
      glow(x, sx, sy, r * (m < 2 ? 9 : 5), rgb, (m < 2 ? 0.5 : 0.28) * tw);
      if (m < 3) {
        // little diffraction spikes on the bright ones
        x.strokeStyle = `rgba(${rgb},${0.35 * tw})`;
        x.lineWidth = 0.7;
        x.beginPath();
        const L = r * (m < 2 ? 7 : 4);
        x.moveTo(sx - L, sy);
        x.lineTo(sx + L, sy);
        x.moveTo(sx, sy - L);
        x.lineTo(sx, sy + L);
        x.stroke();
      }
      x.fillStyle = `rgba(${rgb},${tw})`;
      x.beginPath();
      x.arc(sx, sy, r, 0, 7);
      x.fill();
      if (NAMES[k] && !small) {
        x.fillStyle = "rgba(182,170,240,.5)";
        x.font = "9px ui-monospace, monospace";
        x.fillText(NAMES[k], sx + r + 8, sy + 3);
      }
    });
    const [vx, vy] = pos("delta");
    x.fillStyle = "rgba(236,233,251,.75)";
    x.font = "11px ui-monospace, monospace";
    x.fillText("V I R G O", vx - 20, vy - 26);
  });
  return <canvas ref={ref} className="quote-sky" aria-hidden="true" />;
}

// FAQ: sparks drifting up from the astronaut's lantern
const SPARKS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 91.7 + n * 47.3) * 24634.6345;
    return v - Math.floor(v);
  };
  return {
    a: r(1) * Math.PI * 2,
    sp: 0.04 + r(2) * 0.08,
    off: r(3),
    drift: (r(4) - 0.5) * 2,
    s: 0.8 + r(5) * 1.6,
  };
});

export function FaqSky() {
  const ref = useCanvas((x, W, H, t, small) => {
    // sparks start at the lantern, wherever the picture sits
    const g = document.querySelector(".fa-glow")?.getBoundingClientRect();
    const c = document.querySelector(".faq-sky")?.getBoundingClientRect();
    if (!g || !c) return;
    const lx = g.left + g.width / 2 - c.left,
      ly = g.top + g.height / 2 - c.top;
    void small;
    for (const p of SPARKS) {
      const k = (t * p.sp + p.off) % 1; // 0 → 1 over its life
      const px = lx + Math.cos(p.a) * 40 * k + p.drift * 60 * k + Math.sin(t + p.a) * 6;
      const py = ly - k * H * 0.35 + Math.sin(p.a) * 20 * k;
      const a = (1 - k) * 0.8;
      x.fillStyle = `rgba(255,${Math.round(170 + 60 * (1 - k))},120,${a.toFixed(3)})`;
      x.fillRect(px, py, p.s, p.s);
    }
  });
  return <canvas ref={ref} className="faq-sky" aria-hidden="true" />;
}