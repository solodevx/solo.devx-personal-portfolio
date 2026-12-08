"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { security } from "@/data/security";

const LINE = "I BREAK THINGS ON PURPOSE.";

// Same "random" numbers every time (from the letter's position),
// so the server and browser agree. Real Math.random() would cause a mismatch error.
const rand = (i: number, seed: number) => {
  // Integer-only hash: gives the exact same result on server and browser
  let h = Math.imul(i + 1, 2654435761) ^ Math.imul(seed + 1, 1597334677);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296 - 0.5; // -0.5 → 0.5
};

export function Breaker() {
  const ref = useRef<HTMLElement>(null);

  // Scroll progress → how far the letters scatter (0 = whole, 1 = broken)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.5 - r.top) / r.height; // 0 when the section's top hits mid-screen
      const s = Math.min(Math.max((p - 0.15) / 0.6, 0), 1);
      el.style.setProperty("--s", s.toFixed(3));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update); // max once per frame
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  let n = 0; // letter counter across words
  return (
    <section
      ref={ref}
      id="security"
      className="relative overflow-hidden px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent">
          07 — THE BREAKER
        </p>

        <h2
          aria-label={LINE}
          className="glitch headline text-[clamp(2.8rem,8.5vw,8.5rem)]"
        >
          {LINE.split(" ").map((word, w) => (
            <span
              key={w}
              aria-hidden="true"
              className="mr-[0.3em] inline-block whitespace-nowrap"
            >
              {word.split("").map((ch) => {
                const i = n++;
                return (
                  <span
                    key={i}
                    className="scatter inline-block"
                    style={
                      {
                        "--dx": `${Math.round(rand(i, 1) * 420)}px`,
                        "--dy": `${Math.round(rand(i, 2) * 260)}px`,
                        "--r": `${Math.round(rand(i, 3) * 140)}`,
                      } as React.CSSProperties
                    }
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>

        <div className="mt-20 grid gap-4 md:grid-cols-3">
          <div className="rounded-card border border-line bg-surface p-6">
            <p className="mb-4 font-mono text-[11px] tracking-[0.15em] text-muted">
              LEARNING NOW
            </p>
            <ul className="flex flex-col gap-2 text-sm">
              {security.learning.map((l) => (
                <li key={l} className="flex gap-2">
                  <span className="text-accent">›</span>
                  {l}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-line bg-surface p-6">
            <p className="mb-4 font-mono text-[11px] tracking-[0.15em] text-muted">
              LABS COMPLETED
            </p>
            <p className="headline text-6xl">{security.labs.count}</p>
            <p className="mt-2 font-mono text-xs text-muted">
              on {security.labs.platform}
            </p>
          </div>

          <Link
            href={security.latestNote.href}
            className="group flex flex-col justify-between rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent"
          >
            <p className="mb-4 font-mono text-[11px] tracking-[0.15em] text-muted">
              LATEST SECURITY NOTE
            </p>
            <p className="font-display text-xl font-bold">
              {security.latestNote.title}
            </p>
            <p className="mt-6 font-mono text-xs text-accent">
              Read on the blog{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}