"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";

const allFilters = ["All", "Client work", "Product", "Lab"] as const;
type Filter = (typeof allFilters)[number];

// Screenshot, or a styled placeholder until you add one
function Shot({ p }: { p: Project }) {
  if (p.image) {
    return (
      <Image
        src={p.image}
        alt={`${p.name} screenshot`}
        width={1440}
        height={900}
        className="aspect-16/10 w-full object-cover object-top"
      />
    );
  }
  return (
    <div className="flex aspect-16/10 w-full items-center justify-center bg-tint">
      <span className="headline px-4 text-center text-xl text-accent">
        {p.name}
      </span>
    </div>
  );
}

function StatusDot({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Live" ? "bg-green-400" : "bg-amber-400"
        }`}
      />
      {status}
    </span>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  // Only show filters that have at least one project
  const filters = allFilters.filter(
    (f) => f === "All" || projects.some((p) => p.type === f),
  );
  const list =
    filter === "All" ? projects : projects.filter((p) => p.type === filter);

  // Desktop: the preview card trails the cursor
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    const tick = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.15; // slower than the crosshair: feels heavier
      p.cy += (p.y - p.cy) * 0.15;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${p.cx + 28}px, ${p.cy - 110}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32"
    >
      {/* Heading + filters */}
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent">
            04 — SELECTED WORK
          </p>
          <h2 className="headline text-5xl md:text-7xl">WORK.</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                filter === f
                  ? "border-accent text-fg"
                  : "border-line text-muted hover:text-fg"
              }`}
            >
              [ {f === "Product" ? "Products" : f === "Lab" ? "Labs" : f} ]
            </button>
          ))}
        </div>
      </div>

      {/* DESKTOP: index table */}
      <div className="hidden md:block" onMouseLeave={() => setActive(null)}>
        <div className="grid grid-cols-[3rem_1.4fr_8rem_1.6fr_4rem_7rem] gap-4 border-b border-line pb-3 font-mono text-[11px] tracking-[0.15em] text-muted">
          <span>NO.</span>
          <span>PROJECT</span>
          <span>TYPE</span>
          <span>STACK</span>
          <span>YEAR</span>
          <span>STATUS</span>
        </div>
        <ul>
          {list.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                onMouseEnter={() => setActive(p)}
                className="group grid grid-cols-[3rem_1.4fr_8rem_1.6fr_4rem_7rem] items-center gap-4 border-b border-line py-6 transition-colors hover:bg-surface"
              >
                <span className="font-mono text-xs text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-xl font-bold transition-transform duration-300 group-hover:translate-x-2">
                    {p.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {p.summary}
                  </span>
                </span>
                <span className="font-mono text-xs text-muted">{p.type}</span>
                <span className="font-mono text-xs text-muted">
                  {p.stack.join(" · ")}
                </span>
                <span className="font-mono text-xs text-muted">{p.year}</span>
                <span className="font-mono text-xs text-muted">
                  <StatusDot status={p.status} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Floating preview (desktop only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-80 overflow-hidden rounded-card border border-line bg-surface shadow-2xl transition-opacity duration-200 md:block ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        {active && <Shot p={active} />}
      </div>

      {/* MOBILE: stacked cards */}
      <ul className="flex flex-col gap-6 md:hidden">
        {list.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}`}
              className="block overflow-hidden rounded-card border border-line bg-surface"
            >
              <Shot p={p} />
              <div className="p-5">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-muted">
                  <span>
                    {p.type.toUpperCase()} · {p.year}
                  </span>
                  <StatusDot status={p.status} />
                </div>
                <h3 className="mt-3 font-display text-xl font-bold">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{p.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-tint px-3 py-1 font-mono text-[11px] text-accent"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}