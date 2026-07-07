import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on aerial photography and CRE marketing in Denver.",
};

export default function Journal() {
  const posts = getAllPosts();
  return (
    <div className="container-x py-24">
      <p className="small-caps text-accent">Journal</p>
      <h1 className="h-display mt-4 text-5xl md:text-6xl">Field notes.</h1>

      <div className="mt-16 divide-y divide-border/60">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/journal/${p.slug}`}
            className="block py-8 transition hover:pl-2"
          >
            <div className="small-caps text-muted">{p.date}</div>
            <div className="h-display mt-2 text-2xl">{p.title}</div>
            <div className="mt-2 max-w-2xl text-muted">{p.excerpt}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
