"use client";

import { useEffect, useRef } from "react";

// What counts as "clickable" → cursor becomes a target
const CLICKABLE =
  'a, button, [role="button"], label, select, summary, [data-cursor]';

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const coords = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Only on devices with a real mouse
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    // BUG FIX: when the layout re-renders (e.g. after you save a file),
    // React rewrites <html class="..."> and wipes our class → the arrow came back.
    // This watches <html> and puts the class back whenever it disappears.
    const keep = new MutationObserver(() => {
      if (!root.classList.contains("has-cursor"))
        root.classList.add("has-cursor");
    });
    keep.observe(root, { attributes: true, attributeFilter: ["class"] });

    let x = -100,
      y = -100; // where the mouse is
    let cx = x,
      cy = y; // where the cursor is drawn (trails slightly)
    let raf = 0;
    const pad = (n: number) =>
      String(Math.max(0, Math.round(n))).padStart(4, "0");

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.style.opacity = "1";
      const t = e.target as Element | null;
      el.dataset.hover = t?.closest(CLICKABLE) ? "true" : "false";
      // page coordinates (Y includes how far you've scrolled)
      if (coords.current)
        coords.current.textContent = `X ${pad(x)} · Y ${pad(y + window.scrollY)}`;
    };
    const hide = () => (el.style.opacity = "0");

    const tick = () => {
      cx += (x - cx) * 0.35;
      cy += (y - cy) * 0.35;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move);
    root.addEventListener("mouseleave", hide);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      keep.disconnect();
      window.removeEventListener("pointermove", move);
      root.removeEventListener("mouseleave", hide);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="cursor">
      {/* normal: + */}
      <div className="cursor-cross">
        <span className="cursor-h" />
        <span className="cursor-v" />
      </div>
      {/* over clickables: target */}
      <div className="cursor-target">
        <span className="cursor-ring" />
        <span className="cursor-h" />
        <span className="cursor-v" />
      </div>
      <span ref={coords} className="cursor-coords" />
    </div>
  );
}