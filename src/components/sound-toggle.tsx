"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { HiOutlineSpeakerWave, HiOutlineSpeakerXMark } from "react-icons/hi2";

/*
  Ambient sound toggle.
  - Off by default (browsers block sound until the visitor clicks anyway).
  - Low volume, fades in and out, loops with no gap (Web Audio, not <audio>).
  - Remembers the visitor's choice; if they had it on, it starts again on their first click anywhere.
*/

const SRC = "/audio/ambient.mp3";
const VOLUME = 0.12; // quiet background level (0–1)
const KEY = "solodevx-sound";

// The saved choice lives in localStorage; this tiny store lets React read it safely
const listeners = new Set<() => void>();
const soundPref = {
  get: () => {
    try {
      return localStorage.getItem(KEY) === "on";
    } catch {
      return false;
    }
  },
  set: (v: boolean) => {
    try {
      localStorage.setItem(KEY, v ? "on" : "off");
    } catch {}
    listeners.forEach((l) => l());
  },
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};

export function SoundToggle() {
  // Server render: always "off" (no localStorage there); the browser then reads the real value
  const on = useSyncExternalStore(
    soundPref.subscribe,
    soundPref.get,
    () => false,
  );
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);
  const bufRef = useRef<AudioBuffer | null>(null);

  const start = async () => {
    const ctx = ctxRef.current ?? new AudioContext();
    ctxRef.current = ctx;
    if (ctx.state === "suspended") await ctx.resume();
    if (!bufRef.current) {
      const res = await fetch(SRC);
      bufRef.current = await ctx.decodeAudioData(await res.arrayBuffer());
    }
    if (srcRef.current || !soundPref.get()) return; // already playing, or switched off while loading
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 1.2); // fade in
    const src = ctx.createBufferSource();
    src.buffer = bufRef.current;
    src.loop = true;
    src.connect(gain).connect(ctx.destination);
    src.start();
    srcRef.current = src;
    gainRef.current = gain;
  };

  const stop = () => {
    const ctx = ctxRef.current;
    const src = srcRef.current;
    const gain = gainRef.current;
    if (!ctx || !src || !gain) return;
    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6); // fade out
    src.stop(ctx.currentTime + 0.65);
    srcRef.current = null;
    gainRef.current = null;
  };

  const toggle = () => {
    const next = !on;
    soundPref.set(next);
    if (next) void start();
    else stop();
  };

  // Returning visitor who left it on → resume on their first click/tap/key anywhere
  useEffect(() => {
    if (!soundPref.get()) return;
    const resume = () => {
      void start();
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      stop();
    };
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn background sound off" : "Turn background sound on"}
      title={on ? "Sound on" : "Sound off"}
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-fg"
    >
      {on ? (
        <HiOutlineSpeakerWave className="h-4 w-4" />
      ) : (
        <HiOutlineSpeakerXMark className="h-4 w-4" />
      )}
    </button>
  );
}