"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { modeStore, useMode } from "@/lib/mode-store";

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

// Each letter is its own box so physics can move it
function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          data-letter
          className="inline-block will-change-transform"
        >
          {ch}
        </span>
      ))}
    </>
  );
}

/* ---------- Matrix console ---------- */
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

// Same "random" glyphs on every render (pure function, no Math.random)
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
      className={`xr-panel ${mode === "fixed" ? "is-fixed" : "is-broken"} absolute left-6 top-20 z-40 h-[min(60svh,26rem)] w-[min(62vw,13rem)] md:left-10 md:top-24 md:h-[min(70svh,30rem)] md:w-60`}
    >
      {/* faint matrix rain behind the text */}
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

      {/* border only in a couple of places */}
      <span aria-hidden="true" className="xr-corner xr-corner-tr" />
      <span aria-hidden="true" className="xr-corner xr-corner-bl" />

      <div className="relative flex flex-col gap-2.5 p-4 font-mono text-[11px] leading-relaxed">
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

  // Physics: when broken, letters fall and pile up; when fixed, they fly home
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

      // the avatar is solid: letters land on and around him
      const av = section.querySelector<HTMLElement>("[data-avatar]");
      if (av) {
        const r = av.getBoundingClientRect();
        Composite.add(
          engine.world,
          Bodies.rectangle(
            r.left - box.left + r.width / 2,
            r.top - box.top + r.height * 0.62,
            r.width * 0.5,
            r.height * 0.76,
            {
              isStatic: true,
              chamfer: { radius: 60 },
            },
          ),
        );
      }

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
      let last = performance.now();
      const tick = (now: number) => {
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

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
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
      className="hero-bg relative flex min-h-svh flex-col overflow-hidden px-6 pb-8 pt-24 md:block md:px-10"
    >
      {/* BUILD IT. (click = build) */}
      <button
        type="button"
        onClick={() => {
          setSide("build");
          modeStore.set("build");
        }}
        className="relative z-20 self-start text-left md:absolute md:left-[6%] md:top-[28%]"
      >
        <span
          className={`hero-label mb-3 block font-mono text-xs tracking-widest ${side === "build" ? "is-on" : ""}`}
        >
          01 — THE BUILDER
        </span>
        <span
          className={`hero-word headline block text-[clamp(3.5rem,8.5vw,10rem)] ${side === "build" ? "is-on" : ""}`}
        >
          <Letters text="BUILD" />
          <br />
          <Letters text="IT." />
        </span>
      </button>

      {/* Avatar */}
      <div
        data-avatar
        className="relative z-25 mx-auto my-4 w-[min(70vw,300px)] md:absolute md:bottom-[14%] md:left-1/2 md:my-0 md:w-[min(30vw,420px)] md:-translate-x-1/2"
      >
        <Image
          src="/avatar/avatar-placeholder.webp"
          alt="3D avatar of Solomon"
          width={960}
          height={1200}
          priority
          className="h-auto w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 65%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to right, transparent 0%, #000 22%, #000 78%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 65%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
      </div>

      {/* BREAK IT. (click = break) */}
      <button
        type="button"
        onClick={() => {
          setSide("break");
          modeStore.set("break");
        }}
        className="relative z-20 self-end text-right md:absolute md:right-[6%] md:top-[34%]"
      >
        <span
          className={`hero-label mb-3 block font-mono text-xs tracking-widest ${side === "break" ? "is-on" : ""}`}
        >
          02 — THE BREAKER
        </span>
        <span
          className={`hero-word headline block text-[clamp(3.5rem,8.5vw,10rem)] ${side === "break" ? "is-on" : ""}`}
        >
          <Letters text="BREAK" />
          <br />
          <Letters text="IT." />
        </span>
      </button>

      {mode !== "build" && <Console mode={mode} />}

      {/* Bottom text + button */}
      <div className="relative z-30 mt-auto flex flex-col gap-5 pt-8 md:absolute md:inset-x-10 md:bottom-8 md:flex-row md:items-end md:justify-between md:pt-0">
        <div className="max-w-sm">
          <p className="mb-2 font-mono text-[11px] tracking-widest text-accent">
            SOLOMON ISU · SOLO.DEVX
          </p>
          <p aria-live="polite" className="text-[15px] leading-relaxed">
            {c.text}
          </p>
        </div>
        <Link
          href={c.href}
          className="inline-flex w-fit items-center whitespace-nowrap rounded-full border border-line bg-tint px-5 py-3.5 text-sm font-medium"
        >
          {c.cta}
        </Link>
      </div>
    </section>
  );
}