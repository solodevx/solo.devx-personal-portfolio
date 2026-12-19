import Link from "next/link";
import { getPosts } from "@/lib/blog";
import { pinnedNotes } from "@/data/notes";
import { tile, when } from "@/components/blog/colors";

type Card = {
  key: string;
  title: string;
  where: string;
  date: string;
  href: string;
  external: boolean;
  image: string;
  fit: "cover" | "contain";
  color: string;
  original: string;
};

const same = (u: string) =>
  u
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/[?#].*$/, "")
    .replace(/\/$/, "");

export async function LatestNotes() {
  const posts = (await getPosts()).filter((p) => !p.id.startsWith("sample-"));

  const cards: Card[] = posts.map((p) => ({
    key: p.id,
    title: p.title,
    where: p.source === "medium" ? "Medium" : p.category,
    date: p.date,
    href: p.href,
    external: false,
    image: p.image?.url ?? "",
    fit: "cover",
    color: p.color,
    original: p.original ?? "",
  }));

  // Pinned posts fill in when the feed hasn't got them (e.g. LinkedIn, or Medium being slow)
  for (const n of pinnedNotes) {
    if (cards.some((c) => same(c.original) === same(n.href))) continue;
    cards.push({
      key: n.href,
      title: n.title,
      where: n.where,
      date: n.date,
      href: n.href,
      external: true,
      image: n.image,
      fit: n.fit ?? "cover",
      color: "purple",
      original: n.href,
    });
  }

  const latest = cards.sort((a, b) => +new Date(b.date) - +new Date(a.date)).slice(0, 3);
  if (!latest.length) return null;

  return (
    <section id="notes" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.2em] text-accent">08 — BLOG</p>
          <h2 className="headline text-5xl md:text-7xl">XCRIPTE.</h2>
          <p className="mt-4 max-w-md text-muted">
            What I learn building and breaking things for clients, written down so you can skip the
            mistakes.
          </p>
        </div>
        <Link
          href="/blog"
          className="font-mono text-xs tracking-[0.15em] text-accent underline-offset-4 hover:underline"
        >
          READ THE BLOG →
        </Link>
      </div>

      <ul className={`grid gap-6 ${latest.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {latest.map((c) => {
          const t = tile(c.color);
          const body = (
            <>
              <div
                className="relative aspect-[16/10] overflow-hidden rounded-card border border-line"
                style={{
                  background: c.image ? (c.fit === "contain" ? "#ffffff" : "var(--surface)") : t.bg,
                }}
              >
                {c.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                      c.fit === "contain" ? "object-contain p-3" : "object-cover"
                    }`}
                  />
                ) : (
                  <span
                    className="absolute inset-0 grid place-items-center p-6 text-center font-display text-xl font-bold"
                    style={{ color: t.fg }}
                  >
                    {c.title}
                  </span>
                )}
              </div>
              <p className="mt-4 font-mono text-[11px] tracking-[0.15em] text-muted">
                {c.where.toUpperCase()} · {when(c.date).toUpperCase()}
                {c.external && " ↗"}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold leading-snug group-hover:text-accent">
                {c.title}
              </h3>
            </>
          );
          return (
            <li key={c.key}>
              {c.external ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="group block">
                  {body}
                </a>
              ) : (
                <Link href={c.href} className="group block">
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}