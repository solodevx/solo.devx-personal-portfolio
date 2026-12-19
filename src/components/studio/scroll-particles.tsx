"use client";

import { useEffect, useRef } from "react";

// Studio scrollbar: particles drop one at a time (left, right, left, right), bounce,
// and fill the right edge from the bottom up as you scroll down.
export function ScrollParticles() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    type Dot = { el: HTMLSpanElement; y: number; on: boolean; anim?: Animation };
    let dots: Dot[] = [];
    let target = 0;
    let timer = 0;

    const build = () => {
      el.innerHTML = "";
      const small = window.innerWidth < 768;
      const step = small ? 6 : 7;
      const size = small ? 2 : 3;
      const h = el.clientHeight;
      const rows = Math.max(6, Math.floor((h - size) / step) + 1);
      dots = [];
      for (let i = 0; i < rows * 2; i++) {
        const row = Math.floor(i / 2);
        const y = h - size - row * step;
        const x = i % 2 ? size + 2 : 0;
        const slot = document.createElement("span");
        slot.className = "sp-slot";
        const dot = document.createElement("span");
        dot.className = "sp-dot";
        for (const s of [slot, dot]) {
          s.style.cssText = `top:${y}px;left:${x}px;width:${size}px;height:${size}px`;
          el.appendChild(s);
        }
        dots.push({ el: dot, y, on: false });
      }
      el.style.width = `${size * 2 + 2}px`;
    };

    const drop = (d: Dot) => {
      d.on = true;
      d.anim?.cancel();
      d.el.style.opacity = "1";
      if (still) return;
      d.anim = d.el.animate(
        [
          { transform: `translateY(${-d.y - 10}px)`, easing: "cubic-bezier(.5,0,1,.6)" },
          { transform: "translateY(0)", offset: 0.62, easing: "ease-out" },
          { transform: "translateY(-4px)", offset: 0.78, easing: "ease-in" },
          { transform: "translateY(0)", offset: 0.9, easing: "ease-out" },
          { transform: "translateY(-1px)", offset: 0.95 },
          { transform: "translateY(0)" },
        ],
        { duration: 620, fill: "both" }
      );
    };
    const lift = (d: Dot) => {
      d.on = false;
      d.anim?.cancel();
      if (still) {
        d.el.style.opacity = "0";
        return;
      }
      d.anim = d.el.animate(
        [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 0, transform: "scale(.2)" },
        ],
        { duration: 220, fill: "both" }
      );
      d.anim.onfinish = () => {
        if (!d.on) d.el.style.opacity = "0";
      };
    };

    // One particle at a time until the count matches how far down the page you are
    const pump = () => {
      const n = dots.filter((d) => d.on).length;
      if (n < target) {
        drop(dots[n]);
        timer = window.setTimeout(pump, still ? 0 : 90);
      } else if (n > target) {
        lift(dots[n - 1]);
        timer = window.setTimeout(pump, still ? 0 : 40);
      } else timer = 0;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      target = Math.round(Math.min(1, Math.max(0, p)) * dots.length);
      if (!timer) pump();
    };
    const onResize = () => {
      window.clearTimeout(timer);
      timer = 0;
      build();
      onScroll();
    };

    build();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <div ref={box} className="scroll-particles" aria-hidden="true" />;
}