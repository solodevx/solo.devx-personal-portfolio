"use client";

import { useEffect, useRef } from "react";

type Kind = "stars" | "moon";

function stars(w: number, h: number, seed: number) {
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: Math.round((w * h) / 2200) }, () => [
    rnd() * w,
    rnd() * h * 0.75,
    rnd() * 0.9 + 0.2,
    rnd(),
  ]);
}

export function StageArt({ kind, seed }: { kind: Kind; seed: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let w = 0,
      h = 0,
      raf = 0,
      on = false;
    let field: number[][] = [];
    const moon = new Image();
    if (kind === "moon") moon.src = "/studio/moon.webp";

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      field = stars(w, h, seed * 977 + 13);
    };

    const glow = (x: number, y: number, r: number, c: string, a: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${c},${a})`);
      g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const [x, y, r, k] of field) {
        ctx.fillStyle = `rgba(255,255,255,${0.15 + 0.35 * Math.abs(Math.sin(t * 0.6 + k * 9))})`;
        ctx.fillRect(x, y, r, r);
      }
      const cx = w / 2;
      ctx.lineCap = "round";

      if (kind === "moon") {
        const r = w * 0.7,
          y = h * 0.6 + r;
        glow(cx, h * 0.6, w * 0.8, "255,190,120", 0.22);
        if (moon.complete && moon.naturalWidth) ctx.drawImage(moon, cx - r, y - r, r * 2, r * 2);
        const g = ctx.createLinearGradient(0, h * 0.6 - 6, 0, h * 0.6 + 40);
        g.addColorStop(0, "rgba(255,210,150,0.95)");
        g.addColorStop(1, "rgba(255,180,110,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, y, r, Math.PI * 1.08, Math.PI * 1.92);
        ctx.stroke();
        for (let i = 0; i < 14; i++) {
          const k = (t * 0.25 + i / 14) % 1;
          const x = cx + Math.sin(i * 12.9) * w * 0.3;
          glow(x, h * 0.6 - k * h * 0.35, 3, "255,220,170", (1 - k) * 0.8);
        }
      }

      const fade = ctx.createLinearGradient(0, h * 0.72, 0, h);
      fade.addColorStop(0, "rgba(5,5,9,0)");
      fade.addColorStop(0.45, "rgba(5,5,9,0.85)");
      fade.addColorStop(1, "rgba(5,5,9,1)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, h * 0.72, w, h * 0.28);
      if (on) raf = requestAnimationFrame(draw);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [kind, seed]);

  return <canvas ref={ref} className="poster-art" aria-hidden="true" />;
}