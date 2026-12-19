"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { scrollToY } from "./smooth-scroll";

// Thin pill scrollbar for the blog (and the main site on phones). Drag it, or tap the track to jump.
// On the home page the section rail takes over on laptop, so the pill only shows on phones there.
export function ScrollPill() {
  const home = usePathname() === "/";
  const thumb = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const t = track.current;
      const th = thumb.current;
      if (!t || !th) return;
      const doc = document.documentElement.scrollHeight;
      const vh = window.innerHeight;
      const room = t.clientHeight;
      setShow(doc > vh + 4);
      const size = Math.max(32, (vh / doc) * room);
      const p = window.scrollY / Math.max(1, doc - vh);
      th.style.height = `${size}px`;
      th.style.transform = `translateY(${(room - size) * Math.min(1, Math.max(0, p))}px)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    const grow = new ResizeObserver(queue);
    grow.observe(document.body);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      grow.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Turn a finger or mouse position on the track into a page position
  const goTo = (clientY: number, grab: number) => {
    const t = track.current;
    const th = thumb.current;
    if (!t || !th) return;
    const r = t.getBoundingClientRect();
    const size = th.offsetHeight;
    const p = (clientY - r.top - grab) / Math.max(1, r.height - size);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollToY(Math.min(1, Math.max(0, p)) * max);
  };

  const onDown = (e: React.PointerEvent) => {
    const th = thumb.current;
    if (!th) return;
    e.preventDefault();
    const tr = th.getBoundingClientRect();
    const onThumb = e.clientY >= tr.top && e.clientY <= tr.bottom;
    const grab = onThumb ? e.clientY - tr.top : th.offsetHeight / 2;
    if (!onThumb) goTo(e.clientY, grab);
    setDragging(true);
    const move = (ev: PointerEvent) => goTo(ev.clientY, grab);
    const up = () => {
      setDragging(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div
      ref={track}
      aria-hidden="true"
      data-scroll-pill
      onPointerDown={onDown}
      className={`group fixed top-2 right-0 bottom-2 z-50 w-3 touch-none transition-opacity duration-300 print:hidden ${home ? "md:hidden" : ""} ${
        show ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span className="absolute inset-y-0 right-1 w-[3px] rounded-full bg-fg/10" />
      <div
        ref={thumb}
        className={`absolute top-0 right-1 rounded-full bg-accent transition-[width] duration-200 ${
          dragging ? "w-[5px]" : "w-[3px] group-hover:w-[5px]"
        }`}
      />
    </div>
  );
}