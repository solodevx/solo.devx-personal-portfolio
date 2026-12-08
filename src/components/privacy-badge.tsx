"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function PrivacyBadge() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close with Escape or by clicking anywhere else
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Privacy check"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-accent transition-colors hover:border-accent"
      >
        {/* shield with a tick */}
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Privacy check"
          className="absolute bottom-11 left-0 z-20 w-72 rounded-card border border-line bg-surface p-5 shadow-2xl"
        >
          <p className="mb-3 font-mono text-[11px] tracking-[0.15em] text-accent">
            PRIVACY CHECK
          </p>
          <ul className="flex flex-col gap-1.5 text-sm">
            <li>✓ No cookies</li>
            <li>✓ No ads or trackers</li>
            <li>✓ Anonymous visit counts only</li>
          </ul>
          <Link
            href="/privacy"
            className="mt-4 inline-block font-mono text-xs text-accent underline-offset-4 hover:underline"
          >
            Read the privacy note →
          </Link>
        </div>
      )}
    </div>
  );
}