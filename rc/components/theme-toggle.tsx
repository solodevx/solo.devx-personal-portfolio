"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle light and dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex h-9 items-center rounded-full border border-line px-4 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
    >
      <span className="dark:hidden">Mode: Light</span>
      <span className="hidden dark:inline">Mode: Dark</span>
    </button>
  );
}