import { tools } from "@/data/security";

export function ToolsStrip() {
  // The list appears twice so the loop has no gap
  const row = [...tools, ...tools];
  return (
    <section
      aria-label="Tools I use"
      className="marquee overflow-hidden border-y border-line py-6"
    >
      <ul className="marquee-track flex w-max">
        {row.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= tools.length}
            className="flex items-center whitespace-nowrap px-6 font-mono text-sm uppercase tracking-[0.2em] text-muted"
          >
            {t}
            <span className="ml-12 text-accent">+</span>
          </li>
        ))}
      </ul>
    </section>
  );
}