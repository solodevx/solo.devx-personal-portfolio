"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import { NEEDS, FEATURES, BUDGETS, TIMELINES } from "@/data/quote";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-b border-line bg-transparent pb-3 pt-1 text-[15px] text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-fg";
const label = "mb-1 block text-sm text-fg";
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
        on ? "border-fg bg-fg text-canvas" : "border-line text-muted hover:border-fg hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

export function QuoteForm() {
  const [need, setNeed] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const toggle = (f: string) =>
    setFeatures((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!need) {
      setError("Pick what you need.");
      setStatus("error");
      return;
    }
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          phone: f.get("phone"),
          company: f.get("company"),
          currentSite: f.get("currentSite"),
          message: f.get("message"),
          privacy: f.get("privacy") === "on",
          website: f.get("website"), // hidden trap: bots fill it, people don't
          need,
          features,
          budget,
          timeline,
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

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-4 py-10" role="status">
        <HiOutlineCheckCircle className="h-12 w-12 text-accent" aria-hidden />
        <p className="text-3xl font-semibold">Quote request sent.</p>
        <p className="max-w-md text-muted">
          I&apos;ll reply within 24 hours with questions or a quote.
        </p>
        <button
          type="button"
          onClick={() => {
            setNeed("");
            setFeatures([]);
            setBudget("");
            setTimeline("");
            setStatus("idle");
          }}
          className="mt-2 rounded-btn border border-line px-6 py-3 font-mono text-xs tracking-[0.2em] text-muted transition-colors hover:border-fg hover:text-fg"
        >
          SEND ANOTHER REQUEST
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <label htmlFor="q-name" className={label}>
            Name{req}
          </label>
          <input
            id="q-name"
            name="name"
            required
            maxLength={80}
            placeholder="Full name"
            autoComplete="name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="q-email" className={label}>
            Email{req}
          </label>
          <input
            id="q-email"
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
          <label htmlFor="q-phone" className={label}>
            WhatsApp / phone
          </label>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            maxLength={30}
            placeholder="+234 …"
            autoComplete="tel"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="q-company" className={label}>
            Business or company
          </label>
          <input
            id="q-company"
            name="company"
            maxLength={80}
            placeholder="Optional"
            autoComplete="organization"
            className={field}
          />
        </div>
      </div>

      <fieldset>
        <legend className={label}>What do you need?{req}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <Chip key={n} on={need === n} onClick={() => setNeed(need === n ? "" : n)}>
              {n}
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={label}>Features</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {FEATURES.map((f) => (
            <Chip key={f} on={features.includes(f)} onClick={() => toggle(f)}>
              {f}
            </Chip>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-10 md:grid-cols-2">
        <fieldset>
          <legend className={label}>Budget</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {BUDGETS.map((b) => (
              <Chip key={b} on={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>
                {b}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>Timeline</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {TIMELINES.map((t) => (
              <Chip
                key={t}
                on={timeline === t}
                onClick={() => setTimeline(timeline === t ? "" : t)}
              >
                {t}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <div>
        <label htmlFor="q-site" className={label}>
          Current website
        </label>
        <input
          id="q-site"
          name="currentSite"
          maxLength={200}
          placeholder="Optional: yoursite.com"
          className={field}
        />
      </div>

      <div>
        <label htmlFor="q-msg" className={label}>
          Project details{req}
        </label>
        <textarea
          id="q-msg"
          name="message"
          required
          minLength={20}
          maxLength={4000}
          rows={4}
          placeholder="What should it do, who is it for, any sites you like?"
          className={`${field} resize-y`}
        />
      </div>

      <label className="flex items-center gap-3 text-sm text-muted">
        <input type="checkbox" name="privacy" required className="h-4 w-4 accent-[#3319a4]" />
        <span>
          I accept the{" "}
          <Link href="/privacy" className="underline hover:text-fg">
            privacy policy
          </Link>
        </span>
      </label>

      {status === "error" && (
        <p role="alert" className="text-sm text-[#ef4444]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-btn bg-brand px-8 py-4 font-mono text-sm tracking-[0.2em] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "SENDING…" : "REQUEST A QUOTE"}
      </button>
    </form>
  );
}