"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { missions } from "../data";

const TABS = [
  { id: "client", label: "CLIENT WORK" },
  { id: "personal", label: "PERSONAL BUILDS" },
] as const;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Cases() {
  const [tab, setTab] = useState<"client" | "personal">("client");
  const list = missions.filter((m) => m.kind === tab);
  const stack = useRef<HTMLDivElement>(null);

  // Each card shrinks and dims as the next one slides over it
  useEffect(() => {
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const cards = stack.current?.querySelectorAll<HTMLElement>(".ox-card") ?? [];
      cards.forEach((card, i) => {
        const n = cards[i + 1];
        let p = 0;
        if (n) {
          const a = card.getBoundingClientRect().top,
            b = n.getBoundingClientRect().top;
          p = Math.max(0, Math.min(1, 1 - (b - a) / (innerHeight * 0.7)));
        }
        card.style.transform = `scale(${1 - p * 0.08})`;
        card.style.filter = `brightness(${1 - p * 0.6})`;
      });
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="work" className="ox" data-rv="sweep" data-sec="work">
      <div className="ox-top mono">
        <span className="ox-tag">
          <i />
          02 · OUR WORK
        </span>
        <span>@SOLO.DEVX</span>
      </div>
      <div className="ox-head">
        <h2>Work built to solve real problems.</h2>
        <div className="ox-pair">
          <Link href="/#work" aria-label="View more projects">
            ⇥
          </Link>
          <Link href="/#work">VIEW MORE PROJECTS</Link>
        </div>
      </div>
      <div className="ox-tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? "on" : ""}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            <sup>{missions.filter((m) => m.kind === t.id).length}</sup>
          </button>
        ))}
      </div>
      <div className="ox-stack" ref={stack} key={tab}>
        {list.map((m, i) => (
          <article
            key={m.slug}
            className="ox-card"
            style={{ top: `calc(14vh + ${i * 18}px)`, animationDelay: `${i * 90}ms` }}
          >
            <div className="ox-info">
              <div className="ox-row">
                <span className="ox-brand">
                  {m.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img loading="lazy" decoding="async" src={m.logo} alt="" />
                  ) : (
                    <span className="ox-mk">{initials(m.name)}</span>
                  )}
                  {m.name}
                </span>
                <span className="ox-date mono">{m.year}</span>
              </div>
              <p className="ox-desc">{m.summary}</p>
              <dl>
                <dt className="mono">SERVICE:</dt>
                <dd>{m.service}</dd>
                <dt className="mono">INDUSTRY:</dt>
                <dd>{m.industry}</dd>
                <dt className="mono">STACK:</dt>
                <dd>{m.stack.join(" · ")}</dd>
              </dl>
              {m.live && (
                <a className="ox-view mono" href={m.live} target="_blank" rel="noreferrer">
                  <span>⇥</span> VISIT LIVE SITE
                </a>
              )}
            </div>
            <div className="ox-shot">
              {m.image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    className="ox-full"
                    src={m.image}
                    alt={`${m.name} on desktop`}
                  />
                  {m.mobile && (
                    <div className="iph" aria-label={`${m.name} on mobile`} role="img">
                      <i className="iph-btn iph-action" />
                      <i className="iph-btn iph-vol1" />
                      <i className="iph-btn iph-vol2" />
                      <i className="iph-btn iph-power" />
                      <div className="iph-glass">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" decoding="async" src={m.mobile} alt="" />
                        <i className="iph-island" />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="ox-ph">
                  <span className="ox-ghost">{initials(m.name)}</span>
                  {m.logo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img loading="lazy" decoding="async" src={m.logo} alt="" />
                  )}
                  <span className="ox-note mono">SCREENSHOT GOES HERE</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}