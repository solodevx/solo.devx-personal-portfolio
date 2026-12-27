"use client";

import { useEffect, useRef, useState } from "react";
import { Alien } from "../alien";
import { tools } from "../data";

const LEVEL = ["", "EASY", "STEADY", "SOLID", "DEEP", "HARDCORE"];
// Earth (flipped, dark overlay): centre and radius of the globe in image pixels. The wheel wraps around its edge.
const SUN = { w: 1472, h: 2616, cx: 1607, cy: 1457, r: 1264 };
// Sunrise horizon picture: where the horizon line sits (fraction of its height)
const RISE = { w: 1472, h: 2000, horizon: 0.735 };
const N = tools.length;
const wrap = (v: number) => ((v % N) + N) % N;
const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* After the flight plan: a sunrise rises over Earth's horizon, we zoom through it,
   Earth settles on the right with the tool wheel around its edge, and a tiny astronaut drifts in.
   Scrolling over Earth turns the wheel. */
export function Tools() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLImageElement>(null);
  const rise = useRef<HTMLImageElement>(null);
  const astro = useRef<HTMLImageElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const st = useRef({ off: 0, target: 0, ready: 0, sp: 0 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const S = st.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      // Leaving the Studio removes these parts; skip the frame instead of crashing
      if (!track.current || !stage.current || !rise.current || !sun.current || !astro.current)
        return;
      const tr = track.current.getBoundingClientRect();
      if (tr.bottom < -200 || tr.top > innerHeight * 1.5) return;
      const W = stage.current!.clientWidth,
        H = stage.current!.clientHeight;
      const raw = Math.max(0, Math.min(1, -tr.top / Math.max(1, tr.height - innerHeight)));
      S.sp += (raw - S.sp) * (reduce ? 1 : 0.075);
      const p = S.sp;
      const e = reduce ? 1 : smooth(0.22, 0.62, p);
      S.ready = e;
      const small = W < 760;
      const t = performance.now() / 1000;
      const sr = small ? W * 0.8 : Math.min(H * 0.62, W * 0.42);

      // 1. A sunrise over Earth's horizon rises under the flight plan, then we zoom through it
      const up = reduce ? 1 : smooth(0, 0.22, p),
        thru = reduce ? 1 : smooth(0.24, 0.5, p);
      const rw = Math.max(W, H * 0.9),
        rh = (rw * RISE.h) / RISE.w;
      const hy = H * (1.3 - 0.52 * up); // where the horizon line sits on screen
      const zoom = 1 + thru * 0.9;
      const rs = rise.current!;
      rs.style.width = `${rw}px`;
      rs.style.transform = `translate3d(${(W - rw) / 2}px, ${hy - rh * RISE.horizon}px, 0) scale(${zoom})`;
      rs.style.transformOrigin = `50% ${RISE.horizon * 100}%`;
      rs.style.opacity = String(1 - thru);

      // 2. Earth glides in from the right and settles with its edge on screen
      const cx1 = W + sr * (small ? 0.62 : 0.38),
        cy = H / 2;
      const cx = cx1 + sr * 1.7 * (1 - e);
      const k = sr / SUN.r;
      const vid = sun.current!;
      vid.style.width = `${SUN.w * k}px`;
      vid.style.height = `${SUN.h * k}px`;
      vid.style.transform = `translate3d(${cx - SUN.cx * k}px, ${cy - SUN.cy * k}px, 0)`;
      vid.style.opacity = String(smooth(0.2, 0.5, p));

      // 3. A tiny astronaut drifts in, coming closer as you scroll (feels 3D)
      const near = smooth(0.42, 0.75, p);
      const ax = small ? W * 0.04 : W * 0.44,
        ay = small ? H * 0.3 : H * 0.24;
      const as = astro.current!;
      const sz = (small ? 0.55 : 0.7) + near * 0.45;
      as.style.opacity = String(near);
      as.style.transform = `translate3d(${ax + Math.sin(t * 0.4) * 18}px, ${ay + Math.sin(t * 0.7) * 12 + (1 - near) * 60}px, 0) rotate(${Math.sin(t * 0.25) * 14 - 8}deg) scale(${sz})`;

      S.off += (S.target - S.off) * (reduce ? 1 : 0.1);
      const RW = sr + (small ? 16 : 24),
        step = small ? 0.2 : 0.13,
        show = smooth(0.55, 0.8, p),
        on = wrap(Math.round(S.off));
      items.current.forEach((el, i) => {
        if (!el) return;
        const d = wrap(i - S.off + N / 2) - N / 2,
          a = Math.PI + d * step,
          op = Math.max(0, 1 - Math.abs(d) * 0.2) * show;
        el.style.transform = `translate(${cx + Math.cos(a) * RW}px, ${cy + Math.sin(a) * RW}px) rotate(${a - Math.PI}rad) translate(-100%, -50%)`;
        el.style.opacity = String(op);
        el.style.visibility = op <= 0.01 ? "hidden" : "visible";
        el.classList.toggle("on", on === i);
      });

      const fadeIn = String(show);
      stage
        .current!.querySelectorAll<HTMLElement>(".tools-head,.sun-tag,.wheel-hint")
        .forEach((el) => (el.style.opacity = fadeIn));
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Turning the wheel: only over the sun side; the left side scrolls the page
  useEffect(() => {
    const S = st.current;
    const el = stage.current!;
    const set = (v: number) => {
      S.target = v;
      setActive(wrap(Math.round(v)));
    };
    const onSunSide = (clientX: number) => clientX > el.getBoundingClientRect().width * 0.45;
    const onWheel = (e: WheelEvent) => {
      if (S.ready < 0.98 || !onSunSide(e.clientX)) return;
      e.preventDefault();
      set(S.target + Math.sign(e.deltaY) * 0.5);
    };
    let ty = 0,
      tx = 0;
    const ts = (e: TouchEvent) => {
      ty = e.touches[0].clientY;
      tx = e.touches[0].clientX;
    };
    const tm = (e: TouchEvent) => {
      if (S.ready < 0.98 || !onSunSide(tx)) return;
      e.preventDefault();
      const dy = ty - e.touches[0].clientY;
      ty = e.touches[0].clientY;
      set(S.target + dy / 40);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm);
    };
  }, []);

  const pick = (i: number) => {
    const S = st.current;
    S.target += wrap(i - S.target + N / 2) - N / 2;
    setActive(i);
  };
  const a = tools[active];

  return (
    <section id="tools" className="tools" data-sec="tools">
      <div className="tools-track" ref={track}>
        <div className="tools-stage" ref={stage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            ref={rise}
            className="rise-img"
            src="/studio/art/earth-sunrise.webp"
            alt=""
            aria-hidden="true"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            ref={sun}
            className="sun-img"
            src="/studio/art/earth-limb.webp"
            alt=""
            aria-hidden="true"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            ref={astro}
            className="tiny-astro"
            src="/studio/art/astro-tiny.webp"
            alt=""
            aria-hidden="true"
          />
          <header className="tools-head">
            <p className="kick mono">04 · TOOLS</p>
            <Alien as="h2" text="Tools I use." />
          </header>
          <div
            className="wheel"
            role="listbox"
            aria-label="Tools"
            aria-activedescendant={`tool-${active}`}
          >
            {tools.map((t, i) => (
              <button
                key={t.name}
                id={`tool-${i}`}
                role="option"
                aria-selected={i === active}
                ref={(el) => {
                  items.current[i] = el;
                }}
                onClick={() => pick(i)}
              >
                {t.name}
              </button>
            ))}
          </div>
          <div className="sun-tag">
            <div className="sun-card" key={a.name}>
              <p className="mono">
                {a.kind === "build" ? "BUILD" : "SECURITY"} · {LEVEL[a.level]}
              </p>
              <p className="sun-name">{a.name}</p>
              <p className="sun-is">{a.note}</p>
            </div>
          </div>
          <p className="wheel-hint mono">SCROLL OVER EARTH TO TURN</p>
        </div>
      </div>
    </section>
  );
}