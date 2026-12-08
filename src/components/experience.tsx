"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "@/data/experience";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  // Start the typing when the list scrolls into view (once)
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32"
    >
      <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent">
        05 — EXPERIENCE &amp; EDUCATION
      </p>
      <h2 className="headline mb-4 text-5xl md:text-7xl">GIT LOG.</h2>
      <p className="mb-12 font-mono text-sm text-muted">
        $ git log --graph --author=&quot;solomon&quot;
      </p>

      <ol
        ref={listRef}
        className={`border-l border-line ${visible ? "is-visible" : ""}`}
      >
        {experience.map((c, i) => {
          const isOpen = open === c.hash;
          return (
            <li key={c.hash} className="relative pl-6">
              {/* the commit dot on the line */}
              <span
                aria-hidden="true"
                className="absolute -left-1.25 top-[1.4rem] h-2.5 w-2.5 rounded-full border border-accent bg-canvas"
              />
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : c.hash)}
                aria-expanded={isOpen}
                className="type-line flex w-full flex-wrap items-baseline gap-x-3 gap-y-1 py-4 text-left font-mono text-sm"
                style={{ transitionDelay: `${i * 180}ms` }}
              >
                <span className="text-muted">{c.hash}</span>
                <span className="text-accent">({c.ref})</span>
                <span className="font-medium text-fg">{c.title}</span>
                <span className="text-muted">— {c.role}</span>
                <span aria-hidden="true" className="ml-auto text-muted">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <ul className="mb-4 ml-1 flex flex-col gap-1 border-l border-dashed border-line pl-4 text-sm text-muted">
                  {c.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}