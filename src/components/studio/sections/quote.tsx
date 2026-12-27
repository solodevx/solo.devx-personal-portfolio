"use client";

import { useEffect, useRef, useState } from "react";
import { Alien } from "../alien";
import { QuoteSky } from "./particle-sky";

const SERVICES = ["Website", "Web app", "Security", "AI", "Other"];
const BUDGETS = ["<$500", "$500–1.5k", "$1.5k–5k", "$5k+"];

export function Quote() {
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "drawing" | "sent" | "error">("idle");
  const [err, setErr] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state !== "drawing") return;
    const id = setTimeout(() => setState("sent"), 2800);
    return () => clearTimeout(id);
  }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    setErr("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          message: f.get("message"),
          services: picked,
          budget,
          privacy: f.get("privacy") === "on",
          website: f.get("website"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setState("drawing");
    } catch (er) {
      setErr(er instanceof Error ? er.message : "Something went wrong.");
      setState("error");
    }
  }

  const toggle = (s: string) =>
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  return (
    <section id="quote" className="sec quote" data-sec="quote">
      <QuoteSky burst={state === "drawing" || state === "sent"} />
      <div
        className={`quote-art ${state === "drawing" || state === "sent" ? "sending" : ""}`}
        data-enter="right"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          loading="lazy"
          decoding="async"
          src="/studio/art/astro-radio.webp"
          alt=""
          data-depth="0.8"
        />
        <i className="qa-led" />
        <i className="qa-wave" />
        <i className="qa-wave" />
        <i className="qa-wave" />
      </div>
      <div className="quote-in" data-rv="spin">
        <header className="sec-head">
          <p className="kick mono">07 · OPEN A CHANNEL</p>
          <Alien as="h2" text="Request a quote." />
          <p className="lede">
            Tell me what you&apos;re building, and let&apos;s discuss how to bring it to life.
          </p>
        </header>
        <div className="quote-grid">
          <form
            ref={formRef}
            onSubmit={submit}
            className={state === "drawing" || state === "sent" ? "gone" : ""}
          >
            <label>
              <Alien text="Name" className="mono" />
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              <Alien text="Email" className="mono" />
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              <Alien text="WhatsApp / phone (optional)" className="mono" />
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <fieldset>
              <legend className="mono">WHAT DO YOU NEED?</legend>
              {SERVICES.map((s) => (
                <button
                  type="button"
                  key={s}
                  className={picked.includes(s) ? "on" : ""}
                  onClick={() => toggle(s)}
                >
                  {s}
                </button>
              ))}
            </fieldset>
            <fieldset>
              <legend className="mono">BUDGET (USD)</legend>
              {BUDGETS.map((b) => (
                <button
                  type="button"
                  key={b}
                  className={budget === b ? "on" : ""}
                  onClick={() => setBudget(budget === b ? "" : b)}
                >
                  {b}
                </button>
              ))}
            </fieldset>
            <label>
              <Alien text="Your message" className="mono" />
              <textarea name="message" rows={5} required />
            </label>
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="trap"
              aria-hidden="true"
            />
            <label className="check">
              <input type="checkbox" name="privacy" required /> I agree to the{" "}
              <a href="/privacy" target="_blank">
                privacy policy
              </a>
            </label>
            {err && <p className="err">{err}</p>}
            <button className="btn mono send" disabled={state === "sending"}>
              {state === "sending" ? "TRANSMITTING…" : "SEND TRANSMISSION →"}
            </button>
          </form>
          <div className={`signal ${state}`}>
            <div className="beam" aria-hidden="true" />
            {state === "sent" ? (
              <div className="sent">
                <Alien as="h3" text="Transmission received." />
                <p>Thanks. I&apos;ll read it and get back to you shortly.</p>
                <button
                  className="mono"
                  onClick={() => {
                    // Fresh, empty form for the next quote
                    formRef.current?.reset();
                    setPicked([]);
                    setBudget("");
                    setState("idle");
                  }}
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <p className="mono signal-cap">
                {state === "drawing" ? "BEAMING YOUR MESSAGE…" : "AWAITING YOUR SIGNAL"}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}