"use client";

import { useState } from "react";
import { FaqSky } from "./particle-sky";
import { Alien } from "../alien";
import { faqs } from "../data";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="sec faq" data-sec="faq">
      <div className="faq-art" data-enter="rise" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          loading="lazy"
          decoding="async"
          src="/studio/art/astro-lantern.webp"
          alt=""
          data-depth="1"
        />
        <i className="fa-glow" />
      </div>
      <FaqSky />
      <header className="sec-head" data-rv="up">
        <p className="kick mono">06 · FAQ</p>
        <Alien as="h2" text="Questions, answered." />
      </header>
      <ul className="faq-list" data-rv="up">
        {faqs.map((f, i) => (
          <li key={f.q} className={open === i ? "open" : ""}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {f.q}
              <i aria-hidden="true" />
            </button>
            <div className="faq-a">
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}