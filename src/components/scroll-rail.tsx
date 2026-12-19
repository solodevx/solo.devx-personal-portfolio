"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "./smooth-scroll";

// One tick per home-page section, and where to land when clicked
const sections = [
  { id: "hero", label: "Hero", align: "start" },
  { id: "about", label: "About", align: "start" },
  { id: "work", label: "Work", align: "start" },
  { id: "experience", label: "Git log", align: "start" },
  { id: "certificates", label: "Verified", align: "center" },
  { id: "security", label: "The breaker", align: "start" },
  { id: "tools", label: "Tools", align: "center" },
  { id: "notes", label: "Notes", align: "start" },
  { id: "contact", label: "Contact", align: "start" },
  { id: "footer", label: "Footer", align: "end" },
] as const;

export function ScrollRail() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      // Active = the section most in view (short ones like the footer count as fully seen)
      const vh = window.innerHeight;
      let idx = 0;
      let best = -1;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const seen = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height, vh);
        if (seen > best) {
          best = seen;
          idx = i;
        }
      });
      setActive((cur) => (cur === idx ? cur : idx));
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (s: (typeof sections)[number]) => {
    if (s.id === "hero") return scrollToSection("top");
    const el = document.getElementById(s.id);
    if (el) scrollToSection(el, s.align);
  };

  return (
    <nav
      data-rail
      aria-label="Sections"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-4"
    >
      {sections.map((s, i) => (
        <button
          key={s.id}
          type="button"
          onClick={() => go(s)}
          aria-label={`Go to ${s.label}`}
          aria-current={active === i ? "true" : undefined}
          className="group flex h-4 w-8 items-center justify-center"
        >
          <span
            className={`h-px transition-all duration-300 ${
              active === i ? "w-7 bg-accent" : "w-3 bg-muted/50 group-hover:w-5 group-hover:bg-fg"
            }`}
          />
        </button>
      ))}
    </nav>
  );
}