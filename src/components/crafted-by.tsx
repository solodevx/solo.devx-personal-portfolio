"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const TEXT = "crafted by solo.devx";
// runes + "alien" technical symbols
const GLYPHS = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ⌬⍜⏃⌇⟒⋔⏁⍀⌖⍙⎍⟊☍⟟⍾";
const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export function CraftedBy({ side = "right" }: { side?: "left" | "right" }) {
  const [out, setOut] = useState(TEXT);
  const timer = useRef<number | null>(null);
  const ref = useRef<HTMLAnchorElement>(null);

  // Glyphs flicker, and the real letters lock in from left to right
  const decode = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    const frames = 24;
    let f = 0;
    timer.current = window.setInterval(() => {
      f++;
      const revealed = Math.floor((f / frames) * TEXT.length);
      setOut(
        TEXT.split("")
          .map((ch, i) => (ch === " " ? " " : i < revealed ? ch : pick()))
          .join("")
      );
      if (f >= frames) {
        window.clearInterval(timer.current!);
        timer.current = null;
        setOut(TEXT);
      }
    }, 45);
  }, []);

  // Play once when it scrolls into view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        decode();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [decode]);

  return (
    <Link
      ref={ref}
      href="/studio"
      aria-label={TEXT}
      onMouseEnter={decode}
      className={`absolute bottom-4 z-10 ${side === "left" ? "left-6 md:left-10" : "right-6 md:right-10"} font-mono text-[11px] tracking-[0.15em] text-muted/30 transition-colors duration-300 hover:text-accent`}
    >
      <span aria-hidden="true">
        {out.split("").map((ch, i) => (
          <span key={i} className="inline-block w-[1ch] text-center">
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </Link>
  );
}