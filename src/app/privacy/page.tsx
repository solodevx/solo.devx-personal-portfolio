import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy — solo.devx",
  description: "What this site collects, why, and how to have it deleted.",
};

const UPDATED = "12 December 2026";

const short = [
  "I only collect what you choose to send me through the contact form or the chat.",
  "No ads, no tracking cookies, and I never sell or share your details.",
  "Email me any time and I'll delete what I have.",
];

const sections = [
  {
    title: "The contact form",
    body: [
      "When you send the form, I receive your name, email, the optional phone or WhatsApp number, what you need, your budget range and your message.",
      "I use them only to reply to you and to discuss your project. The form is delivered to my email inbox through Resend, an email service. I don't keep a separate database of enquiries.",
      "Messages stay in my inbox for as long as we're talking or working together. Ask and I'll delete them.",
    ],
  },
  {
    title: "The chat assistant",
    body: [
      "The chat is an AI assistant that answers questions about me and my work. What you type is sent to Google's Gemini service to generate the reply.",
      "I don't save chat conversations. Google processes them under its own terms, so please don't share passwords, payment details or anything sensitive in the chat.",
    ],
  },
  {
    title: "Email and WhatsApp",
    body: [
      "If you email or message me directly, that conversation lives in Gmail or WhatsApp like any other message, and their own privacy policies apply.",
    ],
  },
  {
    title: "Cookies and your browser",
    body: [
      "This site uses no tracking or advertising cookies.",
      "Your light or dark theme and your sound on/off choice are saved in your own browser so the site remembers them. They never leave your device, and clearing your browser data removes them.",
    ],
  },
  {
    title: "Hosting and analytics",
    body: [
      "The site is hosted on Vercel, which keeps standard technical logs (such as IP address and browser type) to keep the site running and secure.",
      "There is no analytics on the site right now. If I add any, it will be a privacy-friendly tool without cookies, and this page will say so first.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask what information I have about you, ask me to correct it, or ask me to delete it. This follows Nigeria's Data Protection Act 2023 and similar laws such as the GDPR.",
      "Email me with your request and I'll reply within 7 days.",
    ],
  },
  {
    title: "Changes",
    body: [
      "If anything here changes, I'll update this page and the date at the top.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="px-6 pb-28 pt-36 md:px-10 md:pt-44">
      <div className="mx-auto max-w-3xl">
        <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent">
          PRIVACY
        </p>
        <h1 className="headline text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95]">
          Privacy, in plain words.
        </h1>
        <p className="mt-6 font-mono text-xs tracking-[0.15em] text-muted">
          LAST UPDATED {UPDATED.toUpperCase()}
        </p>

        <div className="mt-12 rounded-[12px] border border-line bg-surface p-6 md:p-8">
          <p className="font-mono text-xs tracking-[0.2em] text-muted">
            THE SHORT VERSION
          </p>
          <ul className="mt-4 space-y-3">
            {short.map((s) => (
              <li key={s} className="flex gap-3 text-fg">
                <span
                  className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 divide-y divide-line">
          {sections.map((sec) => (
            <section
              key={sec.title}
              className="py-8 md:grid md:grid-cols-[220px_1fr] md:gap-10"
            >
              <h2 className="mb-3 text-lg font-semibold text-fg md:mb-0">
                {sec.title}
              </h2>
              <div className="space-y-3 leading-relaxed text-muted">
                {sec.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 border-t border-line pt-10">
          <h2 className="text-lg font-semibold text-fg">
            Questions or requests
          </h2>
          <p className="mt-3 text-muted">
            Email{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-accent underline-offset-4 hover:underline"
            >
              {site.email}
            </a>{" "}
            or use the{" "}
            <Link
              href="/#contact"
              className="text-accent underline-offset-4 hover:underline"
            >
              contact form
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}