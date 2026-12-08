"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Msg = { from: "you" | "bot"; text: string };

// Ready answers until the real AI is connected
const starters = [
  {
    q: "What do you build?",
    a: "Websites and web apps (online stores, business sites, dashboards) with Next.js, React and Tailwind. The Work section shows real ones.",
  },
  {
    q: "Are you available for work?",
    a: "Yes. I take freelance projects through solo.devx Studio. Tell me about your project on the Studio page and I'll come back with a plan and a quote.",
  },
  {
    q: "What's your stack?",
    a: "Next.js, React, TypeScript, Tailwind, MongoDB, Better Auth and Cloudinary, deployed on Vercel. I'm also learning cybersecurity so I can test what I build.",
  },
  {
    q: "How do I start a project?",
    a: "Go to the Studio page and request a quote: a short form about your idea, budget and timeline.",
  },
];
const fallback =
  "My AI brain goes live soon. For now, try one of the questions below, or reach me through the contact form.";

export function Chat() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // "Hi! How can I help?" bubble after 4 seconds
  useEffect(() => {
    const t = setTimeout(() => setHint(true), 4000);
    return () => clearTimeout(t);
  }, []);

  // While open: no page scrolling, Esc closes, cursor goes in the box
  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const ask = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    const hit = starters.find((s) => s.q.toLowerCase() === clean.toLowerCase());
    setMsgs((m) => [
      ...m,
      { from: "you", text: clean },
      { from: "bot", text: hit ? hit.a : fallback },
    ]);
    setText("");
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <div className="fixed bottom-10 right-6 z-70 flex items-center gap-3">
          {hint && (
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setHint(false);
              }}
              className="hidden rounded-full border border-line bg-surface px-4 py-2 text-sm shadow-xl sm:block"
            >
              Hi! How can I help?
            </button>
          )}
          <button
            type="button"
            aria-label="Open chat"
            onClick={() => {
              setOpen(true);
              setHint(false);
            }}
            className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl transition-transform hover:scale-105"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
            </svg>
          </button>
        </div>
      )}

      {/* Full-screen chat */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chat with Solomon"
          className="fixed inset-0 z-80 flex flex-col bg-canvas/95 backdrop-blur-xl"
        >
          <div className="flex justify-end p-5">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:border-accent"
            >
              ✕
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col overflow-hidden px-6 pb-8">
            {/* Messages, or the intro if empty */}
            <div className="flex-1 overflow-y-auto">
              {msgs.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Image
                    src="/avatar/avatar-placeholder.webp"
                    alt=""
                    width={72}
                    height={72}
                    className="mb-5 h-18 w-18 rounded-full object-cover object-top"
                  />
                  <h2 className="font-display text-4xl font-bold md:text-5xl">
                    I&apos;m <span className="text-accent">Solomon</span>,
                    <br />
                    how can I help?
                  </h2>
                  <p className="mt-3 text-sm text-muted">
                    This is my AI assistant. Ask about my work, stack or
                    availability.
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col gap-4 py-4">
                  {msgs.map((m, i) => (
                    <li
                      key={i}
                      className={`max-w-[85%] rounded-card px-4 py-3 text-sm leading-relaxed ${
                        m.from === "you"
                          ? "self-end bg-brand text-white"
                          : "self-start border border-line bg-surface"
                      }`}
                    >
                      {m.text}
                    </li>
                  ))}
                  <div ref={endRef} />
                </ul>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(text);
              }}
              className="mt-4 flex items-center gap-2 rounded-full border border-line bg-surface p-1.5 pl-5"
            >
              <input
                ref={inputRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your question here"
                aria-label="Your question"
                maxLength={500}
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
              <button
                type="submit"
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white"
              >
                Send
              </button>
            </form>

            {/* Starter questions */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {starters.map((s) => (
                <button
                  key={s.q}
                  type="button"
                  onClick={() => ask(s.q)}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-fg"
                >
                  {s.q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}