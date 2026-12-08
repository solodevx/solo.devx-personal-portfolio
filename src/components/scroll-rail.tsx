"use client";

import { useEffect, useState } from "react";

// One tick per home-page section, and where to land when clicked
const sections = [
  { id: "hero", label: "Hero", align: "start" },
  { id: "about", label: "About", align: "start" },
  { id: "work", label: "Work", align: "start" },
  { id: "experience", label: "Git log", align: "start" },
  { id: "certificates", label: "Verified", align: "center" },
  { id: "security", label: "The breaker", align: "start" },
  { id: "tools", label: "Tools", align: "center" },
  { id: "footer", label: "Footer", align: "end" },
] as const;

export function ScrollRail() {
  const [active, setActive] = useState(0);

  // Active = the last section whose top has passed the middle of the screen
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const mid = window.innerHeight / 2;
      let idx = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= mid) idx = i;
      });
      // at the very bottom, the footer is active
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        idx = sections.length - 1;
      }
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
    if (s.id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document
      .getElementById(s.id)
      ?.scrollIntoView({ behavior: "smooth", block: s.align });
  };

  return (
    <nav
      aria-label="Sections"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-8"
    >
      {sections.map((s, i) => (
        <button
          key={s.id}
          type="button"
          onClick={() => go(s)}
          aria-label={`Go to ${s.label}`}
          aria-current={active === i ? "true" : undefined}
          className="group relative flex h-4 w-8 items-center justify-center"
        >
          {/* the tick: centred, longer + accent when active */}
          <span
            className={`h-px transition-all duration-300 ${
              active === i
                ? "w-7 bg-accent"
                : "w-3 bg-muted/50 group-hover:w-5 group-hover:bg-fg"
            }`}
          />
          {/* section name on hover */}
          <span className="pointer-events-none absolute right-10 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.15em] text-muted opacity-0 transition-opacity group-hover:opacity-100">
            {s.label}
          </span>
        </button>
      ))}
    </nav>
  );
}