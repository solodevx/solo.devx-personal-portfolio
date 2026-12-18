"use client";

import { useEffect, useRef } from "react";

// The three pieces of the S logo (same paths as the logo SVG)
const PATHS = [
  "M350.297 300.5L328.578 290.481L267 262.076V319.994L350.297 352.532V300.5Z",
  "M432.293 232.141V197L267 262.076L328.578 290.481L432.293 232.141Z",
  "M432.293 388.975V352.532L267 442.988V502.207L432.293 388.975Z",
];
const VB = { x: 267, y: 197, w: 166, h: 306 };

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; s: number; back: boolean };

export function ParticleS({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dots: Dot[] = [];
    let raf = 0;
    let visible = true;
    let front = "#b0a6dd";
    let back = "#6f62b8";
    const mouse = { x: -9999, y: -9999 };

    // Colours follow the theme: accent for the S, muted for its middle piece
    const readColors = () => {
      const cs = getComputedStyle(canvas);
      front = cs.color;
      back = cs.getPropertyValue("--muted").trim() || back;
    };

    // Turn the logo into dots: draw it off-screen, then place a dot on every filled pixel of a grid
    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      if (!W || !H) return;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.min((W * 0.85) / VB.w, (H * 0.92) / VB.h);
      const ox = (W - VB.w * scale) / 2;
      const oy = (H - VB.h * scale) / 2;
      const off = document.createElement("canvas");
      off.width = Math.ceil(W);
      off.height = Math.ceil(H);
      const o = off.getContext("2d");
      if (!o) return;
      o.setTransform(scale, 0, 0, scale, ox - VB.x * scale, oy - VB.y * scale);
      PATHS.forEach((d, i) => {
        o.fillStyle = i === 0 ? "#ff0000" : "#00ff00";
        o.fill(new Path2D(d));
      });
      const px = o.getImageData(0, 0, off.width, off.height).data;

      const step = W < 480 ? 7 : 5; // fewer dots on phones
      dots = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const k = (y * off.width + x) * 4;
          if (px[k + 3] < 128) continue;
          const hx = x + (Math.random() - 0.5) * step * 0.8; // a little jitter so it reads as particles, not a grid
          const hy = y + (Math.random() - 0.5) * step * 0.8;
          dots.push({
            hx,
            hy,
            x: reduce ? hx : hx + (Math.random() - 0.5) * W * 0.9, // start scattered, then assemble
            y: reduce ? hy : hy + (Math.random() - 0.5) * H * 0.9,
            s: 0.6 + Math.random() * 0.8,
            vx: 0,
            vy: 0,
            back: px[k] > 128,
          });
        }
      }
    };

    const draw = (size: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const pass of [true, false]) {
        ctx.fillStyle = pass ? back : front;
        ctx.beginPath();
        for (const d of dots) {
          if (d.back !== pass) continue;
          const r = size * d.s;
          ctx.moveTo(d.x + r, d.y);
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const t0 = performance.now();
    const tick = (now: number) => {
      raf = 0;
      const t = (now - t0) / 1000;
      const R = Math.max(70, W * 0.14); // how far the cursor pushes
      for (const d of dots) {
        // gentle wave, like cloth in the wind
        const wx = d.hx + Math.sin(t * 1.1 + d.hy * 0.022) * 3;
        const wy = d.hy + Math.sin(t * 1.5 + d.hx * 0.028) * 6;
        // scatter away from the cursor
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const dist = Math.sqrt(d2) || 1;
          const f = ((R - dist) / R) * 5;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        // drift back home
        d.vx = (d.vx + (wx - d.x) * 0.035) * 0.86;
        d.vy = (d.vy + (wy - d.y) * 0.035) * 0.86;
        d.x += d.vx;
        d.y += d.vy;
      }
      draw(W < 480 ? 1.7 : 1.4);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!reduce && visible && !raf) raf = requestAnimationFrame(tick);
    };

    readColors();
    build();
    if (reduce) draw(1.4);
    else start();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw(1.4);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    // Theme switch (light/dark) changes the dot colours
    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw(1.4);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`block text-accent ${className}`} />;
}
