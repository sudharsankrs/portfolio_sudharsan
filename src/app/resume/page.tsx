"use client";

import { useState } from "react";
import { ArrowUpRight, Braces, Check, Copy, FileText, Printer } from "lucide-react";
import { RESUME, SITE } from "@/data/site";

export default function ResumePage() {
  const [mode, setMode] = useState<"visual" | "json">("visual");
  const [copied, setCopied] = useState(false);

  const jsonPayload = JSON.stringify(
    {
      name: SITE.fullName,
      role: SITE.role,
      location: SITE.location,
      email: SITE.email,
      website: SITE.siteUrl,
      socials: SITE.socials,
      education: RESUME.education,
      skills: RESUME.skills,
      experience: RESUME.experience,
      certifications: RESUME.certifications,
      achievements: RESUME.achievements,
    },
    null,
    2
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-28 sm:pt-32 pb-16">
      {/* Top toolbar */}
      <div className="no-print flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Curriculum Vitae
          </div>
          <h1 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
            Resume
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setMode("visual")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors cursor-pointer ${
                mode === "visual"
                  ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <FileText className="h-3 w-3" />
              <span>Visual</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("json")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition-colors cursor-pointer ${
                mode === "json"
                  ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Braces className="h-3 w-3" />
              <span>JSON</span>
            </button>
          </div>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono text-xs hover:border-[var(--accent-border)] transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[var(--mint)]" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Copy Email"}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {mode === "json" ? (
        <pre className="surface-card rounded-2xl p-5 sm:p-6 overflow-x-auto font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
          <code>{jsonPayload}</code>
        </pre>
      ) : (
        <article className="surface-card rounded-2xl p-6 sm:p-10 space-y-8 print:shadow-none print:border-none print:p-0">
          {/* Header */}
          <div className="border-b border-[var(--border)] pb-6">
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
              {SITE.fullName}
            </h1>
            <p className="mt-1 text-base text-[var(--accent)] font-medium">{SITE.role}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
              <span>{SITE.email}</span>
              <span>|</span>
              <span>{SITE.domain}</span>
              <span>|</span>
              <a href={SITE.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--text-primary)]">
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href={SITE.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--text-primary)]">
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href={SITE.socials.twitter} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 hover:text-[var(--text-primary)]">
                {SITE.twitterHandle} <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Education */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-3">
              Education
            </h2>
            <div className="space-y-4">
              {RESUME.education.map((edu) => (
                <div key={edu.school} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">{edu.school}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{edu.degree}</p>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-3">
              Technical Skills
            </h2>
            <div className="space-y-2.5 text-sm">
              {RESUME.skills.map((s) => (
                <div key={s.group} className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                  <span className="font-semibold text-[var(--text-primary)] shrink-0">{s.group}:</span>
                  <span className="text-[var(--text-secondary)]">{s.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-3">
              Work Experience
            </h2>
            <div className="space-y-6">
              {RESUME.experience.map((job) => (
                <div key={`${job.company}-${job.role}`}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      {job.company} <span className="text-[var(--text-muted)] font-normal">|</span> {job.role}{" "}
                      <span className="text-[var(--text-muted)] font-normal">|</span>{" "}
                      <span className="text-xs font-mono text-[var(--text-muted)]">{job.mode}</span>
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">{job.period}</span>
                  </div>
                  <ul className="mt-2 list-disc pl-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {job.bullets.map((b, bi) => (
                      <li key={bi}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-3">
              Certifications
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {RESUME.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </section>

          {/* Achievements */}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-3">
              Achievements
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {RESUME.achievements.map((ach) => (
                <li key={ach}>{ach}</li>
              ))}
            </ul>
          </section>
        </article>
      )}
    </div>
  );
}
