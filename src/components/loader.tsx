"use client";

import { useEffect, useState } from "react";
import { Logo } from "./logo";

export function Loader() {
  const [fade, setFade] = useState(false); // fading out
  const [gone, setGone] = useState(false); // removed

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let cancelled = false;
    document.documentElement.style.overflow = "hidden";

    // Wait for the animation AND the fonts, then fade out
    const minTime = new Promise((r) => setTimeout(r, reduce ? 300 : 2300));
    Promise.all([minTime, document.fonts.ready]).then(() => {
      if (cancelled) return;
      document.documentElement.style.overflow = "";
      setFade(true);
    });

    return () => {
      cancelled = true;
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      aria-hidden={fade}
      onTransitionEnd={(e) => {
        if (fade && e.target === e.currentTarget) setGone(true);
      }}
      className={`fixed inset-0 z-90 flex items-center justify-center bg-canvas transition-opacity duration-500 ${
        fade ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <Logo
        mode="draw"
        className={`h-24 w-auto transition-transform duration-500 ${fade ? "scale-90" : ""}`}
      />
    </div>
  );
}