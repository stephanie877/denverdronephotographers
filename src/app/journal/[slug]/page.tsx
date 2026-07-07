import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <article className="container-x py-24">
      <p className="small-caps text-accent">{post.date}</p>
      <h1 className="h-display mt-4 text-4xl md:text-5xl">{post.title}</h1>
      <div className="prose prose-invert mt-12 max-w-3xl text-muted">
        {post.body.split("\n\n").map((para, i) => (
          <p key={i} className="mb-6 leading-relaxed">
            {para}
          </p>
        ))}
      </div>
    </article>
  );
}
