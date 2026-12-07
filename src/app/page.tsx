import { ThemeToggle } from "@/components/theme-toggle";

const swatches = [
  { name: "canvas", className: "bg-canvas" },
  { name: "surface", className: "bg-surface" },
  { name: "fg", className: "bg-fg" },
  { name: "muted", className: "bg-muted" },
  { name: "accent", className: "bg-accent" },
  { name: "brand", className: "bg-brand" },
  { name: "tint", className: "bg-tint" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-6 py-16">
      <header className="flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          solo.devx / foundation test
        </p>
        <ThemeToggle />
      </header>

      <section className="flex flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {"// 01 — type"}
        </p>
        <h1 className="headline text-6xl sm:text-8xl">
          BUILD IT.
          <br />
          BREAK IT.
        </h1>
        <p className="max-w-xl text-lg text-muted">
          Inter for body text. JetBrains Mono for labels. Archivo Expanded for
          the big moments.
        </p>
      </section>

      <section className="flex flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {"// 02 — colour"}
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map((s) => (
            <div
              key={s.name}
              className="overflow-hidden rounded-card border border-line bg-surface"
            >
              <div className={`h-16 ${s.className}`} />
              <p className="px-3 py-2 font-mono text-xs text-muted">{s.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {"// 03 — components"}
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button className="rounded-btn bg-brand px-5 py-3 text-sm font-medium text-white">
            Primary button
          </button>
          <button className="rounded-btn border border-line px-5 py-3 text-sm font-medium text-fg hover:bg-tint">
            Secondary button
          </button>
          <span className="rounded-full bg-tint px-3 py-1 font-mono text-xs text-accent">
            pill / tag
          </span>
        </div>
        <div className="max-w-sm rounded-card border border-line bg-surface p-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            card
          </p>
          <p className="mt-2 font-display text-xl font-bold">
            Crowns &amp; Auras
          </p>
          <p className="mt-1 text-sm text-muted">
            12px corners, surface colour, thin line border.
          </p>
        </div>
      </section>
    </main>
  );
}