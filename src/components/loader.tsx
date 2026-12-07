"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Starts fast, slows near the end: feels more natural than a constant speed
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function Loader() {
  const [progress, setProgress] = useState(0); // 0 → 100
  const [done, setDone] = useState(false); // counter finished → slide up
  const [gone, setGone] = useState(false); // slide finished → remove it

  // Run the counter
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reduce ? 300 : 1400; // milliseconds
    const start = performance.now();
    let raf = 0;

    document.documentElement.style.overflow = "hidden"; // no scrolling while loading

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      setProgress(Math.round(easeOut(t) * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        document.fonts.ready.then(() => setDone(true)); // wait for fonts
      }
    };
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  // Give scrolling back once it starts sliding away
  useEffect(() => {
    if (done) document.documentElement.style.overflow = "";
  }, [done]);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      aria-hidden={done}
      onTransitionEnd={(e) => {
        if (done && e.target === e.currentTarget) setGone(true);
      }}
      className={`fixed inset-0 z-90 flex flex-col items-center justify-center gap-10 bg-canvas transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        done ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <Image
        src="/solodevx-logo.svg"
        alt=""
        width={72}
        height={72}
        priority
        className="animate-pulse"
      />

      <div className="w-48">
        <div className="h-px w-full bg-line">
          <div className="h-px bg-accent" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 flex justify-between font-mono text-xs text-muted">
          <span>solo.devx</span>
          <span>{String(progress).padStart(3, "0")}%</span>
        </div>
      </div>
    </div>
  );
}