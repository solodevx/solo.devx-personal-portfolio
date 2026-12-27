"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const css = `
.nf-top{clip-path:inset(0 0 52% 0);transform:translate(-.06em,-.02em) rotate(-4deg);animation:nf-jolt 4s infinite}
.nf-bottom{clip-path:inset(48% 0 0 0);transform:translate(.05em,.03em) rotate(3deg)}
@keyframes nf-jolt{0%,92%,100%{transform:translate(-.06em,-.02em) rotate(-4deg)}94%{transform:translate(-.11em,-.05em) rotate(-7deg)}96%{transform:translate(-.03em,0) rotate(-2deg)}}
.nf-caret{animation:nf-caret 1s steps(1) infinite}
@keyframes nf-caret{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.nf-top,.nf-caret{animation:none}}
`;

export default function NotFound() {
  // The missing address, read in the browser (the 404 page itself is built ahead of time)
  const path = useSyncExternalStore(
    () => () => {},
    () => window.location.pathname,
    () => ""
  );

  return (
    <main className="relative flex min-h-svh items-center overflow-hidden px-6 pb-24 pt-32 md:px-10">
      <style>{css}</style>
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent">ERROR 404</p>

        <h1
          aria-label="404"
          className="headline flex select-none text-[clamp(7rem,28vw,22rem)] leading-[0.8]"
        >
          <span aria-hidden>4</span>
          <span aria-hidden className="relative inline-block">
            <span className="invisible">0</span>
            <span className="nf-top absolute inset-0 text-accent">0</span>
            <span className="nf-bottom absolute inset-0">0</span>
          </span>
          <span aria-hidden>4</span>
        </h1>

        <h2 className="mt-10 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-tight">
          This page broke.
        </h2>
        <p className="mt-3 max-w-md text-muted">
          Either it never existed, or I broke it on purpose. Either way, there&apos;s nothing here.
        </p>
        <p className="mt-6 font-mono text-sm text-muted">
          <span className="text-accent">$</span> GET {path}{" "}
          <span className="text-[#ef4444]">→ 404 Not Found</span>
          <span
            className="nf-caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent"
            aria-hidden
          />
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-btn bg-brand px-7 py-4 font-mono text-xs tracking-[0.2em] text-white transition-opacity hover:opacity-90"
          >
            BACK HOME
          </Link>
          <Link
            href="/#contact"
            className="rounded-btn border border-line px-7 py-4 font-mono text-xs tracking-[0.2em] text-fg transition-colors hover:border-accent"
          >
            CONTACT ME
          </Link>
        </div>
      </div>
    </main>
  );
}