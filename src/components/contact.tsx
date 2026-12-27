"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { HiOutlinePaperAirplane, HiOutlineCheckCircle } from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/site";

const SERVICES = ["Website", "Web app", "Security", "AI", "Other"] as const;
const BUDGETS = ["<$500", "$500–1.5k", "$1.5k–5k", "$5k+"] as const;

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-b border-white/25 bg-transparent pb-3 pt-1 text-[15px] text-white placeholder:text-white/40 outline-none transition-colors focus:border-white";
const label = "mb-1 block text-sm text-white/90";
const req = <span className="text-[#ff5a3c]"> *</span>;

function Chip({
  on,
  children,
  onClick,
}: {
  on: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        on
          ? "border-white bg-white text-[#0b0a10]"
          : "border-white/30 text-white/80 hover:border-white/70 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export function Contact() {
  const [services, setServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hi Solomon, I found you via solo.devx. "
  )}`;

  const toggle = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          message: f.get("message"),
          privacy: f.get("privacy") === "on",
          website: f.get("website"), // hidden trap: bots fill it, people don't
          services,
          budget,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[#0b0a10] text-white">
      {/* Misty mountain photo + purple tint + fades for readable text */}
      <Image
        src="/contact/mist.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-30 object-cover object-[60%_30%] opacity-90"
      />
      <div className="absolute inset-0 -z-20 bg-[#3319a4]/25 mix-blend-color" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#0b0a10]/80 via-[#0b0a10]/35 to-[#0b0a10]/50" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#0b0a10]/70 via-transparent to-[#0b0a10]/80" />
      {/* faint dot grid */}
      <div className="absolute inset-0 -z-10 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* top line */}
        <div className="flex items-center justify-between border-y border-white/15 py-5 font-mono text-xs tracking-[0.2em]">
          <span className="flex items-center gap-2">
            <HiOutlinePaperAirplane className="h-4 w-4 -rotate-45 text-[#ff5a3c]" aria-hidden />
            GET STARTED NOW
          </span>
          <span className="text-white/70">@SOLODEVX</span>
        </div>

        <div className="grid md:grid-cols-2">
          {/* LEFT: headline, contact lines, portrait card */}
          <div className="flex flex-col justify-between gap-12 py-14 md:py-20 md:pr-12">
            <div>
              <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-medium leading-[1.05] tracking-tight">
                Got a project? Let&apos;s build it right.
              </h2>
              <p className="mt-5 max-w-md text-white/70">
                Tell me what you&apos;d like to build or secure. I&apos;ll get back to you within 24
                hours.
              </p>
              {site.available && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-white/80">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" aria-hidden />
                  AVAILABLE FOR NEW PROJECTS · REMOTE WORLDWIDE
                </p>
              )}

              <span className="mt-8 block h-px w-14 bg-[#b0a6dd]" aria-hidden />
              <div className="mt-6 space-y-2 text-lg">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-fit items-center gap-2 text-[#b0a6dd] hover:text-white"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden /> {site.whatsappLabel}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="block w-fit text-[#b0a6dd] hover:text-white"
                >
                  {site.email}
                </a>
              </div>
            </div>

            <div>
              <div className="relative h-40 w-36 overflow-hidden rounded-xl border border-white/20 bg-[#1a1a1a]">
                <Image
                  src="/founder.webp"
                  alt="Solomon Isu"
                  fill
                  sizes="144px"
                  className="object-cover object-top grayscale"
                />
              </div>
              <p className="mt-4 text-lg">Solomon Isu</p>
              <p className="font-mono text-xs tracking-[0.2em] text-white/60">
                FOUNDER · SOLO.DEVX
              </p>
            </div>
          </div>

          {/* RIGHT: form */}
          <div className="border-white/15 pb-16 pt-2 md:border-l md:py-20 md:pl-12">
            {status === "sent" ? (
              <div className="flex h-full flex-col items-start justify-center gap-4" role="status">
                <HiOutlineCheckCircle className="h-12 w-12 text-[#b0a6dd]" aria-hidden />
                <p className="text-3xl font-medium">Got it. Thank you!</p>
                <p className="text-white/70">
                  I&apos;ll reply within 24 hours. Faster?{" "}
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#b0a6dd] underline hover:text-white"
                  >
                    Ping me on WhatsApp
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setServices([]);
                    setBudget("");
                    setStatus("idle");
                  }}
                  className="mt-4 rounded-[6px] border border-white/30 px-6 py-3 font-mono text-xs tracking-[0.2em] text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-9">
                {/* bots fill this; people never see it */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  aria-hidden
                />

                <div>
                  <label htmlFor="c-name" className={label}>
                    Name{req}
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    required
                    maxLength={80}
                    placeholder="Full name"
                    autoComplete="name"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className={label}>
                    Email{req}
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    placeholder="Email address"
                    autoComplete="email"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className={label}>
                    WhatsApp / phone
                  </label>
                  <input
                    id="c-phone"
                    name="phone"
                    type="tel"
                    maxLength={30}
                    placeholder="+234 …"
                    autoComplete="tel"
                    className={field}
                  />
                </div>

                <fieldset>
                  <legend className={label}>How can I help?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SERVICES.map((s) => (
                      <Chip key={s} on={services.includes(s)} onClick={() => toggle(s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className={label}>Budget</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {BUDGETS.map((b) => (
                      <Chip
                        key={b}
                        on={budget === b}
                        onClick={() => setBudget(budget === b ? "" : b)}
                      >
                        {b}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="c-msg" className={label}>
                    Message{req}
                  </label>
                  <textarea
                    id="c-msg"
                    name="message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={3}
                    placeholder="Tell me about your idea"
                    className={`${field} resize-y`}
                  />
                </div>

                <label className="flex items-center gap-3 text-sm text-white/75">
                  <input
                    type="checkbox"
                    name="privacy"
                    required
                    className="h-4 w-4 accent-[#3319a4]"
                  />
                  <span>
                    I accept the{" "}
                    <Link href="/privacy" className="underline hover:text-white">
                      privacy policy
                    </Link>
                  </span>
                </label>

                {status === "error" && (
                  <p role="alert" className="text-sm text-[#ff8a73]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-[6px] bg-[#3319a4] px-8 py-4 font-mono text-sm tracking-[0.2em] text-white transition-colors hover:bg-[#4a2fd0] disabled:opacity-60"
                >
                  {status === "sending" ? "SENDING…" : "LET'S TALK"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}