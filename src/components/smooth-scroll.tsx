"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | null = null;

type Align = "start" | "center" | "end";

// Glide to a section. Falls back to the browser's own smooth scroll if Lenis is off.
export function scrollToSection(target: HTMLElement | "top", align: Align = "start") {
  if (target === "top") {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (!lenis) {
    target.scrollIntoView({ behavior: "smooth", block: align });
    return;
  }
  const vh = window.innerHeight;
  const h = target.offsetHeight;
  const offset = align === "center" ? -(vh - h) / 2 : align === "end" ? -(vh - h) : 0;
  lenis.scrollTo(target, { offset });
}

// Jump straight to a spot (used when dragging the scrollbar)
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true });
  else window.scrollTo({ top: y, behavior: "instant" });
}

export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1, // how much it glides: lower = smoother and slower
      allowNestedScroll: true, // the chat and other inner panels scroll normally
      autoToggle: true, // pauses when the chat or mobile menu locks the page
      stopInertiaOnNavigate: true,
    });

    // Same-page links like "/#contact" glide instead of jumping
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest("a");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      )
        return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      scrollToSection(el);
    };
    window.addEventListener("click", onClick, true);

    // Arriving on "/#contact" from another page: glide there once the page is ready
    if (window.location.hash) {
      const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (el) setTimeout(() => scrollToSection(el), 300);
    }

    return () => {
      window.removeEventListener("click", onClick, true);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return null;
}