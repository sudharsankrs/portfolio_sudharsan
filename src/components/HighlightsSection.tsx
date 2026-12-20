"use client";

import { useEffect, useState } from "react";
import { Award, Check, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import { ADVISORIES, RECOGNITIONS, RECOGNITIONS_STATS } from "@/data/site";
import { SpotlightCard } from "./SpotlightCard";

const SEVERITY_CLASS: Record<string, string> = {
  Critical: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
  High: "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]",
  Medium: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Low: "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]",
};

export function HighlightsSection() {
  const [canHover, setCanHover] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanHover(hover && !reduced);
  }, []);

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section className="mx-auto mt-16 sm:mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="highlights-heading">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            02 · Recognition & Milestones
          </div>
          <h2
            id="highlights-heading"
            className="font-display mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Organizations & key milestones
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {RECOGNITIONS_STATS.map((stat) => (
            <span
              key={stat.label}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[var(--text-secondary)]"
            >
              <strong className="text-[var(--text-primary)]">{stat.value}</strong>
              <span>{stat.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Organization / recognition tiles */}
      <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {RECOGNITIONS.map((org) => (
          <SpotlightCard key={org.name} canHover={canHover} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-xs font-bold text-[var(--text-primary)]">
                {org.abbr}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--mint)]/25 bg-[var(--mint-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--mint)]">
                <ShieldCheck className="h-2.5 w-2.5" />
                {org.badge}
              </span>
            </div>
            <div className="mt-3 font-medium text-sm text-[var(--text-primary)] truncate">{org.name}</div>
            <div className="mt-0.5 font-mono text-[10.5px] text-[var(--text-muted)] truncate">
              {org.sector}
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Milestone / Advisory cards */}
      <div className="mt-10 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
          <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>Selected Milestones</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)] hidden sm:inline">
          Click ID to copy · Replace with your own awards/CVEs
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        {ADVISORIES.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <SpotlightCard key={item.id} canHover={canHover} dashed className="p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id)}
                    className="font-mono text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {item.id}
                  </button>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                      SEVERITY_CLASS[item.severity] ?? SEVERITY_CLASS.Low
                    }`}
                  >
                    {item.severity}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.subtitle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px]">
                <span className="text-[var(--text-muted)]">{item.status}</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id)}
                    className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {isCopied ? <Check className="h-3 w-3 text-[var(--mint)]" /> : <Copy className="h-3 w-3" />}
                    <span>{isCopied ? "Copied" : "Copy ID"}</span>
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:opacity-80"
                  >
                    <span>Link</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
