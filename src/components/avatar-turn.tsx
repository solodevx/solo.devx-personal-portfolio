"use client";

import { useEffect, useRef } from "react";

/*
  Avatar head-turn, driven by the cursor.

  Frames (all 1440p-upscaled, cut out):
  - 00–80.webp      your original Kling clip, untouched (one real continuous turn)
  - alt-29–alt-40   a second Kling take for the stretch where the original blinks,
                    with eyes open

  Rule that keeps it glitch-free: we only ever switch between the two takes while
  the original's eyes are closed, so every switch looks like a natural blink.
*/

const SETS = {
  xl: { dir: "/avatar/frames/v6/xl", w: 1360, h: 1432 }, // 1440p: big or retina screens
  lg: { dir: "/avatar/frames/v6/lg", w: 1020, h: 1074 }, // normal laptops
  sm: { dir: "/avatar/frames/v6/sm", w: 680, h: 716 }, // phones
};
function pickSet(el: HTMLElement) {
  const need = el.getBoundingClientRect().width * (window.devicePixelRatio || 1);
  if (need > 1080) return SETS.xl;
  if (need > 760) return SETS.lg;
  return SETS.sm;
}

const COUNT = 81;
const MID = 44;
const ALT_FROM = 29; // the original's eyes are fully closed between these frames
const ALT_TO = 40;
const BLINK_MS = 150;
const pad = (n: number) => String(n).padStart(2, "0");
const inAlt = (n: number) => n >= ALT_FROM && n <= ALT_TO;

export function AvatarTurn({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const set = pickSet(canvas);
    canvas.width = set.w;
    canvas.height = set.h;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const loadImg = (name: string) => {
      const im = new Image();
      im.decoding = "async";
      im.src = `${set.dir}/${name}.webp`;
      return im;
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const last = COUNT - 1;
    const idleRange = Math.round(COUNT / 5);

    // Main take first (centre outwards), then the second take.
    // Only the centre loads straight away; the rest waits until the page has loaded,
    // so the first view appears faster. Phones never follow a cursor, so they only
    // get the frames the slow look-around uses.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const frames: HTMLImageElement[] = new Array(COUNT);
    const order = Array.from({ length: COUNT }, (_, i) => i)
      .filter((i) => !touch || Math.abs(i - MID) <= idleRange + 3)
      .sort((a, b) => Math.abs(a - MID) - Math.abs(b - MID));
    const FIRST = 12;
    for (const i of order.slice(0, FIRST)) frames[i] = loadImg(pad(i));
    const alt = new Map<number, HTMLImageElement>();
    const loadRest = () => {
      for (const i of order.slice(FIRST)) frames[i] ??= loadImg(pad(i));
      for (let i = ALT_FROM; i <= ALT_TO; i++)
        if (!alt.has(i)) alt.set(i, loadImg(`alt-${pad(i)}`));
    };
    let restTimer = 0;
    const startRest = () => (restTimer = window.setTimeout(loadRest, 800));
    if (document.readyState === "complete") startRest();
    else window.addEventListener("load", startRest, { once: true });

    let target = MID;
    let current = MID;
    let pointerY = 0; // -1 top … 1 bottom
    let smoothY = 0;
    let lastMove = -Infinity;
    let lastTime = performance.now();
    let prevN = MID;
    let useAlt = false; // showing the second take inside the blink stretch?
    let coverUntil = 0; // until then, show the original (eyes closed) = a blink
    let shown = "";
    let raf = 0;
    let blinkTimer = 0;

    const onMove = (e: PointerEvent) => {
      target = (1 - e.clientX / window.innerWidth) * last;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      lastMove = performance.now();
    };
    window.addEventListener("pointermove", onMove);

    // Natural blink every 3–6 s while he's in the stretch that has blink frames
    const scheduleBlink = () => {
      blinkTimer = window.setTimeout(
        () => {
          if (!reduce && useAlt && inAlt(Math.round(current)))
            coverUntil = performance.now() + BLINK_MS;
          scheduleBlink();
        },
        3000 + Math.random() * 3000
      );
    };
    scheduleBlink();

    // Skip work while the avatar is scrolled out of view
    let onScreen = true;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(canvas);

    const draw = (now: number) => {
      if (!onScreen) {
        lastTime = now;
        raf = requestAnimationFrame(draw);
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // No cursor for 3 s → slow look-around
      if (now - lastMove > 3000) target = MID + Math.sin(now / 2200) * idleRange;

      if (reduce) {
        current = target;
      } else {
        // Same smoothness on 60/120/144 Hz screens, with a speed cap for fast flicks
        const alpha = 1 - Math.exp(-0.08 * 68 * dt);
        const maxStep = 2.4 * last * dt;
        current += Math.max(-maxStep, Math.min(maxStep, (target - current) * alpha));
        smoothY += (pointerY - smoothY) * (1 - Math.exp(-8 * dt));
      }

      const n = Math.max(0, Math.min(last, Math.round(current)));

      // Entering or leaving the blink stretch → blink, and switch takes behind closed eyes
      if (inAlt(n) !== inAlt(prevN)) {
        coverUntil = now + BLINK_MS;
        useAlt = inAlt(n);
      }
      prevN = n;

      let img: HTMLImageElement | undefined;
      let key: string;
      if (now < coverUntil) {
        const c = Math.max(ALT_FROM, Math.min(ALT_TO, n)); // original's closed-eye frame
        img = frames[c];
        key = `o${c}`;
      } else if (useAlt && inAlt(n) && alt.get(n)?.complete) {
        img = alt.get(n);
        key = `a${n}`;
      } else {
        img = frames[n];
        key = `o${n}`;
      }

      const y = reduce ? 0 : Math.round(smoothY * -6 * 10) / 10; // tiny up/down follow
      key += `|${y}`;
      if (img && img.complete && img.naturalWidth && key !== shown) {
        ctx.clearRect(0, 0, set.w, set.h);
        ctx.drawImage(img, 0, y, set.w, set.h);
        shown = key;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(restTimer);
      window.removeEventListener("load", startRest);
      seen.disconnect();
      clearTimeout(blinkTimer);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1360}
      height={1432}
      role="img"
      aria-label="3D avatar of Solomon"
      className={className}
    />
  );
}