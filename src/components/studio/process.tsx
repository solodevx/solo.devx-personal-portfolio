"use client";

import { useEffect, useRef, useState } from "react";

const STEP_MS = 5000;

// Line drawings: every path draws itself in (pathLength=1 + dash animation)
const P = (props: React.SVGProps<SVGPathElement>) => <path pathLength={1} className="pr-draw" {...props} />;

function TalkArt() {
  return (
    <svg viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <P d="M40 40h150a14 14 0 0 1 14 14v46a14 14 0 0 1-14 14H90l-26 20v-20H40a14 14 0 0 1-14-14V54a14 14 0 0 1 14-14z" />
      <P d="M54 70h112M54 88h80" style={{ animationDelay: ".5s" }} />
      <P d="M280 112H140a14 14 0 0 0-14 14v40a14 14 0 0 0 14 14h104l26 20v-20h10a14 14 0 0 0 14-14v-40a14 14 0 0 0-14-14z" style={{ animationDelay: ".6s" }} />
      <circle cx="176" cy="146" r="4" className="pr-dot" />
      <circle cx="196" cy="146" r="4" className="pr-dot" style={{ animationDelay: ".2s" }} />
      <circle cx="216" cy="146" r="4" className="pr-dot" style={{ animationDelay: ".4s" }} />
    </svg>
  );
}

function PlanArt() {
  return (
    <svg viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <P d="M96 20h104l32 32v148H96z" />
      <P d="M200 20v32h32" style={{ animationDelay: ".3s" }} />
      {[70, 110, 150].map((y, i) => (
        <g key={y}>
          <P d={`M116 ${y}h18v18h-18z`} style={{ animationDelay: `${0.5 + i * 0.35}s` }} />
          <P d={`M119 ${y + 9}l5 5 8-10`} style={{ animationDelay: `${0.75 + i * 0.35}s` }} />
          <P d={`M148 ${y + 9}h${i === 1 ? 52 : 66}`} style={{ animationDelay: `${0.7 + i * 0.35}s` }} />
        </g>
      ))}
    </svg>
  );
}

function BuildArt() {
  return (
    <svg viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <P d="M30 24h260v172H30z" />
      <P d="M30 50h260" style={{ animationDelay: ".3s" }} />
      <circle cx="46" cy="37" r="3.5" className="pr-dot" />
      <circle cx="60" cy="37" r="3.5" className="pr-dot" style={{ animationDelay: ".2s" }} />
      <circle cx="74" cy="37" r="3.5" className="pr-dot" style={{ animationDelay: ".4s" }} />
      <P d="M80 96l-22 26 22 26M240 96l22 26-22 26M178 84l-36 76" style={{ animationDelay: ".5s" }} />
      <P d="M70 176h70M150 176h40" style={{ animationDelay: "1s" }} />
    </svg>
  );
}

function LaunchArt() {
  return (
    <svg viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <P d="M30 24h260v172H30z" />
      <P d="M30 50h260" style={{ animationDelay: ".3s" }} />
      <P d="M50 170l40-24 30 12 40-38 30 14 40-44 40-20" style={{ animationDelay: ".5s" }} />
      <circle cx="270" cy="37" r="5" fill="#22c55e" stroke="none" className="pr-live" />
      <P d="M50 182h220" style={{ animationDelay: ".4s", opacity: 0.4 }} />
    </svg>
  );
}

const steps = [
  { title: "Talk", text: "A quick call or WhatsApp chat about what you need and why.", Art: TalkArt },
  { title: "Plan & quote", text: "A clear plan, timeline and quote before any code is written.", Art: PlanArt },
  { title: "Build", text: "I build in stages and share previews, so you see progress as it happens.", Art: BuildArt },
  { title: "Launch & support", text: "Security checks, then launch. Free fixes for 30 days after.", Art: LaunchArt },
];

const css = `
.pr-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:pr-draw 1.1s cubic-bezier(.4,0,.2,1) forwards}
@keyframes pr-draw{to{stroke-dashoffset:0}}
.pr-dot{fill:currentColor;stroke:none;animation:pr-blink 1.2s ease-in-out infinite}
@keyframes pr-blink{0%,100%{opacity:.25}50%{opacity:1}}
.pr-live{animation:pr-blink 1.6s ease-in-out infinite}
.pr-bar{animation:pr-fill ${STEP_MS}ms linear forwards}
@keyframes pr-fill{from{width:0}to{width:100%}}
.pr-paused .pr-bar{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.pr-draw{animation:none;stroke-dashoffset:0}.pr-dot,.pr-live{animation:none}.pr-bar{animation:none;width:100%}}
`;

export function Process() {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0); // bumps to restart the bar
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    setActive(i);
    setRun((r) => r + 1);
  };
  const { Art } = steps[active];

  return (
    <section
      ref={ref}
      id="process"
      className={`bg-[#0b0a10] px-6 py-24 text-white md:px-10 md:py-32 ${paused || !inView ? "pr-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{css}</style>
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 font-mono text-xs tracking-[0.2em] text-[#b0a6dd]">HOW I WORK</p>

        <div className="grid items-center gap-12 md:grid-cols-2">
          <div key={`${active}-${run}`} className="aspect-[32/22] w-full max-w-md text-[#b0a6dd]">
            <Art />
          </div>
          <div>
            <h2 className="headline text-[clamp(2.2rem,5vw,4rem)] leading-[1]">
              From first message to launch, and after.
            </h2>
            <p key={active} className="mt-6 max-w-md text-white/70" aria-live="polite">
              <span className="font-mono text-xs tracking-[0.2em] text-[#b0a6dd]">0{active + 1} · </span>
              {steps[active].text}
            </p>
          </div>
        </div>

        <ol className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button type="button" onClick={() => go(i)} className="group w-full text-left" aria-current={i === active ? "step" : undefined}>
                <span className="relative block h-px w-full bg-white/15">
                  {i < active && <span className="absolute inset-y-0 left-0 w-full bg-[#b0a6dd]/50" />}
                  {i === active && (
                    <span
                      key={run}
                      className="pr-bar absolute inset-y-0 left-0 bg-[#b0a6dd]"
                      onAnimationEnd={() => go((active + 1) % steps.length)}
                    />
                  )}
                </span>
                <span className="mt-4 block font-mono text-[11px] tracking-[0.2em] text-white/40">0{i + 1}</span>
                <span className={`mt-1 block text-lg font-semibold transition-colors ${i === active ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                  {s.title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
