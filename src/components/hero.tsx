"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { modeStore, useMode } from "@/lib/mode-store";
import { AvatarTurn } from "./avatar-turn";

type Side = "mid" | "build" | "break";

const copy: Record<Side, { text: string; cta: string; href: string }> = {
  mid: {
    text: "Hi, I’m Solomon. I build for the web, and I’m learning how it breaks. Move your cursor — pick a side.",
    cta: "Can’t decide? Scroll ↓",
    href: "#about",
  },
  build: {
    text: "Full-stack developer. Fast, clean websites and web apps with React, Next.js and Tailwind — for real clients.",
    cta: "See what I’ve built →",
    href: "#work",
  },
  break: {
    text: "Learning cybersecurity: how websites get attacked, so the ones I build don’t.",
    cta: "Follow the security journey →",
    href: "#security",
  },
};

// Each letter is its own box so physics can move it.
// The LETTERS are the only things you can click (not the space around them).
function Letters({
  text,
  onActivate,
  onHover,
}: {
  text: string;
  onActivate: () => void;
  onHover: () => void;
}) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          data-letter
          data-cursor
          onClick={onActivate}
          onPointerEnter={onHover}
          className="pointer-events-auto inline-block will-change-transform"
        >
          {ch}
        </span>
      ))}
    </>
  );
}

/* ---------- Matrix console (behind the avatar) ---------- */
const breakLog = [
  "> runtime.exec('break')",
  "TypeError: Cannot read properties of undefined (reading 'layout')",
  "Uncaught GravityError: gravity was not supposed to be on",
  "Warning: this worked on my machine",
  "ReferenceError: 'BUILD' is not defined",
  "FATAL: hero.tsx has left the chat",
];
const fixLog = [
  "> npm run build",
  "- const layout = undefined",
  "+ const layout = measure(hero)",
  "- gravity = 9.8",
  "+ gravity = 0",
  "✓ letters restored",
  "✓ compiled in 0.42s",
  "Fixed. Nothing to see here.",
];

const GLYPHS = "01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ<>/{}=+*#";
const glyphAt = (i: number) => {
  let h = Math.imul(i + 7, 2654435761);
  h ^= h >>> 15;
  return GLYPHS[(h >>> 0) % GLYPHS.length];
};
const rainColumns = Array.from({ length: 9 }, (_, c) =>
  Array.from({ length: 28 }, (_, r) => glyphAt(c * 97 + r)).join("\n"),
);

function Console({ mode }: { mode: "break" | "fixed" }) {
  const log = mode === "break" ? breakLog : fixLog;
  return (
    <div
      key={mode}
      role="status"
      className={`xr-panel ${mode === "fixed" ? "is-fixed" : "is-broken"}`}
    >
      <div aria-hidden="true" className="xr-rain">
        {rainColumns.map((col, i) => (
          <pre
            key={i}
            style={{
              animationDelay: `${-i * 0.7}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
          >
            {col + "\n" + col}
          </pre>
        ))}
      </div>
      <span aria-hidden="true" className="xr-corner xr-corner-tr" />
      <span aria-hidden="true" className="xr-corner xr-corner-bl" />
      <div className="relative flex flex-col gap-2.5 p-5 font-mono text-[11px] leading-relaxed">
        {log.map((line, i) => (
          <p
            key={line}
            className="xr-line"
            style={{ animationDelay: `${0.3 + i * 0.35}s` }}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [side, setSide] = useState<Side>("mid");
  const mode = useMode();
  const c = copy[side];

  // Physics: when broken, letters fall and land on things; when fixed, they fly home
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const letters = Array.from(
      section.querySelectorAll<HTMLSpanElement>("[data-letter]"),
    );

    if (mode !== "break") {
      letters.forEach((l) => {
        l.style.transition = "transform 0.9s cubic-bezier(0.6, 0, 0.2, 1)";
        l.style.transform = "";
      });
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop = () => {};

    import("matter-js").then(({ default: Matter }) => {
      if (cancelled) return;
      const { Engine, Bodies, Composite, Body } = Matter;
      type Solid = ReturnType<typeof Bodies.rectangle>;

      const box = section.getBoundingClientRect();
      const W = box.width;
      const H = box.height;
      const engine = Engine.create();
      engine.gravity.y = 1.2;

      // floor + walls just outside the hero
      const t = 200;
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, H + t / 2, W * 2, t, { isStatic: true }),
        Bodies.rectangle(-t / 2, H / 2, t, H * 3, { isStatic: true }),
        Bodies.rectangle(W + t / 2, H / 2, t, H * 3, { isStatic: true }),
      ]);

      // The avatar is solid: a circle for his head, sloped shoulders below.
      // Slippery, so letters hit him, tumble and slide off.
      const av = section.querySelector<HTMLElement>("[data-avatar]");
      if (av) {
        const r = av.getBoundingClientRect();
        const ax = r.left - box.left;
        const ay = r.top - box.top;
        const head = Bodies.circle(
          ax + r.width * 0.47,
          ay + r.height * 0.27,
          r.width * 0.17,
          {
            isStatic: true,
            friction: 0.02,
          },
        );
        const shoulders = Bodies.trapezoid(
          ax + r.width * 0.5,
          ay + r.height * 0.74,
          r.width * 0.96,
          r.height * 0.52,
          0.28,
          {
            isStatic: true,
            friction: 0.02,
          },
        );
        Composite.add(engine.world, [head, shoulders]);
      }

      // Solid page elements that can move or change size:
      // the bottom text, the button, and the scroll rail.
      // Re-measured a few times a second; if one grows (2 → 3 lines),
      // its solid box grows too and pushes the letters sitting on it.
      const solids = new Map<string, Solid>();
      const syncSolid = (key: string, el: Element | null) => {
        const b = section.getBoundingClientRect();
        const r = el?.getBoundingClientRect();
        const old = solids.get(key);
        if (!r || r.width === 0 || r.height === 0) {
          if (old) {
            Composite.remove(engine.world, old);
            solids.delete(key);
          }
          return;
        }
        const x = r.left - b.left + r.width / 2;
        const y = r.top - b.top + r.height / 2;
        if (old) {
          const ow = old.bounds.max.x - old.bounds.min.x;
          const oh = old.bounds.max.y - old.bounds.min.y;
          const same =
            Math.abs(ow - r.width) < 1 &&
            Math.abs(oh - r.height) < 1 &&
            Math.abs(old.position.x - x) < 1 &&
            Math.abs(old.position.y - y) < 1;
          if (same) return;
          Composite.remove(engine.world, old);
        }
        const body = Bodies.rectangle(x, y, r.width, r.height, {
          isStatic: true,
        });
        Composite.add(engine.world, body);
        solids.set(key, body);
      };
      const syncAll = () => {
        syncSolid("copy", section.querySelector("[data-solid='copy']"));
        syncSolid("cta", section.querySelector("[data-solid='cta']"));
        syncSolid("rail", document.querySelector("[data-rail]"));
      };
      syncAll();

      // one physics body per letter, starting exactly where the letter is
      const items = letters.map((el) => {
        el.style.transition = "none";
        const r = el.getBoundingClientRect();
        const cx = r.left - box.left + r.width / 2;
        const cy = r.top - box.top + r.height / 2;
        const body = Bodies.rectangle(cx, cy, r.width * 0.9, r.height * 0.68, {
          restitution: 0.25,
          friction: 0.6,
          chamfer: { radius: 4 },
        });
        Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 5,
          y: -Math.random() * 4,
        });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);
        return { el, body, cx, cy };
      });
      Composite.add(
        engine.world,
        items.map((i) => i.body),
      );

      let raf = 0;
      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        if (++frame % 8 === 0) syncAll(); // ~7 times a second
        Engine.update(engine, Math.min(now - last, 32));
        last = now;
        for (const { el, body, cx, cy } of items) {
          el.style.transform = `translate(${body.position.x - cx}px, ${body.position.y - cy}px) rotate(${body.angle}rad)`;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      stop = () => {
        cancelAnimationFrame(raf);
        Engine.clear(engine);
      };
    });

    return () => {
      cancelled = true;
      stop();
    };
  }, [mode]);

  const buildIt = () => {
    setSide("build");
    modeStore.set("build");
  };
  const breakIt = () => {
    setSide("break");
    modeStore.set("break");
  };

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    // On a letter, that letter's word stays lit (wherever it has fallen)
    if ((e.target as Element).closest("[data-letter]")) return;
    const next: Side = x < 0.4 ? "build" : x > 0.6 ? "break" : "mid";
    if (next !== side) setSide(next);
  };

  const onLeave = () => {
    ref.current?.style.setProperty("--mx", "50%");
    ref.current?.style.setProperty("--my", "35%");
    setSide("mid");
  };

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="hero-bg relative flex min-h-svh select-none flex-col overflow-hidden px-6 pb-8 pt-24 md:block md:px-10"
    >
      {/* Layers, back to front: console 10 · avatar 20 · bottom text 30 · letters 40 */}

      {mode !== "build" && <Console mode={mode} />}

      {/* BUILD IT. — only the letters are clickable */}
      <div className="pointer-events-none relative z-40 self-start text-left md:absolute md:left-[6%] md:top-[28%]">
        {/* keyboard / screen-reader version of the same action */}
        <button
          type="button"
          onClick={buildIt}
          className="sr-only focus:not-sr-only"
        >
          Build it
        </button>
        <span
          className={`hero-label mb-3 block font-mono text-xs tracking-widest ${side === "build" ? "is-on" : ""}`}
        >
          01 — THE BUILDER
        </span>
        <span
          aria-hidden="true"
          className={`hero-word headline block text-[clamp(3.5rem,8.5vw,10rem)] ${side === "build" ? "is-on" : ""}`}
        >
          <Letters
            text="BUILD"
            onActivate={buildIt}
            onHover={() => setSide("build")}
          />
          <br />
          <Letters
            text="IT."
            onActivate={buildIt}
            onHover={() => setSide("build")}
          />
        </span>
      </div>

      {/* Avatar */}
      <div
        data-avatar
        className="pointer-events-none relative z-20 mx-auto my-4 w-[min(82vw,380px)] md:absolute md:bottom-[11%] md:left-1/2 md:my-0 md:w-[min(34vw,480px)] md:-translate-x-1/2"
      >
        <AvatarTurn className="avatar-fade-bottom h-auto w-full" />
      </div>

      {/* BREAK IT. — only the letters are clickable */}
      <div className="pointer-events-none relative z-40 self-end text-right md:absolute md:right-[6%] md:top-[34%]">
        <button
          type="button"
          onClick={breakIt}
          className="sr-only focus:not-sr-only"
        >
          Break it
        </button>
        <span
          className={`hero-label mb-3 block font-mono text-xs tracking-widest ${side === "break" ? "is-on" : ""}`}
        >
          02 — THE BREAKER
        </span>
        <span
          aria-hidden="true"
          className={`hero-word headline block text-[clamp(3.5rem,8.5vw,10rem)] ${side === "break" ? "is-on" : ""}`}
        >
          <Letters
            text="BREAK"
            onActivate={breakIt}
            onHover={() => setSide("break")}
          />
          <br />
          <Letters
            text="IT."
            onActivate={breakIt}
            onHover={() => setSide("break")}
          />
        </span>
      </div>

      {/* Bottom text + button (both solid: letters land on them) */}
      <div className="relative z-30 mt-auto flex flex-col gap-5 pt-8 md:absolute md:inset-x-10 md:bottom-8 md:flex-row md:items-end md:justify-between md:pt-0">
        <div data-solid="copy" className="max-w-sm">
          <p className="mb-2 font-mono text-[11px] tracking-widest text-accent">
            SOLOMON ISU · SOLO.DEVX
          </p>
          <p aria-live="polite" className="text-[15px] leading-relaxed">
            {c.text}
          </p>
        </div>
        <Link
          data-solid="cta"
          href={c.href}
          className="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-line bg-tint px-5 py-3.5 text-sm font-medium"
        >
          {c.cta}
        </Link>
      </div>
    </section>
  );
}