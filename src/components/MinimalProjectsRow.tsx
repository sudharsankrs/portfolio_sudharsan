"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Github, Star } from "lucide-react";
import { SITE, type ProjectItem } from "@/data/site";
import { extractRepoFullName, extractRepoName } from "@/lib/github";

function ProjectAccordionCard({
  project,
  starCount,
  isExpanded,
  canHoverSpotlight,
  onToggle,
}: {
  project: ProjectItem;
  starCount: number;
  isExpanded: boolean;
  canHoverSpotlight: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const sheen = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, var(--spotlight-sheen), transparent 72%)`;

  return (
    <motion.div
      layout
      onClick={onToggle}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      onPointerMove={(e) => {
        if (!canHoverSpotlight) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      transition={{ layout: { duration: 0.34, ease: [0.22, 1, 0.36, 1] } }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 sm:p-6 cursor-pointer outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
        isExpanded
          ? "lg:flex-[2.4] border-[var(--accent-border)] bg-[var(--bg-elevated)] shadow-[0_18px_45px_-24px_rgba(79,70,229,0.45)]"
          : "lg:flex-1 border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)]"
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheen, opacity: hovered && canHoverSpotlight ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* Top metadata row */}
      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <span>{project.year}</span>
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
            <Star className="h-2.5 w-2.5 text-amber-500 fill-amber-500/30" />
            {starCount}
          </span>
        </div>
        {project.featured && (
          <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[9.5px] font-semibold text-[var(--accent)]">
            FEATURED
          </span>
        )}
      </div>

      {/* Body */}
      {isExpanded ? (
        <motion.div
          key={`${project.id}-expanded`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 flex-1 py-5"
        >
          <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-[var(--accent)]">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          {project.metrics.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5"
                >
                  <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {metric.value}
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)]">{metric.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-[var(--text-muted)]/55 cursor-not-allowed"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live</span>
              </span>
            )}
          </div>
        </motion.div>
      ) : (
        <div className="relative z-10 flex-1 flex flex-col justify-center py-4 lg:py-6 min-w-0">
          <h3 className="font-display text-lg sm:text-[21px] font-bold tracking-[-0.025em] text-[var(--text-primary)] truncate transition-colors group-hover:text-[var(--accent)]">
            {project.title}
          </h3>
          {project.stack.length > 0 && (
            <div className="mt-2 sm:mt-2.5 flex items-center gap-2 min-w-0">
              <span className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] truncate max-w-[160px] sm:max-w-[130px]">
                {project.stack[0]}
              </span>
              {project.stack.length > 1 && (
                <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
                  +{project.stack.length - 1}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Footer action */}
      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
        <span>{isExpanded ? "COLLAPSE" : "EXPAND"}</span>
        {isExpanded ? (
          project.writeup ? (
            <Link
              href={project.writeup}
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium normal-case tracking-normal text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <span>case study →</span>
            </Link>
          ) : (
            <ChevronUp className="h-3.5 w-3.5" />
          )
        ) : (
          <ChevronDown className="h-3.5 w-3.5" />
        )}
      </div>
    </motion.div>
  );
}

export function MinimalProjectsRow({ projects }: { projects: ProjectItem[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [stars, setStars] = useState<Record<string, number>>({});
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanHover(hover && !reduced);
  }, []);

  useEffect(() => {
    if (!SITE.githubUsername) return;
    let cancelled = false;
    fetch(`https://api.github.com/users/${encodeURIComponent(SITE.githubUsername)}/repos?per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return;
        const map: Record<string, number> = {};
        for (const repo of data) {
          if (typeof repo?.stargazers_count === "number") {
            if (typeof repo.name === "string") map[repo.name.toLowerCase()] = repo.stargazers_count;
            if (typeof repo.full_name === "string") map[repo.full_name.toLowerCase()] = repo.stargazers_count;
          }
        }
        if (Object.keys(map).length) setStars((prev) => ({ ...prev, ...map }));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!projects.length) return null;

  return (
    <div className="flex flex-col lg:flex-row gap-4 items-stretch">
      {projects.map((project) => {
        const fullKey = extractRepoFullName(project.github);
        const nameKey = extractRepoName(project.github);
        const starCount = stars[fullKey] ?? stars[nameKey] ?? project.stars ?? 0;
        return (
          <ProjectAccordionCard
            key={project.id}
            project={project}
            starCount={starCount}
            isExpanded={expandedId === project.id}
            canHoverSpotlight={canHover}
            onToggle={() => setExpandedId((cur) => (cur === project.id ? null : project.id))}
          />
        );
      })}
    </div>
  );
}
