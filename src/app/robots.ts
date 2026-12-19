import type { MetadataRoute } from "next";

// /robots.txt: let search engines in, keep them out of the admin and the API
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: "https://solodevx.vercel.app/sitemap.xml",
  };
}