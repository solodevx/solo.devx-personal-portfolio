"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { about } from "@/data/about";

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = about.text.split(" ");

  // Scroll progress → how many words are lit (0 = none, 1 = all)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      // starts when the paragraph is 75% in view, ends when it's 30% in view
      const p = Math.min(Math.max((vh * 0.75 - top) / (vh * 0.45), 0), 1);
      el.style.setProperty("--p", p.toFixed(3));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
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

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mb-10 flex items-center justify-between font-mono text-xs tracking-[0.2em]">
        <span className="text-accent">03 — ABOUT</span>
        <span className="text-muted">@SOLODEVX</span>
      </div>

      <p
        ref={ref}
        aria-label={about.text}
        className="max-w-4xl text-3xl font-medium leading-snug md:text-5xl md:leading-[1.15]"
        style={{ "--n": words.length } as React.CSSProperties}
      >
        {words.map((w, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="about-word"
            style={{ "--i": i } as React.CSSProperties}
          >
            {w}{" "}
          </span>
        ))}
      </p>

      <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <Link
          href="/#experience"
          className="max-w-4xl text-2xl font-medium leading-snug md:text-4xl md:leadiing-tight"
        >
          → More about me
        </Link>

        <dl className="flex gap-12">
          {about.stats.map((s) => (
            <div key={s.label}>
              <dt className="mb-1 font-mono text-[11px] text-muted">
                {s.label}
              </dt>
              <dd className="text-4xl font-medium md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}