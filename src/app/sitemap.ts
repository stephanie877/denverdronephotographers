import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://denverdronephotographers.com";
  const staticRoutes = ["", "/services", "/work", "/pricing", "/about", "/book", "/journal"].map(
    (p) => ({ url: `${base}${p}`, lastModified: new Date() })
  );
  const postRoutes = getAllPosts().map((post) => ({
    url: `${base}/journal/${post.slug}`,
    lastModified: new Date(post.date),
  }));
  return [...staticRoutes, ...postRoutes];
}
