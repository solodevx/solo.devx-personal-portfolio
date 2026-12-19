"use client";

import { useState } from "react";
import { Alien } from "../alien";
import { steps } from "../data";
import { StageArt } from "./stage-art";

const art = ["discover", "design", "architect", "build", "moon", "support"] as const;

function Visual({ kind }: { kind: (typeof art)[number] }) {
  if (kind === "moon") return null;
  return (
    <div className={`stage-vis is-${kind}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/studio/stages/${kind}.webp`} alt="" loading="lazy" />
      {kind === "architect" && (
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle cx="50" cy="62" r="34" />
          <circle cx="50" cy="62" r="24" />
          <ellipse cx="50" cy="62" rx="46" ry="18" />
          <path d="M4 62 H96 M50 20 V98" />
        </svg>
      )}
      {kind === "build" && (
        <span className="pings">
          <i />
          <i />
          <i />
        </span>
      )}
    </div>
  );
}

export function Process() {
  const [open, setOpen] = useState(-1);

  return (
    <section id="process" className="flight" data-sec="process">
      <header className="sec-head flight-head" data-rv="up">
        <p className="kick mono">03 · FLIGHT PLAN</p>
        <Alien as="h2" text="How I work." />
      </header>
      <ol className="posters">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`poster${art[i] === "moon" ? " is-warm" : ""}`}
            data-open={open === i || undefined}
            data-rv="up"
            style={
              { transitionDelay: `${i * 110}ms`, "--n": s.title.length } as React.CSSProperties
            }
          >
            <StageArt kind={art[i] === "moon" ? "moon" : "stars"} seed={i + 1} />
            <Visual kind={art[i]} />
            <h3>{s.title.toUpperCase()}</h3>
            <p className="poster-tag">{s.tag}</p>
            <p className="poster-text">{s.text}</p>
            <button
              type="button"
              className="poster-btn mono"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
            >
              {open === i ? "CLOSE" : "EXPLORE STAGE"}
            </button>
            <div className="poster-dots" aria-hidden="true">
              {steps.map((_, k) => (
                <i key={k} className={k === i ? "on" : ""} />
              ))}
            </div>
            <div className="poster-more" aria-hidden={open !== i}>
              <p className="mono">STAGE {String(i + 1).padStart(2, "0")}</p>
              <ul>
                {s.does.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}