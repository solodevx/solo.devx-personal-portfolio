"use client";

import { useState } from "react";
import { testimonials } from "../data";

// Oxnod-style client stories: a row of photos; the active one opens wide with its card beside it
export function Testimonials() {
  const [open, setOpen] = useState(0);
  const list = testimonials;
  if (list.length < 2) return null;

  return (
    <section id="voices" className="sec cs" data-sec="voices">
      <div className="cs-top mono" data-rv="up">
        <span className="cs-tag">
          <i>❝</i> 05 · CLIENT STORIES
        </span>
        <span>@SOLO.DEVX</span>
      </div>
      <h2 className="cs-title" data-rv="up">
        In their own words
      </h2>

      <div className="cs-row" data-rv="up">
        {list.map((t, i) => {
          const on = i === open;
          return (
            <div key={t.name} className={`cs-item ${on ? "on" : ""}`}>
              <button
                className="cs-photo"
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                aria-label={`Read what ${t.name} said`}
                aria-expanded={on}
              >
                {t.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img loading="lazy" decoding="async" src={t.photo} alt="" />
                ) : (
                  <span className="cs-ph">{t.name[0]}</span>
                )}
              </button>
              <figure className="cs-card" aria-hidden={!on}>
                <div className="cs-brand">
                  {t.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img loading="lazy" decoding="async" src={t.logo} alt="" />
                  )}
                  {t.name}
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <b>{t.name}</b>
                  <span className="mono">{t.role}</span>
                </figcaption>
                {t.stats && (
                  <dl className="mono">
                    {t.stats.map(([k, v]) => (
                      <div key={k}>
                        <dd>{v}</dd>
                        <dt>{k}</dt>
                      </div>
                    ))}
                  </dl>
                )}
              </figure>
            </div>
          );
        })}
      </div>
    </section>
  );
}