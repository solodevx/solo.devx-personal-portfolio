"use client";

import { useEffect, useRef } from "react";

// Two sizes: sharp for desktop, lighter for phones (saves mobile data)
const SETS = {
  lg: {
    dir: "/avatar/frames/lg",
    count: 81,
    mid: 44,
    blinks: [29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
    w: 680,
    h: 716,
  },
  sm: {
    dir: "/avatar/frames/sm",
    count: 41,
    mid: 22,
    blinks: [15, 16, 17, 18, 19, 20],
    w: 400,
    h: 421,
  },
};
const pad = (n: number) => String(n).padStart(2, "0");

export function AvatarTurn({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const set = window.innerWidth >= 768 ? SETS.lg : SETS.sm;
    canvas.width = set.w;
    canvas.height = set.h;

    // Load every frame once (frame 0 looks to the right of the screen, the last one to the left)
    const frames = Array.from({ length: set.count }, (_, i) => {
      const im = new Image();
      im.src = `${set.dir}/${pad(i)}.webp`;
      return im;
    });
    const blinks = new Map(
      set.blinks.map((n) => {
        const im = new Image();
        im.src = `${set.dir}/blink-${pad(n)}.webp`;
        return [n, im] as const;
      }),
    );
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const last = set.count - 1;
    const idleRange = Math.round(set.count / 5);

    let target = set.mid;
    let current = set.mid;
    let lastMove = -Infinity;
    let blinking = false;
    let shown = -1; // which image is on the canvas now (skip redrawing the same one)
    let raf = 0;
    let blinkTimer = 0;

    // Cursor anywhere on screen → which way he looks
    const onMove = (e: PointerEvent) => {
      target = (1 - e.clientX / window.innerWidth) * last;
      lastMove = performance.now();
    };
    window.addEventListener("pointermove", onMove);

    // Blink every 3–6 seconds, only when facing roughly forward
    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(
        () => {
          if (!reduce && blinks.has(Math.round(current))) {
            blinking = true;
            window.setTimeout(() => (blinking = false), 150);
          }
          scheduleBlink();
        },
        3000 + Math.random() * 3000,
      );
    };
    scheduleBlink();

    const draw = (now: number) => {
      // No cursor for 3 s → slow look-around
      if (now - lastMove > 3000)
        target = set.mid + Math.sin(now / 2200) * idleRange;

      // Glide toward the target
      current += (target - current) * (reduce ? 1 : 0.08);

      // One clean frame at a time (no blending = no ghosting)
      const n = Math.max(0, Math.min(last, Math.round(current)));
      const blinkImg = blinking ? blinks.get(n) : undefined;
      const img = blinkImg?.complete ? blinkImg : frames[n];
      const key = blinkImg?.complete ? 1000 + n : n;

      if (img.complete && key !== shown) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        shown = key;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(blinkTimer);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={680}
      height={716}
      role="img"
      aria-label="3D avatar of Solomon"
      className={className}
    />
  );
}