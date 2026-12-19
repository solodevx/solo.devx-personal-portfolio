import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";

const SITE = "https://solodevx.vercel.app";

// /sitemap.xml: the list of pages Google should know about (blog posts added automatically)
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts().catch(() => []);
  return [
    { url: SITE, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/studio`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    // Only posts written here; Medium posts belong to Medium in search results
    ...posts
      .filter((p) => p.source === "site")
      .map((p) => ({
        url: `${SITE}/blog/${p.slug}`,
        lastModified: new Date(p.date),
        changeFrequency: "yearly" as const,
        priority: 0.7,
      })),
  ];
}