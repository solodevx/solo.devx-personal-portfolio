"use client";

import { useEffect, useRef, useState } from "react";
import { Alien } from "../alien";
import { tools } from "../data";

const LEVEL = ["", "EASY", "STEADY", "SOLID", "DEEP", "HARDCORE"];
// Spinning sun video: disc centre and radius in video pixels
const SUN = { w: 800, h: 800, cx: 405, cy: 402, r: 280 };
const N = tools.length;
const wrap = (v: number) => ((v % N) + N) % N;
const smooth = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* The sun glides in from the right after "How I work"; the tool wheel wraps
   around its edge and loops forever. Scrolling over the sun turns the wheel. */
export function Tools() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLVideoElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const st = useRef({ off: 0, target: 0, ready: 0, sp: 0 });
  const [active, setActive] = useState(0);

  useEffect(() => {
    const S = st.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const tr = track.current!.getBoundingClientRect();
      if (tr.bottom < -200 || tr.top > innerHeight * 1.5) return;
      const W = stage.current!.clientWidth,
        H = stage.current!.clientHeight;
      const raw = Math.max(0, Math.min(1, -tr.top / Math.max(1, tr.height - innerHeight)));
      S.sp += (raw - S.sp) * (reduce ? 1 : 0.075);
      const p = S.sp;
      const e = reduce ? 1 : smooth(0, 0.62, p);
      S.ready = e;
      const small = W < 760;
      const sr = small ? W * 0.8 : Math.min(H * 0.62, W * 0.42);
      const cx1 = W + sr * (small ? 0.62 : 0.38),
        cy1 = H / 2;
      // starts as a horizon under the flight plan, then rises and swings to the right
      const cx0 = W / 2,
        cy0 = H + sr * 0.62,
        s0 = small ? 1.1 : 1.35;
      const arc = Math.sin(e * Math.PI) * sr * 0.12;
      const cx = cx0 + (cx1 - cx0) * e,
        cy = cy0 + (cy1 - cy0) * e - arc;
      const k = (sr * (s0 + (1 - s0) * e)) / SUN.r;
      const vid = sun.current!;
      vid.style.width = `${SUN.w * k}px`;
      vid.style.height = `${SUN.h * k}px`;
      vid.style.transform = `translate3d(${cx - SUN.cx * k}px, ${cy - SUN.cy * k}px, 0)`;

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
      stage.current!.querySelectorAll<HTMLElement>(".tools-head,.sun-tag,.wheel-hint").forEach((el) => (el.style.opacity = fadeIn));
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
          <video ref={sun} className="sun-img" src="/studio/sun-spin.mp4" poster="/studio/sun-poster.webp" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
          <header className="tools-head">
            <p className="kick mono">05 · TOOLS</p>
            <Alien as="h2" text="Tools I use." />
          </header>
          <div className="wheel" role="listbox" aria-label="Tools" aria-activedescendant={`tool-${active}`}>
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
          <p className="wheel-hint mono">SCROLL OVER THE SUN TO TURN</p>
        </div>
      </div>
    </section>
  );
}
