import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG_POSTS } from "@/data/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 pt-28 sm:pt-32 pb-16">
      <Link
        href="/blog/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All writing</span>
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
          <span>·</span>
          <span className="text-[var(--accent)]">{post.category}</span>
        </div>
        <h1 className="font-display mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.15] text-[var(--text-primary)]">
          {post.title}
        </h1>
        <p className="mt-3 text-base text-[var(--text-secondary)] leading-relaxed">{post.excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
            >
              # {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose-article mt-8">
        {post.content.map((block, idx) => {
          if (block.type === "h2") return <h2 key={idx}>{block.text}</h2>;
          if (block.type === "h3") return <h3 key={idx}>{block.text}</h3>;
          if (block.type === "quote") return <blockquote key={idx}>{block.text}</blockquote>;
          if (block.type === "code") {
            return (
              <pre key={idx}>
                <code>{block.text}</code>
              </pre>
            );
          }
          if (block.type === "ul") {
            return (
              <ul key={idx}>
                {block.items?.map((item, ii) => (
                  <li key={ii}>{item}</li>
                ))}
              </ul>
            );
          }
          return <p key={idx}>{block.text}</p>;
        })}
      </div>
    </article>
  );
}
