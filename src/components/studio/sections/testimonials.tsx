"use client";

import { useEffect, useState } from "react";
import { Alien } from "../alien";
import { testimonials, type Testimonial } from "../data";

// Shown only with ?preview=voices, so you can see the layout before real quotes arrive
const SAMPLE: Testimonial[] = [1, 2, 3].map((n) => ({
  name: `Client name ${n}`,
  role: "Role · Company (PREVIEW, not a real quote)",
  quote: "Your client's words go here once they send them.",
  stats: [
    ["DELIVERED", "On time"],
    ["PROJECT", "Website"],
  ],
}));

export function Testimonials() {
  const [list, setList] = useState(testimonials);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    if (testimonials.length >= 2 || new URLSearchParams(location.search).get("preview") !== "voices") return;
    const id = setTimeout(() => setList(SAMPLE), 0);
    return () => clearTimeout(id);
  }, []);

  if (list.length < 2) return null;
  const t = list[open];

  return (
    <section id="voices" className="sec voices" data-sec="voices">
      <header className="sec-head" data-rv="up">
        <p className="kick mono">04 · INCOMING TRANSMISSIONS</p>
        <Alien as="h2" text="What clients say." />
      </header>
      <div className="strips" data-rv="up">
        {list.map((p, i) => (
          <button
            key={p.name}
            className={`strip ${i === open ? "on" : ""}`}
            onClick={() => setOpen(i)}
            aria-expanded={i === open}
          >
            {p.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.photo} alt="" />
            ) : (
              <span className="strip-ph" aria-hidden="true">
                {p.name[0]}
              </span>
            )}
            <span className="mono strip-name">{p.name}</span>
          </button>
        ))}
        <figure className="voice-card" key={open}>
          <blockquote>“{t.quote}”</blockquote>
          <figcaption>
            <b>{t.name}</b>
            <span className="mono">{t.role}</span>
          </figcaption>
          {t.stats && (
            <dl className="mono">
              {t.stats.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </figure>
      </div>
    </section>
  );
}
