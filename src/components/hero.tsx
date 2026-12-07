"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

type Side = "mid" | "build" | "break";

// What the bottom text and button say for each side
const copy: Record<Side, { text: string; cta: string; href: string }> = {
  mid: {
    text: "Hi, I’m Solomon. I build for the web, and I’m learning how it breaks. Move your cursor — pick a side.",
    cta: "Can’t decide? Scroll ↓",
    href: "#about",
  },
  build: {
    text: "Full-stack developer. Fast, clean websites and web apps with React, Next.js and Tailwind — for real clients.",
    cta: "See what I’ve built →",
    href: "#work",
  },
  break: {
    text: "Learning cybersecurity: how websites get attacked, so the ones I build don’t.",
    cta: "Follow the security journey →",
    href: "#security",
  },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [side, setSide] = useState<Side>("mid");
  const c = copy[side];

  // Mouse only: work out where the cursor is inside the hero
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0 = left edge, 1 = right edge
    const y = (e.clientY - r.top) / r.height;

    // Move the spotlight (set directly on the element: no React re-render)
    ref.current.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);

    // Left 40% = build, right 40% = break, middle = neither
    const next: Side = x < 0.4 ? "build" : x > 0.6 ? "break" : "mid";
    if (next !== side) setSide(next);
  };

  const onLeave = () => {
    ref.current?.style.setProperty("--mx", "50%");
    ref.current?.style.setProperty("--my", "35%");
    setSide("mid");
  };

  // Tap (phones): tap a word to pick it, tap again to go back to neutral
  const pick = (s: Side) => setSide((cur) => (cur === s ? "mid" : s));

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="hero-bg relative flex min-h-svh flex-col overflow-hidden px-6 pb-8 pt-24 md:block md:px-10"
    >
      {/* BUILD IT. */}
      <button
        type="button"
        onClick={() => pick("build")}
        className="relative z-20 self-start text-left md:absolute md:left-[6%] md:top-[28%]"
      >
        <span
          className={`hero-label mb-3 block font-mono text-xs tracking-widest ${side === "build" ? "is-on" : ""}`}
        >
          01 — THE BUILDER
        </span>
        <span
          className={`hero-word headline block text-[clamp(3.5rem,8.5vw,10rem)] ${side === "build" ? "is-on" : ""}`}
        >
          BUILD
          <br />
          IT.
        </span>
      </button>

      {/* Avatar (still image for now; becomes the head-turn later) */}
      <div className="relative z-25 mx-auto my-4 w-[min(70vw,300px)] md:absolute md:bottom-[14%] md:left-1/2 md:my-0 md:w-[min(30vw,420px)] md:-translate-x-1/2">
        <Image
          src="/avatar/avatar-placeholder.webp"
          alt="3D avatar of Solomon"
          width={960}
          height={1200}
          priority
          className="h-auto w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 65%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 65%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
      </div>

      {/* BREAK IT. */}
      <button
        type="button"
        onClick={() => pick("break")}
        className="relative z-20 self-end text-right md:absolute md:right-[6%] md:top-[34%]"
      >
        <span
          className={`hero-label mb-3 block font-mono text-xs tracking-widest ${side === "break" ? "is-on" : ""}`}
        >
          02 — THE BREAKER
        </span>
        <span
          className={`hero-word headline block text-[clamp(3.5rem,8.5vw,10rem)] ${side === "break" ? "is-on" : ""}`}
        >
          BREAK
          <br />
          IT.
        </span>
      </button>

      {/* Bottom: changing text + button */}
      <div className="relative z-30 mt-auto flex flex-col gap-5 pt-8 md:absolute md:inset-x-10 md:bottom-8 md:flex-row md:items-end md:justify-between md:pt-0">
        <div className="max-w-sm">
          <p className="mb-2 font-mono text-[11px] tracking-widest text-accent">
            SOLOMON ISU · SOLO.DEVX
          </p>
          <p aria-live="polite" className="text-[15px] leading-relaxed">
            {c.text}
          </p>
        </div>
        <Link
          href={c.href}
          className="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-line bg-tint px-5 py-3.5 text-sm font-medium"
        >
          {c.cta}
        </Link>
      </div>
    </section>
  );
}