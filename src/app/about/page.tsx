import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRINCIPLES, SITE } from "@/data/site";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-16">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        About
      </div>
      <h1 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[var(--text-primary)]">
        Breaking things carefully, then building the fix.
      </h1>

      <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
        <p>
          I&apos;m <strong className="text-[var(--text-primary)]">{SITE.fullName}</strong> (going by{" "}
          <code className="rounded bg-[var(--code-bg)] border border-[var(--border)] px-1.5 py-0.5 font-mono text-xs">
            {SITE.handle}
          </code>{" "}
          or{" "}
          <code className="rounded bg-[var(--code-bg)] border border-[var(--border)] px-1.5 py-0.5 font-mono text-xs">
            {SITE.twitterHandle}
          </code>
          ) — a {SITE.role.toLowerCase()} based in {SITE.location}.
        </p>
        <p>{SITE.shortBio}</p>
        <p>
          Update this story, your principles, and all links directly inside{" "}
          <code className="rounded bg-[var(--code-bg)] border border-[var(--border)] px-1.5 py-0.5 font-mono text-xs">
            src/data/site.ts
          </code>
          .
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {SITE.stats.map((stat) => (
          <div key={stat.label} className="surface-card rounded-2xl p-4">
            <div className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
              {stat.value}
            </div>
            <div className="mt-1 font-mono text-[10.5px] text-[var(--text-muted)]">{stat.label}</div>
          </div>
        ))}
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)]">
          A few things that define how I work
        </h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRINCIPLES.map((item) => (
            <div key={item.title} className="surface-card rounded-2xl p-5">
              <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          href="/projects/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
        >
          <span>Explore Projects</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/contact/"
          className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-xs hover:border-[var(--accent-border)] transition-colors"
        >
          Get in touch
        </Link>
      </div>
    </div>
  );
}
