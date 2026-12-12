"use client";

import { useEffect } from "react";

const css = `
.reveal{opacity:0;transform:translateY(56px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
.reveal.revealed{opacity:1;transform:none}
`;

// Home-page sections fade and rise in as they scroll into view (the hero is already visible)
export function RevealSections() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]:not(#hero)"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("revealed");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );

    for (const el of sections) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue; // already on screen: leave it alone
      el.classList.add("reveal");
      io.observe(el);
    }

    return () => {
      io.disconnect();
      for (const el of sections) el.classList.remove("reveal", "revealed");
    };
  }, []);

  return <style>{css}</style>;
}