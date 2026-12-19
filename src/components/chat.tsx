"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HiOutlineChatBubbleOvalLeftEllipsis } from "react-icons/hi2";
import { site } from "@/data/site";
import { buildTools } from "@/data/tools";

type Msg = { from: "you" | "bot"; text: string };

const starters = [
  "What do you build?",
  "Are you available for work?",
  "What's your stack?",
  "How do I start a project?",
];

const AVATAR = "/avatar/chat-avatar.webp";

// Pre-written answers for the starter questions, used if the AI is down or busy
const backup: Record<string, string> = {
  "what do you build":
    "I build full-stack websites and web applications for businesses, from online stores to dashboards. I also study web security and build security testing into my development process.",
  "are you available for work": `Yes, I'm open to new projects and remote roles. Reach me through the contact form at the bottom of the page, at ${site.email}, or on WhatsApp at ${site.whatsappLabel}.`,
  "what's your stack": `${buildTools.slice(0, 7).join(", ")} and ${buildTools[7]}. I also use various tools for development and security testing.`,
  "how do i start a project": `Request a quote on my Studio page and tell me what you need. Pricing is set per project, so we agree on the scope first. You can also message me on WhatsApp at ${site.whatsappLabel}.`,
};
const backupFor = (q: string) =>
  backup[
    q
      .toLowerCase()
      .replace(/[?!.\s]+$/, "")
      .trim()
  ];

export function Chat() {
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // "Hi! I'm Solexy" bubble after 4 seconds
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
  }, [msgs, busy]);

  const ask = async (q: string) => {
    const clean = q.trim();
    if (!clean || busy) return;
    const next: Msg[] = [...msgs, { from: "you", text: clean }];
    setMsgs(next);
    setText("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // last 12 messages only, in Gemini's format
          messages: next
            .slice(-12)
            .map((m) => ({ role: m.from === "you" ? "user" : "model", text: m.text })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      const reply: string =
        (res.ok && data.reply) ||
        backupFor(clean) ||
        `${data.error ?? "Something went wrong."} You can also email me at ${site.email}.`;
      setMsgs((m) => [...m, { from: "bot", text: reply }]);
    } catch {
      const reply = backupFor(clean) ?? "I couldn't connect. Check your internet and try again.";
      setMsgs((m) => [...m, { from: "bot", text: reply }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <div className="fixed bottom-10 right-6 z-70 flex items-center gap-3 md:right-10">
          {hint && (
            <button
              type="button"
              onClick={() => {
                setOpen(true);
                setHint(false);
              }}
              className="hidden rounded-full border border-line bg-canvas/80 px-4 py-2 text-sm text-fg backdrop-blur-md sm:block"
            >
              Hi! I&apos;m Solexy
            </button>
          )}
          <button
            type="button"
            aria-label="Open chat with Solexy"
            onClick={() => {
              setOpen(true);
              setHint(false);
            }}
            className="chat-btn text-accent transition-transform duration-300 hover:scale-110"
          >
            <HiOutlineChatBubbleOvalLeftEllipsis className="h-9 w-9" />
          </button>
        </div>
      )}

      {/* Full-screen chat */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Chat with Solexy"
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
            <div className="no-scrollbar flex-1 overflow-y-auto pt-10 mask-[linear-gradient(to_bottom,transparent,black_48px)]">
              {msgs.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="relative mb-5">
                    <Image
                      src={AVATAR}
                      alt=""
                      width={80}
                      height={80}
                      className="h-20 w-20 rounded-full border border-line object-cover"
                    />
                    <span
                      className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-canvas bg-[#22c55e]"
                      aria-hidden
                    />
                  </span>
                  <h2 className="font-display text-4xl font-bold md:text-5xl">
                    I&apos;m <span className="text-accent">Solexy</span>,
                    <br />
                    how can I help?
                  </h2>
                  <p className="mt-3 text-sm text-muted">
                    Solomon&apos;s AI twin. Ask me about his work, skills, projects or availability.
                  </p>
                </div>
              ) : (
                <ul aria-live="polite" className="flex flex-col gap-4 py-4">
                  {msgs.map((m, i) =>
                    m.from === "you" ? (
                      <li
                        key={i}
                        className="max-w-[85%] self-end whitespace-pre-wrap rounded-card bg-brand px-4 py-3 text-sm leading-relaxed text-white"
                      >
                        {m.text}
                      </li>
                    ) : (
                      <li key={i} className="flex max-w-[90%] items-end gap-2 self-start">
                        <Image
                          src={AVATAR}
                          alt=""
                          width={28}
                          height={28}
                          className="h-7 w-7 shrink-0 rounded-full object-cover"
                        />
                        <span className="whitespace-pre-wrap rounded-card border border-line bg-surface px-4 py-3 text-sm leading-relaxed">
                          {m.text}
                        </span>
                      </li>
                    )
                  )}
                  {busy && (
                    <li className="flex items-end gap-2 self-start">
                      <Image
                        src={AVATAR}
                        alt=""
                        width={28}
                        height={28}
                        className="h-7 w-7 shrink-0 rounded-full object-cover"
                      />
                      <span className="rounded-card border border-line bg-surface px-4 py-3 text-sm text-muted">
                        <span className="chat-typing" aria-label="Typing">
                          •••
                        </span>
                      </span>
                    </li>
                  )}
                  <div ref={endRef} />
                </ul>
              )}
            </div>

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
                disabled={busy || !text.trim()}
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                Send
              </button>
            </form>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {starters.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={busy}
                  onClick={() => ask(q)}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-fg disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}