import { buildTools, breakTools } from "@/data/tools";

function Row({
  label,
  items,
  reverse = false,
}: {
  label: string;
  items: string[];
  reverse?: boolean;
}) {
  const row = [...items, ...items]; // twice, for a seamless loop
  return (
    <div className="marquee relative flex items-center overflow-hidden border-b border-line last:border-b-0">
      {/* fixed label on the left */}
      <span className="relative z-10 shrink-0 bg-canvas py-5 pl-6 pr-6 font-mono text-[10px] tracking-[0.2em] text-accent md:pl-10">
        {label}
      </span>
      <ul
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
      >
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex items-center whitespace-nowrap px-6 py-5 font-mono text-sm uppercase tracking-[0.2em] text-muted"
          >
            {t}
            <span className="ml-12 text-accent">+</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ToolsStrip() {
  return (
    <section
      id="tools"
      aria-label="Tools I use"
      className="border-y border-line"
    >
      <Row label="BUILD WITH" items={buildTools} />
      <Row label="BREAK WITH" items={breakTools} reverse />
    </section>
  );
}