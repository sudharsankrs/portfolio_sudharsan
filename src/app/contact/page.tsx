"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE } from "@/data/site";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const channels = [
    {
      label: "Email",
      value: SITE.email,
      desc: "Best for engineering roles, collaborations, or project inquiries.",
      href: `mailto:${SITE.email}`,
    },
    {
      label: "GitHub",
      value: `github.com/${SITE.githubUsername}`,
      desc: "Open-source tools, systems code, and side projects.",
      href: SITE.socials.github,
    },
    {
      label: "LinkedIn",
      value: `linkedin.com/in/${SITE.handle}`,
      desc: "Work history, credentials, and direct recruiting messages.",
      href: SITE.socials.linkedin,
    },
    {
      label: "X / Twitter",
      value: SITE.twitterHandle,
      desc: "Quick DMs, engineering notes, and project updates.",
      href: SITE.socials.twitter,
    },
    {
      label: "Medium",
      value: `@${SITE.handle}`,
      desc: "Cross-posted technical writeups and walkthroughs.",
      href: SITE.socials.medium,
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-16">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        Contact
      </div>
      <h1 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)]">
        Let’s talk shop
      </h1>
      <p className="mt-3 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
        DMs and email are open for software engineering roles, open-source collaborations, or interesting builds.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[var(--mint)]" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copied ? "Copied!" : `Copy ${SITE.email}`}</span>
        </button>
        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-xs hover:border-[var(--accent-border)] transition-colors"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Open mail app</span>
        </a>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {channels.map((ch) => (
          <a
            key={ch.label}
            href={ch.href}
            target={ch.href.startsWith("http") ? "_blank" : undefined}
            rel={ch.href.startsWith("http") ? "noreferrer" : undefined}
            className="surface-card group rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)]"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <span>{ch.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:text-[var(--accent)] transition-colors" />
            </div>
            <h2 className="mt-2 font-display text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] break-all">
              {ch.value}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{ch.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
