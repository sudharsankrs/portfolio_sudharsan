"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { MinimalProjectsRow } from "@/components/MinimalProjectsRow";
import { PROJECTS, SITE } from "@/data/site";

const TABS = [
  { id: "all", label: "All" },
  { id: "tools", label: "Dev Tools" },
  { id: "systems", label: "Systems" },
  { id: "web", label: "Web Platforms" },
] as const;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof TABS)[number]["id"]>("all");

  const filtered = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  const featured = filtered.filter((p) => p.featured);
  const sideQuests = filtered.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-32 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Projects · Archive
          </div>
          <h1 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
            Things I&apos;ve shipped
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
            Selected work and side quests. Open-source tools, APIs, and web systems.
          </p>
        </div>

        <a
          href={SITE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)] hover:opacity-80 shrink-0"
        >
          <span>github.com/{SITE.githubUsername}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const count =
            tab.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === tab.id).length;
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-xs border transition-colors cursor-pointer ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {featured.length > 0 && (
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em]">
              Featured
            </h2>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              click card to expand
            </span>
          </div>
          <MinimalProjectsRow projects={featured} />
        </section>
      )}

      {sideQuests.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.025em] mb-4">
            Side Quests
          </h2>
          <MinimalProjectsRow projects={sideQuests} />
        </section>
      )}
    </div>
  );
}
