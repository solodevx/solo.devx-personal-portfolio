"use client";

import { useState } from "react";
import { SUBSTACK } from "@/lib/blog-links";

// Sends people to Substack with their email filled in; Substack sends the posts
export function Newsletter({ color = "#e0197d", fg = "#ffffff" }: { color?: string; fg?: string }) {
  const [email, setEmail] = useState("");
  return (
    <section id="newsletter" className="mx-auto max-w-7xl scroll-mt-28 px-6 md:px-10">
      <div
        className="grid gap-8 rounded-[var(--radius-card)] p-8 md:grid-cols-2 md:p-12"
        style={{ background: color, color: fg }}
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-80">
            ● Newsletter
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">
            New posts,
            <br />
            straight to your inbox.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-85">
            New insights on development, security and AI, delivered whenever something new is
            published. No spam. Unsubscribe at any time.
          </p>
        </div>
        <form
          className="flex flex-col justify-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(
              `${SUBSTACK}/subscribe?email=${encodeURIComponent(email)}`,
              "_blank",
              "noopener"
            );
          }}
        >
          <label
            htmlFor="nl-email"
            className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-80"
          >
            Email
          </label>
          <div className="flex gap-2">
            <input
              id="nl-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-w-0 flex-1 rounded-[var(--radius-btn)] border border-current/30 bg-white/10 px-4 py-3 text-sm placeholder:text-current/60 focus:outline-none focus:ring-2 focus:ring-current/40"
            />
            <button
              type="submit"
              className="rounded-[var(--radius-btn)] bg-black px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            >
              Subscribe
            </button>
          </div>
          <p className="text-xs opacity-70">Handled by Substack.</p>
        </form>
      </div>
    </section>
  );
}