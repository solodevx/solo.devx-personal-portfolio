import { useSyncExternalStore } from "react";

// "fixed" = BUILD pressed after a BREAK (shows the repair log)
export type Mode = "build" | "break" | "fixed";

let mode: Mode = "build";
const listeners = new Set<() => void>();

export const modeStore = {
  get: () => mode,
  set: (next: "build" | "break") => {
    if (next === "build" && mode === "build") return;
    mode = next === "build" ? "fixed" : "break";
    listeners.forEach((l) => l()); // tell everyone listening
  },
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

// Any component can call useMode() to read it and re-render when it changes
export function useMode() {
  return useSyncExternalStore(
    modeStore.subscribe,
    modeStore.get,
    () => "build" as Mode,
  );
}