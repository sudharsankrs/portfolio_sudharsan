"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUp, Check, Copy } from "lucide-react";
import { BASE_PATH, SITE } from "@/data/site";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <footer className="relative z-10 mt-16 sm:mt-24 border-t border-[var(--border)] bg-[var(--bg-elevated)]/85 backdrop-blur-md no-print">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-20 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[var(--border)]">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint)]" />
              Let’s talk · {SITE.location}
            </div>
            <h2 className="font-display mt-3 text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.12]">
              {SITE.footerHeadline}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
              {SITE.footerBody}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex max-w-full items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 sm:px-5 py-2.5 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[var(--mint)]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied email!" : SITE.email}</span>
              </button>
              <Link
                href="/resume/"
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
              >
                Resume / CV
              </Link>
              <Link
                href="/projects/"
                className="inline-flex items-center rounded-full border border-[var(--border)] px-4 py-2.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                Projects
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8 sm:gap-10 lg:justify-items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Pages
              </div>
              <ul className="mt-3.5 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
                    Index
                  </Link>
                </li>
                <li>
                  <Link href="/projects/" className="hover:text-[var(--text-primary)] transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/resume/" className="hover:text-[var(--text-primary)] transition-colors">
                    Resume
                  </Link>
                </li>
                <li>
                  <Link href="/blog/" className="hover:text-[var(--text-primary)] transition-colors">
                    Writing
                  </Link>
                </li>
                <li>
                  <Link href="/about/" className="hover:text-[var(--text-primary)] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact/" className="hover:text-[var(--text-primary)] transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Elsewhere
              </div>
              <ul className="mt-3.5 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a href={SITE.socials.github} target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={SITE.socials.twitter} target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                    X ({SITE.twitterHandle})
                  </a>
                </li>
                <li>
                  <a href={SITE.socials.medium} target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                    Medium
                  </a>
                </li>
                <li>
                  <a href={`${BASE_PATH}/llms.txt`} className="hover:text-[var(--text-primary)] transition-colors">
                    llms.txt
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--text-muted)]">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {SITE.fullName}</span>
            <Link href="/contact/" className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </Link>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <span>up we go</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
