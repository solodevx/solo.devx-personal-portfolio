"use client";

import { usePathname } from "next/navigation";

// Main-site extras (nav, footer, cursor, chat) are hidden on /studio and /admin
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio") || pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}

// Things the blog doesn't need (custom cursor, chat bot, main footer)
export function NotOnBlog({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/blog")) return null;
  return <>{children}</>;
}

// Only on the blog
export function OnlyOnBlog({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (!pathname?.startsWith("/blog")) return null;
  return <>{children}</>;
}