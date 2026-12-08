"use client";

import { useEffect, useState } from "react";
import { Logo } from "./logo";

export function Loader() {
  const [lift, setLift] = useState(false); // curtain going up
  const [gone, setGone] = useState(false); // removed from the page

  useEffect(() => {
    // Already seen this session? Skip it (CSS has already hidden it)
    if (document.documentElement.dataset.seen === "1") {
      const t = setTimeout(() => setGone(true), 0);
      return () => clearTimeout(t);
    }

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let cancelled = false;
    document.documentElement.style.overflow = "hidden"; // no scrolling while it plays

    // Lift when BOTH the animation has played and the fonts are ready
    const minTime = new Promise((r) => setTimeout(r, reduce ? 300 : 2100));
    Promise.all([minTime, document.fonts.ready]).then(() => {
      if (cancelled) return;
      try {
        sessionStorage.setItem("sdx-seen", "1");
      } catch {}
      document.documentElement.style.overflow = "";
      setLift(true);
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
      aria-hidden={lift}
      onTransitionEnd={(e) => {
        if (lift && e.target === e.currentTarget) setGone(true);
      }}
      className={`loader fixed inset-0 z-90 flex flex-col items-center justify-center gap-6 bg-canvas transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        lift ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <Logo draw className="h-20 w-auto" />
      <span className="loader-word font-mono text-sm tracking-[0.25em]">
        solo.devx
      </span>
    </div>
  );
}