import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroBadgeStage } from "@/components/HeroBadgeStage";
import { MinimalProjectsRow } from "@/components/MinimalProjectsRow";
import { HighlightsSection } from "@/components/HighlightsSection";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BLOG_POSTS, EXPERIENCE_TIMELINE, PROJECTS } from "@/data/site";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const latestPosts = BLOG_POSTS.slice(0, 5);

  return (
    <>
      {/* 00 · Interactive Lanyard ID Badge */}
      <HeroBadgeStage />

      {/* 01 · Featured Projects */}
      <ScrollReveal>
        <section className="mx-auto mt-14 sm:mt-20 max-w-6xl px-4 sm:px-6" aria-labelledby="projects-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                01 · Selected Work
              </div>
              <h2
                id="projects-heading"
                className="font-display mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              >
                Things I&apos;ve shipped
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Open-source tools, systems, and web products. Click any card to expand.
              </p>
            </div>
            <Link
              href="/projects/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:opacity-80 transition-opacity shrink-0"
            >
              <span>view all projects</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <MinimalProjectsRow projects={featuredProjects} />
        </section>
      </ScrollReveal>

      {/* 02 · Recognition & Milestones */}
      <ScrollReveal>
        <HighlightsSection />
      </ScrollReveal>

      {/* 03 · Dispatches & Writeups */}
      <ScrollReveal>
        <section className="mx-auto mt-16 sm:mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="writing-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                03 · Writing
              </div>
              <h2
                id="writing-heading"
                className="font-display mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              >
                Dispatches &amp; writeups
              </h2>
            </div>
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:opacity-80 transition-opacity shrink-0"
            >
              <span>All essays &amp; notes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {latestPosts.map((post, i) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className={`surface-card group rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] ${
                  i === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span>
                      {post.date} · {post.readTime}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                      >
                        # {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display mt-3 text-lg sm:text-xl font-bold tracking-[-0.025em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* 04 · Experience & Credentials */}
      <ScrollReveal>
        <section className="mx-auto mt-16 sm:mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="experience-heading">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                04 · Experience &amp; Credentials
              </div>
              <h2
                id="experience-heading"
                className="font-display mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.12]"
              >
                From prototypes to production systems.
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                I learn fastest inside real engineering problems — architecting APIs, polishing interfaces,
                debugging performance bottlenecks, and shipping open-source software that stays simple to maintain.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/resume/"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
                >
                  <span>Full Resume &amp; PDF</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/about/"
                  className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
                >
                  More about me
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono text-[11px] text-[var(--text-muted)]">
                <span>Timeline · {EXPERIENCE_TIMELINE.length} Milestones</span>
                <Link href="/resume/" className="text-[var(--accent)] hover:opacity-80">
                  Full CV →
                </Link>
              </div>

              <div className="mt-5 relative space-y-5 pl-5 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-[var(--border-strong)]">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={`${item.title}-${item.period}`} className="relative">
                    <span
                      className={`absolute -left-5 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] ${
                        item.kind === "role" ? "bg-[var(--mint)]" : "bg-[var(--accent)]"
                      }`}
                    />
                    <div className="surface-card rounded-xl p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span>{item.period}</span>
                        <span className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px]">
                          {item.meta}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base sm:text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <div className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">{item.org}</div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
