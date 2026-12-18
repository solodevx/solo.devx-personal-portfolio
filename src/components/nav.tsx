"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { modeStore, useMode } from "@/lib/mode-store";
import { SoundToggle } from "./sound-toggle";
import { NavGlobe } from "./nav-globe";

/* ---------- Live Lagos clock (24-hour, with seconds) ---------- */
// Shows "--:--:--" on the server so server & browser HTML match
const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const lagosTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Africa/Lagos",
  }).format(new Date());
const useLagosTime = () => useSyncExternalStore(subscribe, lagosTime, () => "--:--:--");

function LagosClock() {
  const time = useLagosTime();
  return (
    <span className="font-mono text-[11px] leading-snug tracking-[0.08em] text-muted tabular-nums">
      <b className="text-sm font-medium tracking-[0.04em] text-fg">{time}</b>
      <br />
      LAGOS · WAT · GMT+1
    </span>
  );
}

// Phones: tap the globe to see the time for a few seconds
function GlobeTime({ show }: { show: boolean }) {
  const time = useLagosTime();
  return (
    <span
      aria-hidden={!show}
      className={`pointer-events-none absolute left-0 top-full mt-2 whitespace-nowrap rounded-full border border-line bg-canvas/90 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-muted tabular-nums backdrop-blur-md transition-all duration-300 sm:hidden ${
        show ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
      }`}
    >
      <b className="font-medium text-fg">{time}</b> WAT
    </span>
  );
}

/* ---------- BUILD | BREAK switch ---------- */
function ModeSwitch() {
  const mode = useMode();
  const current = mode === "break" ? "break" : "build";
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
          onClick={() => modeStore.set(m)}
          aria-pressed={current === m}
          className={`rounded-full px-3 py-1.5 uppercase transition-colors ${
            current === m ? "bg-fg text-canvas" : "text-muted hover:text-fg"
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
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(false);
  useEffect(() => {
    if (!tip) return;
    const id = setTimeout(() => setTip(false), 4000);
    return () => clearTimeout(id);
  }, [tip]);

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
        <nav className="mx-auto grid h-16 max-w-7xl sm:h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-6 px-6 md:px-10">
          {/* Left: globe + live clock */}
          <div className="relative flex items-center gap-3">
            <NavGlobe className="h-11! w-11! sm:h-[58px]! sm:w-[58px]!" onTap={() => setTip((v) => !v)} />
            <div className="hidden sm:block">
              <LagosClock />
            </div>
            <GlobeTime show={tip} />
          </div>

          {/* Centre: logo */}
          <Link
            href="/"
            aria-label="solo.devx home"
            className="logo-link flex items-center justify-self-center"
            onClick={() => setOpen(false)}
          >
            <Logo mode="nav" className="h-12 w-auto" />
          </Link>

          {/* Right (desktop) */}
          <div className="hidden items-center justify-end gap-5 md:flex">
            <Link href="/studio" className="text-sm text-muted transition-colors hover:text-fg">
              Studio
            </Link>
            <Link href="/blog" className="text-sm text-muted transition-colors hover:text-fg">
              Blog
            </Link>
            <ModeSwitch />
            <SoundToggle />
            <ThemeToggle />
            <Link
              href="/#contact"
              className="rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
            >
              Let&apos;s talk →
            </Link>
          </div>

          {/* Right (mobile) */}
          <div className="flex items-center justify-end gap-3 md:hidden">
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
