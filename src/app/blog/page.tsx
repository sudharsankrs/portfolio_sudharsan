"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/site";

const CATEGORIES = ["All", "Engineering", "Architecture", "Case Studies", "Notes"] as const;

export default function BlogPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered = useMemo(
    () => (category === "All" ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category)),
    [category]
  );

  const groupedByYear = useMemo(() => {
    const map = new Map<string, typeof BLOG_POSTS>();
    for (const post of filtered) {
      const arr = map.get(post.year) ?? [];
      arr.push(post);
      map.set(post.year, arr);
    }
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-28 sm:pt-32 pb-12">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        Writing · Notes &amp; Deep Dives
      </div>
      <h1 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
        Dispatches &amp; writeups
      </h1>
      <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
        Firsthand notes on systems engineering, API design, UI craft, and tools I&apos;ve built along the way.
      </p>

      {/* Category filters */}
      <div className="mt-8 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All" ? BLOG_POSTS.length : BLOG_POSTS.filter((p) => p.category === cat).length;
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Grouped post list */}
      <div className="mt-10 space-y-12">
        {groupedByYear.map(([year, posts]) => (
          <section key={year}>
            <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-2.5">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em]">{year}</h2>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {posts.length} {posts.length === 1 ? "post" : "posts"}
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  className="surface-card group block rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span>
                      {post.date} · {post.readTime} · {post.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 group-hover:text-[var(--accent)] transition-colors" />
                  </div>
                  <h3 className="font-display mt-2 text-lg sm:text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                      >
                        # {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
