import { cacheLife } from "next/cache";
import { createClient, type PortableTextBlock } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, projectId, sanityReady } from "@/sanity/env";

/* Blog data: posts written in the /admin dashboard (Sanity), plus Medium posts pulled in automatically. */

import { MEDIUM_FEED } from "./blog-links";
export { SUBSTACK } from "./blog-links";

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  color: string;
  featured: boolean;
  date: string;
  image: { url: string; alt: string; focus?: string } | null;
  minutes: number;
  source: "site" | "medium";
  href: string;
  original?: string; // the same post on Medium or LinkedIn
};

// Site posts have a body; Medium posts come with ready-made HTML
export type FullPost = Post & { caption: string; body: PortableTextBlock[]; html?: string };

const client = sanityReady ? createClient({ projectId, dataset, apiVersion, useCdn: true }) : null;
const builder = sanityReady ? createImageUrlBuilder({ projectId, dataset }) : null;

// The spot to keep in view when a picture is trimmed to landscape (set with the hotspot tool in /admin)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const focus = (src: any) =>
  src?.hotspot
    ? `${Math.round(src.hotspot.x * 100)}% ${Math.round(src.hotspot.y * 100)}%`
    : "50% 45%";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const imageUrl = (src: any, w = 1600) =>
  builder && src?.asset ? builder.image(src).width(w).auto("format").quality(80).url() : "";

const FIELDS = `_id, title, "slug": slug.current, excerpt, category, color, featured, publishedAt, mainImage, original,
  "minutes": coalesce(readTime, round(length(pt::text(body)) / 5 / 238))`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const shape = (d: any): Post => ({
  id: d._id,
  title: d.title ?? "",
  slug: d.slug ?? "",
  excerpt: d.excerpt ?? "",
  category: d.category ?? "Notes",
  color: d.color ?? "purple",
  featured: !!d.featured,
  date: d.publishedAt ?? new Date().toISOString(),
  image: d.mainImage?.asset
    ? { url: imageUrl(d.mainImage, 1400), alt: d.mainImage.alt ?? "", focus: focus(d.mainImage) }
    : null,
  minutes: Math.max(1, d.minutes ?? 1),
  source: "site",
  href: `/blog/${d.slug}`,
  original: d.original || undefined,
});

async function sitePosts(): Promise<Post[]> {
  if (!client) return [];
  try {
    const rows = await client.fetch(
      `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc){${FIELDS}}`
    );
    return rows.map(shape);
  } catch {
    return [];
  }
}

const PALETTE = ["blue", "green", "orange", "pink", "yellow", "red"];
const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
const tag = (xml: string, name: string) =>
  decode(xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? "");

// Strip anything that could run code from Medium's HTML (it's my own writing, but stay safe)
const clean = (html: string) =>
  html
    .replace(/<(script|style|object|embed|form)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|object|embed|base|meta|link)[^>]*>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*(javascript|data|vbscript):[^"']*\2/gi, '$1="#"')
    .replace(/<img[^>]+medium\.com\/_\/stat[^>]*>/gi, ""); // Medium's tracking pixel

type MediumPost = Post & { html: string };

// Medium posts, read from Medium's public feed. They open here on the site, with a link to Medium.
async function mediumPosts(): Promise<MediumPost[]> {
  try {
    const res = await fetch(MEDIUM_FEED);
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it], i) => {
      const raw = tag(it, "content:encoded");
      const img = raw.match(/<img[^>]+src="([^"]+)"/)?.[1] ?? "";
      // the first picture is already shown at the top, and Medium repeats the title
      const html = clean(raw)
        .replace(/<h3[^>]*>[\s\S]*?<\/h3>/, "")
        .replace(/<figure>[\s\S]*?<\/figure>/, "");
      const text = html
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      const link = tag(it, "link").split("?")[0];
      const slug = "m-" + (link.split("/").filter(Boolean).pop() ?? String(i));
      return {
        id: `medium-${link}`,
        title: tag(it, "title"),
        slug,
        excerpt: text.slice(0, 180) + (text.length > 180 ? "…" : ""),
        category: tag(it, "category") || "Medium",
        color: PALETTE[i % PALETTE.length],
        featured: false,
        date: new Date(tag(it, "pubDate") || Date.now()).toISOString(),
        image: img ? { url: img, alt: "" } : null,
        minutes: Math.max(1, Math.round(text.split(" ").length / 200)),
        source: "medium" as const,
        href: `/blog/${slug}`,
        original: link,
        html,
      };
    });
  } catch {
    return [];
  }
}

const sameTitle = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "");
const plainLink = (u: string) => u.split("?")[0].replace(/\/+$/, "");

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  const [a, b] = await Promise.all([sitePosts(), mediumPosts()]);
  // A post written here and also imported to Medium shows once: the site's own copy wins
  const titles = new Set(a.map((p) => sameTitle(p.title)));
  const links = new Set(a.map((p) => p.original && plainLink(p.original)).filter(Boolean));
  const extra = b.filter(
    (m) => !titles.has(sameTitle(m.title)) && !links.has(plainLink(m.original ?? ""))
  );
  const all = [...a, ...extra.map(({ html: _html, ...p }) => p)].sort(
    (x, y) => +new Date(y.date) - +new Date(x.date)
  );
  if (!all.length && process.env.NODE_ENV === "development") return SAMPLE;
  return all;
}

export async function getPost(slug: string): Promise<FullPost | null> {
  "use cache";
  cacheLife("minutes");
  if (slug.startsWith("m-")) {
    const m = (await mediumPosts()).find((p) => p.slug === slug);
    return m ? { ...m, caption: "", body: [] } : null;
  }
  if (!client) return process.env.NODE_ENV === "development" ? sampleFull(slug) : null;
  try {
    const d = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]{${FIELDS}, body}`,
      { slug }
    );
    if (!d) return null;
    return { ...shape(d), caption: d.mainImage?.caption ?? "", body: d.body ?? [] };
  } catch {
    return null;
  }
}

export async function getSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  const own = (await getPosts()).map((p) => p.slug);
  return own.length ? own : ["__none"];
}

/* Preview content, only shown while developing before the admin is connected */
const SAMPLE: Post[] = [
  [
    "Why every client site I ship gets a security pass",
    "Break",
    "red",
    true,
    "The five checks I run before any site goes live, and the one mistake I see on almost every small-business site.",
  ],
  [
    "Building the Studio page: a black hole in WebGL",
    "Build",
    "purple",
    false,
    "How the vortex hero works, what I cut to keep it smooth on a 10-year-old laptop, and what I'd do differently.",
  ],
  [
    "Next.js 16 caching, explained without jargon",
    "Build",
    "blue",
    false,
    "Cache components, in plain words: what gets saved, for how long, and how to stop showing old data.",
  ],
  [
    "What I learned from my first year freelancing in Lagos",
    "Life",
    "yellow",
    false,
    "Pricing, power cuts, scope creep and the clients who made it worth it.",
  ],
  [
    "Adding an AI assistant to a portfolio for free",
    "AI",
    "green",
    false,
    "A Gemini-powered chat that knows my work, with rate limits so it never costs me a kobo.",
  ],
  [
    "Notes from TryHackMe: my favourite web rooms",
    "Break",
    "orange",
    false,
    "The rooms that taught me the most about real web attacks, in the order I'd do them again.",
  ],
].map(([title, category, color, featured, excerpt], i) => ({
  id: `sample-${i}`,
  title: title as string,
  slug: (title as string)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
  excerpt: excerpt as string,
  category: category as string,
  color: color as string,
  featured: featured as boolean,
  date: new Date(Date.UTC(2026, 11, 16 - i * 4)).toISOString(),
  image:
    i % 3 === 1
      ? null
      : {
          url:
            [
              "/studio/stages/build.webp",
              "",
              "/studio/gaming-desk.webp",
              "/studio/stages/support.webp",
              "",
              "/studio/stages/architect.webp",
            ][i] || "/studio/stages/build.webp",
          alt: "",
        },
  minutes: 4 + i,
  source: "site" as const,
  href: `/blog/${(title as string)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`,
}));

function sampleFull(slug: string): FullPost | null {
  const p = SAMPLE.find((s) => s.slug === slug);
  if (!p) return null;
  const para = (t: string, style = "normal") => ({
    _type: "block",
    _key: Math.random().toString(36).slice(2),
    style,
    children: [{ _type: "span", _key: "s", text: t, marks: [] }],
    markDefs: [],
  });
  return {
    ...p,
    caption: "Preview picture",
    body: [
      para(
        "This is preview text so you can see how an article looks. When the admin is connected, your own words appear here."
      ),
      para("A heading for a new section", "h2"),
      para(
        "Paragraphs, headings, quotes, pictures with captions and code blocks are all supported. Write in the admin, press Publish, and it shows here within a minute."
      ),
      para("Good design is as little design as possible.", "blockquote"),
      para("A smaller heading", "h3"),
      para(
        "Each post gets its own colour on the blog page, so the grid stays bright and easy to scan."
      ),
    ] as unknown as PortableTextBlock[],
  };
}