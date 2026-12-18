"use client";

import { useEffect, useRef } from "react";

export const GLYPHS = "ⴰⴱⴳⴷⴹⴻⴼⴽⵀⵃⵄⵅⵇⵉⵊⵍⵎⵏⵓⵔⵕⵖⵙⵛⵜⵟⵡⵢⵣᐁᐃᐅᐊᐸᑌᑎᑐᑕᒉᒋᒍᒐᓀᓂᓄᓇᔦᔨᔪᔭᕓᕕᕗᕙ";
export const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

type Tag = "span" | "h2" | "h3" | "p" | "b" | "div" | "strong";

/* Text that arrives in alien glyphs and decodes to English the first time it scrolls in, then stays solid */
export function Alien({
  text,
  as = "span",
  className,
  hover = false,
}: {
  text: string;
  as?: Tag;
  className?: string;
  hover?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let level = reduce ? 0 : 1,
      goal = 0,
      hov = false,
      seen = false,
      raf = 0,
      last = 0,
      prev = performance.now(),
      shown = "";
    const esc = (c: string) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c);
    const render = () => {
      let h = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === " ") h += " ";
        else if (c === "\n") h += "<br>";
        else {
          const th = ((i * 37) % 100) / 100;
          h += level > th * 0.95 + 0.02 ? `<span class="g">${glyph()}</span>` : esc(c);
        }
      }
      if (h !== shown) {
        el.innerHTML = h;
        shown = h;
      }
    };
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const g = hov ? 1 : seen ? goal : 1;
      level += Math.sign(g - level) * Math.min(Math.abs(g - level), dt * (g > level ? 3 : 0.6));
      if (now - last > 55) {
        last = now;
        render();
      }
      if (level !== g || hov) raf = requestAnimationFrame(loop);
      else {
        raf = 0;
        render();
      }
    };
    const kick = () => {
      if (!raf) {
        prev = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    render();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || seen) return;
        seen = true;
        goal = 0;
        kick();
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    const enter = () => {
      if (!hover || reduce) return;
      hov = true;
      kick();
    };
    const leave = () => {
      hov = false;
      kick();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, [text, hover]);

  const Tag = as as "span";
  return (
    <Tag ref={ref} className={`alien ${className ?? ""}`} aria-label={text}>
      {text}
    </Tag>
  );
}
