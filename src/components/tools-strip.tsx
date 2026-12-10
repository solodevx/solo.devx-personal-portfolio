import { buildTools, breakTools } from "@/data/tools";

function Row({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const row = [...items, ...items]; // twice, for a seamless loop
  return (
    <div className="marquee overflow-hidden border-b border-line last:border-b-0">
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
      <Row items={buildTools} />
      <Row items={breakTools} reverse />
    </section>
  );
}