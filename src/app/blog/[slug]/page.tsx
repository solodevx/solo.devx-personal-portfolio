import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { focus, getPost, getPosts, getSlugs, imageUrl } from "@/lib/blog";
import { tile, when } from "@/components/blog/colors";
import { Share } from "@/components/blog/share";
import { Newsletter } from "@/components/blog/newsletter";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return { title: "Xcripte — solo.devx" };
  // Posts written here are the original; Medium posts point back to Medium
  const canonical = p.source === "medium" && p.original ? p.original : `/blog/${p.slug}`;
  return {
    title: `${p.title} — Xcripte`,
    description: p.excerpt,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.excerpt,
      url: `/blog/${p.slug}`,
      publishedTime: p.date,
      authors: ["Solomon Isu"],
      images: p.image ? [{ url: p.image.url, alt: p.image.alt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.excerpt,
      images: p.image ? [p.image.url] : undefined,
    },
  };
}

const body: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-6 text-[1.05rem] leading-[1.8] text-fg/85">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mb-4 mt-12 font-display text-2xl font-semibold tracking-tight md:text-3xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-8 font-display text-xl font-semibold">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-10 border-l-4 border-accent pl-6 font-display text-2xl font-medium italic leading-snug md:text-3xl">
        {children}
      </blockquote>
    ),
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noreferrer"
        className="text-accent underline underline-offset-4"
      >
        {children}
      </a>
    ),
    code: ({ children }) => (
      <code className="rounded bg-tint px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-6 list-disc space-y-2 pl-6 text-[1.05rem] leading-[1.8] text-fg/85">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-6 list-decimal space-y-2 pl-6 text-[1.05rem] leading-[1.8] text-fg/85">
        {children}
      </ol>
    ),
  },
  types: {
    image: ({ value }) => (
      <figure className="my-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl(value, 1400)}
          alt={value?.alt ?? ""}
          loading="lazy"
          style={{ objectPosition: focus(value) }}
          className="block aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover sm:aspect-[16/10]"
        />
        {value?.caption && (
          <figcaption className="mt-3 text-center text-sm text-muted">{value.caption}</figcaption>
        )}
      </figure>
    ),
    code: ({ value }) => (
      <pre className="my-8 overflow-x-auto rounded-[var(--radius-card)] bg-[#0c0a16] p-5 font-mono text-sm leading-relaxed text-[#e7e5ef]">
        <code>{value?.code}</code>
      </pre>
    ),
  },
};

async function Article({ params }: Props) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!p) notFound();
  const c = tile(p.color);
  const more = all.filter((x) => x.slug !== p.slug).slice(0, 3);
  // Article details for Google (author, date, picture); not shown on the page
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    image: p.image?.url,
    url: `https://solodevx.vercel.app/blog/${p.slug}`,
    author: { "@type": "Person", name: "Solomon Isu", url: "https://solodevx.vercel.app" },
  };

  return (
    <main className="pb-24 pt-28 md:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
      />
      <header className="mx-auto max-w-7xl px-6 md:px-10">
        <Link
          href="/blog"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
        >
          ← All posts
        </Link>
        <p className="mt-8">
          <span
            className="rounded-full px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em]"
            style={{ background: c.bg, color: c.fg }}
          >
            {p.category}
          </span>
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[1.04] tracking-tight">
          {p.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{p.excerpt}</p>
        <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-muted">
          {when(p.date)} · {p.minutes} min read · by solo.devx
        </p>
      </header>

      {p.image && (
        <figure className="mx-auto mt-10 max-w-[908px] px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.image.url}
            alt={p.image.alt}
            style={{ objectPosition: p.image.focus }}
            className="block aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover sm:aspect-[16/10]"
          />
          {p.caption && (
            <figcaption className="mt-3 text-center text-sm text-muted">{p.caption}</figcaption>
          )}
        </figure>
      )}

      <div className="mx-auto mt-14 grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="max-w-[68ch]">
          {p.html ? (
            <div className="md-body" dangerouslySetInnerHTML={{ __html: p.html }} />
          ) : (
            <PortableText value={p.body} components={body} />
          )}
          {p.original && (
            <a
              href={p.original}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              {p.original.includes("linkedin.com")
                ? "Also on LinkedIn"
                : p.original.includes("medium.com")
                  ? "Read it on Medium"
                  : "Read the original"}{" "}
              ↗
            </a>
          )}
          <div className="mt-12 border-t border-line pt-8 lg:hidden">
            <Share title={p.title} />
          </div>
        </article>
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-10">
            <Share title={p.title} />
            {more.length > 0 && (
              <div>
                <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted">
                  More notes
                </p>
                <ul className="space-y-3">
                  {more.map((m) => {
                    const t = tile(m.color);
                    return (
                      <li key={m.id}>
                        <Link
                          href={m.href}
                          className="block rounded-[var(--radius-card)] p-4 transition-transform hover:-translate-y-0.5"
                          style={{ background: t.bg, color: t.fg }}
                        >
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-80">
                            ● {m.category}
                          </span>
                          <span className="mt-2 block text-sm font-semibold leading-snug">
                            {m.title}
                          </span>
                          <span className="mt-2 block text-xs opacity-75">Read more →</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mt-24" style={{ background: c.bg, color: c.fg }}>
          <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
            <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.2em] opacity-80">
              ● Related notes
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {more.map((m) => (
                <Link key={m.id} href={m.href} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-black/20">
                    {m.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={m.image.url}
                        alt={m.image.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <p className="mt-4 font-semibold leading-snug">{m.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="mt-20">
        <Newsletter color={p.color === "pink" ? "#4b23c9" : "#e0197d"} />
      </div>
    </main>
  );
}

export default function PostPage(props: Props) {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <Article {...props} />
    </Suspense>
  );
}