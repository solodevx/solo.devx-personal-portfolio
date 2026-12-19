"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const MENU: [string, string][] = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["How I work", "#process"],
  ["Tools", "#tools"],
  ["FAQ", "#faq"],
  ["Get a quote", "#quote"],
  ["After hours", "#after-hours"],
];
import { startStudioHero } from "./hero-engine";

function GlobeTime() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Lagos",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    const first = setTimeout(f, 0);
    const id = setInterval(f, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return <b>{t}</b>;
}

export function StudioHero() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [tip, setTip] = useState(false);

  // Phones: tap the globe to see the time for a few seconds
  useEffect(() => {
    const g = root.current?.querySelector<HTMLCanvasElement>("#globe");
    if (!g) return;
    let x0 = 0,
      moved = 0;
    const down = (e: PointerEvent) => {
      x0 = e.clientX;
      moved = 0;
    };
    const move = (e: PointerEvent) => (moved = Math.max(moved, Math.abs(e.clientX - x0)));
    const up = () => moved < 5 && setTip((v) => !v);
    g.addEventListener("pointerdown", down);
    g.addEventListener("pointermove", move);
    g.addEventListener("pointerup", up);
    return () => {
      g.removeEventListener("pointerdown", down);
      g.removeEventListener("pointermove", move);
      g.removeEventListener("pointerup", up);
    };
  }, []);
  useEffect(() => {
    if (!tip) return;
    const id = setTimeout(() => setTip(false), 4000);
    return () => clearTimeout(id);
  }, [tip]);

  useEffect(() => {
    if (!root.current) return;
    return startStudioHero(root.current);
  }, []);

  return (
    <div ref={root}>
      <canvas id="gl" aria-hidden="true" />
      <div id="cur" data-mode="space" data-boost="0" aria-hidden="true">
        <div className="cur-ring">
          <span className="tk tl" />
          <span className="tk tr" />
          <span className="tk bl" />
          <span className="tk br" />
        </div>
        <div className="cur-ibeam" />
        <div className="cur-grab">
          <span />
          <span />
        </div>
        <div className="cur-core" />
      </div>

      <nav>
        <div className="left">
          <canvas id="globe" title="Drag to spin" />
          <div className="clock mono">
            <b id="time">--:--:--</b>
            <br />
            LAGOS · WAT <span>· GMT+1</span>
          </div>
          <div className={`gtip mono${tip ? " on" : ""}`} aria-hidden={!tip}>
            <GlobeTime /> WAT
          </div>
        </div>
        <a className="mid" href="#hero" aria-label="Studio home">
          <svg viewBox="267 197 166 306" aria-hidden="true">
            <path
              fill="#3319a4"
              d="M350.297 300.5L328.578 290.481L267 262.076V319.994L350.297 352.532V300.5Z"
            />
            <path
              fill="#ece9fb"
              d="M432.293 232.141V197L267 262.076L328.578 290.481L432.293 232.141Z"
            />
            <path
              fill="#ece9fb"
              d="M432.293 388.975V352.532L267 442.988V502.207L432.293 388.975Z"
            />
          </svg>
          <span className="mono sd">SOLO.DEVX</span>
          <span className="mono st">STUDIO</span>
        </a>
        <div className="right">
          <Link className="ghost" href="/" data-earth>
            ← BACK TO EARTH
          </Link>
          <a className="cta" href="#quote">
            GET A QUOTE
          </a>
          <button
            type="button"
            className="burger mono"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "CLOSE" : "MENU"}
          </button>
        </div>
      </nav>
      <div className={`mmenu${menu ? " open" : ""}`} aria-hidden={!menu}>
        <ul>
          {MENU.map(([l, h], i) => (
            <li key={h} style={{ transitionDelay: menu ? `${80 + i * 45}ms` : "0ms" }}>
              <a href={h} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
                <span className="mono">0{i + 1}</span>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <Link className="mmenu-earth mono" href="/" data-earth tabIndex={menu ? 0 : -1}>
          ← BACK TO EARTH
        </Link>
      </div>

      <section id="hero">
        <div className="stick">
          {/* A small astronaut going up for a dunk, floating in the dust; it drifts off as you scroll in */}
          <div className="hero-astro" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/studio/art/astro-dunk.webp" alt="" data-depth="1.6" />
          </div>
          <div className="copy" id="copy">
            <div className="kick mono">WEBSITES · WEB APPS · SECURITY · AI</div>
            <h1 aria-live="off">
              <span id="head">
                Built to
                <br />
                last.
              </span>
            </h1>
          </div>
          <div className="status" id="status">
            <span className="mono">
              <span className="dot" />
              STATUS
            </span>
            <b>Taking new projects</b>
            <a href="#quote">Request a quote →</a>
          </div>
          <div className="hint mono" id="hint">
            MOVE THE MOUSE · SCROLL TO ENTER
          </div>
        </div>
      </section>
    </div>
  );
}