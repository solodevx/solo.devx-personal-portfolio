import { certificates } from "@/data/certificates";

export function Certificates() {
  return (
    <section
      id="certificates"
      className="mx-auto max-w-6xl px-6 pb-24 md:px-10 md:pb-32"
    >
      <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent">
        06 — CERTIFICATES
      </p>
      <h2 className="headline mb-12 text-5xl md:text-7xl">VERIFIED.</h2>

      {/* header row (desktop) */}
      <div className="hidden grid-cols-[5rem_1fr_12rem_10rem] gap-4 border-b border-line pb-3 font-mono text-[11px] tracking-[0.15em] text-muted md:grid">
        <span>YEAR</span>
        <span>CERTIFICATE</span>
        <span>ISSUER</span>
        <span>VERIFY</span>
      </div>

      <ul className="flex flex-col gap-4 md:gap-0">
        {certificates.map((c) => (
          <li
            key={c.name}
            className="grid gap-2 rounded-card border border-line bg-surface p-5 md:grid-cols-[5rem_1fr_12rem_10rem] md:items-center md:gap-4 md:rounded-none md:border-0 md:border-b md:bg-transparent md:px-0 md:py-6"
          >
            <span className="font-mono text-xs text-muted">{c.year}</span>
            <span className="font-display text-lg font-bold">{c.name}</span>
            <span className="font-mono text-xs text-muted">{c.issuer}</span>
            {c.verify ? (
              <a
                href={c.verify}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit font-mono text-xs text-accent underline-offset-4 hover:underline"
              >
                ✓ Verified ↗
              </a>
            ) : (
              <span className="font-mono text-xs text-muted">Link coming</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}