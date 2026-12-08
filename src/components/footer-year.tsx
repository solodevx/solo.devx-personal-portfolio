"use client";

import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

// The server writes "2026"; the visitor's browser swaps in the real current year
export function FooterYear() {
  const year = useSyncExternalStore(
    noSubscribe,
    () => String(new Date().getFullYear()), // in the browser
    () => "2026", // on the server
  );
  return <>{year}</>;
}