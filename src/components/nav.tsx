"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

/* ---------- Live Lagos clock ---------- */
// Ticks every 10s; shows "--:--" on the server so server & browser HTML match
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 10_000);
  return () => clearInterval(id);
};
const lagosTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Africa/Lagos",
  }).format(new Date());

function LagosClock() {
  const time = useSyncExternalStore(subscribe, lagosTime, () => "--:--");
  return (
    <span className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted">
      <span
        className="h-1.5 w-1.5 rounded-full bg-green-400"
        aria-hidden="true"
      />
      LAGOS {time} WAT
    </span>
  );
}

/* ---------- BUILD | BREAK switch ---------- */
function ModeSwitch() {
  const [mode, setMode] = useState<"build" | "break">("build");
  const pick = (m: "build" | "break") => setMode(m);

  // After each change, write the mode onto <html> (the X-ray effect will read it later)
  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);
  return (
    <div
      role="group"
      aria-label="Site mode"
      className="flex rounded-full border border-line p-1 font-mono text-[11px] tracking-[0.15em]"
    >
      {(["build", "break"] as const).map((m) => (
        <button
          key={m}
          type="button"
          onClick={() => pick(m)}
          aria-pressed={mode === m}
          className={`rounded-full px-3 py-1.5 uppercase transition-colors ${
            mode === m ? "bg-fg text-canvas" : "text-muted hover:text-fg"
          }`}
        >
          {m}
        </button>
      ))}
    </div>
  );
}

/* ---------- Nav ---------- */
const menuLinks = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/studio", label: "Studio" },
  { href: "/blog", label: "Scripta" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  // Full-screen menu: lock page scroll + close with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/70 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
          {/* Left: logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            <Logo className="h-7 w-auto" />
            <span className="font-mono text-sm tracking-wide">solo.devx</span>
          </Link>

          {/* Middle: live clock (desktop) */}
          <div className="hidden lg:block">
            <LagosClock />
          </div>

          {/* Right (desktop) */}
          <div className="hidden items-center gap-5 md:flex">
            <Link
              href="/studio"
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              Studio
            </Link>
            <Link
              href="/blog"
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              Scripta
            </Link>
            <ModeSwitch />
            <ThemeToggle />
            <Link
              href="/#contact"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
            >
              Let&apos;s talk →
            </Link>
          </div>

          {/* Right (mobile) */}
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="font-mono text-xs uppercase tracking-[0.2em]"
            >
              Menu
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-60 flex flex-col bg-canvas px-6 pb-10 pt-5 md:hidden"
        >
          <div className="flex items-center justify-between">
            <LagosClock />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.2em]"
            >
              Close
            </button>
          </div>

          <ul className="mt-16 flex flex-col gap-4">
            {menuLinks.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="headline text-5xl">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center justify-between">
            <ModeSwitch />
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-canvas"
            >
              Let&apos;s talk →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}