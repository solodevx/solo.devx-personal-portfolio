"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Only on devices with a real mouse
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    document.documentElement.classList.add("has-cursor");

    let x = -100,
      y = -100; // where the mouse is
    let cx = x,
      cy = y; // where the crosshair is drawn (trails slightly)
    let raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const t = e.target as Element | null;
      el.dataset.hover = t?.closest("a, button, [data-cursor]")
        ? "true"
        : "false";
    };
    const hide = () => (el.style.opacity = "0");

    const tick = () => {
      cx += (x - cx) * 0.35; // easing: close 35% of the gap each frame
      cy += (y - cy) * 0.35;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("mouseleave", hide);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", hide);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="cursor">
      <div className="cursor-inner">
        <span className="cursor-h" />
        <span className="cursor-v" />
      </div>
    </div>
  );
}