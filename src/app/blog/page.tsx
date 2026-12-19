import type { Metadata } from "next";
import { getPosts, SUBSTACK } from "@/lib/blog";
import { BlogGrid } from "@/components/blog/blog-grid";
import { Newsletter } from "@/components/blog/newsletter";

export const metadata: Metadata = {
  title: "Xcripte — the solo.devx blog",
  description: "Notes on building, breaking and shipping for the web.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Xcripte — the solo.devx blog",
    description: "Notes on building, breaking and shipping for the web.",
    url: "/blog",
    images: ["/opengraph-image.jpg"],
  },
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <main className="pb-24 pt-28 md:pt-36">
      <header className="mx-auto mb-12 grid max-w-7xl items-end gap-8 px-6 md:mb-16 md:grid-cols-[1.4fr_1fr] md:px-10">
        <h1 className="font-display text-[clamp(3rem,9vw,7.5rem)] font-medium uppercase leading-[0.9] tracking-tight">
          <span className="block text-[0.3em] font-normal tracking-[0.02em] text-muted">
            Welcome to
          </span>
          <span className="text-accent">Xcripte</span>
        </h1>
        <div className="md:pb-3">
          <p className="max-w-sm text-base leading-relaxed text-muted">
            Notes on building, testing and shipping for the web: development, security, AI and
            lessons along the way.
          </p>
          <a
            href={SUBSTACK}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-85"
          >
            Join the newsletter →
          </a>
        </div>
      </header>
      <BlogGrid posts={posts} />
      <div className="mt-20">
        <Newsletter />
      </div>
    </main>
  );
}