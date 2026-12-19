"use client";

import Link from "next/link";
import { useState } from "react";
import type { Post } from "@/lib/blog";
import { tile, when } from "./colors";

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="text-xl transition-transform duration-300 group-hover:translate-x-1"
    >
      →
    </span>
  );
}

function Go({ p, className, children }: { p: Post; className: string; children: React.ReactNode }) {
  return (
    <Link href={p.href} className={className}>
      {children}
    </Link>
  );
}

function Meta({ p }: { p: Post }) {
  return (
    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] opacity-80">
      ● {p.category}
      {p.source === "medium" && " · also on Medium"}
    </p>
  );
}

// Colour block with the headline, picture beside it
function Card({ p, big = false }: { p: Post; big?: boolean }) {
  const c = tile(p.color);
  return (
    <Go
      p={p}
      className={`group grid overflow-hidden rounded-[var(--radius-card)] ${p.image ? "sm:grid-cols-2" : ""} ${big ? "md:min-h-[460px]" : "min-h-[300px]"}`}
    >
      <div
        className="flex flex-col justify-between gap-8 p-6 md:p-8"
        style={{ background: c.bg, color: c.fg }}
      >
        <Meta p={p} />
        <div>
          <h3
            className={`font-display font-semibold leading-[1.08] tracking-tight ${big ? "text-3xl md:text-5xl" : "text-2xl md:text-[1.7rem]"}`}
          >
            {p.title}
          </h3>
          {big && <p className="mt-4 max-w-md text-sm leading-relaxed opacity-85">{p.excerpt}</p>}
        </div>
        <div className="flex items-center justify-between text-xs opacity-80">
          <span>
            {when(p.date)} · {p.minutes} min read
          </span>
          <Arrow />
        </div>
      </div>
      {p.image && (
        <div className="relative min-h-[220px] overflow-hidden bg-tint">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.image.url}
            alt={p.image.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}
    </Go>
  );
}

export function BlogGrid({ posts }: { posts: Post[] }) {
  const cats = [
    "All",
    ...Array.from(new Set(posts.map((p) => (p.source === "medium" ? "Medium" : p.category)))),
  ];
  const [cat, setCat] = useState("All");
  const list =
    cat === "All"
      ? posts
      : posts.filter((p) => (p.source === "medium" ? "Medium" : p.category) === cat);
  const top = cat === "All" ? (list.find((p) => p.featured) ?? list[0]) : undefined;
  const rest = list.filter((p) => p !== top);

  if (!posts.length)
    return (
      <p className="mx-auto max-w-7xl px-6 py-24 text-center text-muted md:px-10">
        The first posts are on the way. Subscribe below to get them first.
      </p>
    );

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter posts">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-colors ${
              cat === c ? "border-fg bg-fg text-canvas" : "border-line text-muted hover:text-fg"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      {top && (
        <div className="mb-4">
          <Card p={top} big />
        </div>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        {rest.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
    </div>
  );
}