"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  CornerDownLeft,
  FileText,
  MousePointer2,
  Search,
  SunMoon,
  Terminal,
} from "lucide-react";
import { BLOG_POSTS, SITE } from "@/data/site";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  group: "Pages" | "Actions" | "Writing";
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const openDialog = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    setQuery("");
    setActiveIndex(0);
    if (!dlg.open) {
      dlg.showModal();
    }
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const closeDialog = () => {
    const dlg = dialogRef.current;
    if (dlg?.open) dlg.close();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) {
          closeDialog();
        } else {
          openDialog();
        }
      }
    };
    const onCustomOpen = () => openDialog();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string) => {
      closeDialog();
      router.push(href);
    };
    return [
      { id: "home", group: "Pages", label: "Index / Home", hint: "/", keywords: "home index main", action: () => go("/") },
      { id: "projects", group: "Pages", label: "Projects", hint: "/projects", keywords: "projects work tools code", action: () => go("/projects/") },
      { id: "resume", group: "Pages", label: "Resume / CV", hint: "/resume", keywords: "resume cv pdf experience", action: () => go("/resume/") },
      { id: "blog", group: "Pages", label: "Writing & Dispatches", hint: "/blog", keywords: "blog writing articles notes", action: () => go("/blog/") },
      { id: "about", group: "Pages", label: "About", hint: "/about", keywords: "about bio principles", action: () => go("/about/") },
      { id: "contact", group: "Pages", label: "Contact", hint: "/contact", keywords: "contact email dm social", action: () => go("/contact/") },
      {
        id: "copy-email",
        group: "Actions",
        label: copied ? "Email Copied!" : `Copy Email (${SITE.email})`,
        hint: "clipboard",
        keywords: "email copy mail contact",
        action: () => {
          navigator.clipboard?.writeText(SITE.email).catch(() => {});
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            closeDialog();
          }, 650);
        },
      },
      {
        id: "theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Theme`,
        hint: "theme",
        keywords: "theme dark light mode appearance",
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          closeDialog();
        },
      },
      {
        id: "swarm",
        group: "Actions",
        label: "Rebuild this page (Cursor Swarm)",
        hint: "easter egg",
        keywords: "swarm cursorcraft rebuild animate multiplayer",
        action: () => {
          closeDialog();
          window.dispatchEvent(new Event("trigger-swarm-rebuild"));
        },
      },
      ...BLOG_POSTS.map((post) => ({
        id: `post-${post.slug}`,
        group: "Writing" as const,
        label: post.title,
        hint: post.readTime,
        keywords: `${post.title} ${post.category} ${post.tags.join(" ")}`,
        action: () => go(`/blog/${post.slug}/`),
      })),
    ];
  }, [router, resolvedTheme, setTheme, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].action();
    }
  };

  const renderIcon = (item: CommandItem) => {
    if (item.id === "copy-email") return copied ? <Check className="h-3.5 w-3.5 text-[var(--mint)]" /> : <Copy className="h-3.5 w-3.5" />;
    if (item.id === "theme") return <SunMoon className="h-3.5 w-3.5" />;
    if (item.id === "swarm") return <MousePointer2 className="h-3.5 w-3.5 text-[var(--accent)]" />;
    if (item.group === "Writing") return <FileText className="h-3.5 w-3.5" />;
    return <Terminal className="h-3.5 w-3.5" />;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Command palette"
      data-swarm-ignore="true"
      className="cmd-dialog"
      onClick={(e) => {
        // Light-dismiss when clicking backdrop outside panel
        if (e.target === dialogRef.current) closeDialog();
      }}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
      }}
    >
      <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to page, article, or action…"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={closeDialog}
            className="rounded border border-[var(--border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 overscroll-contain">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching commands for “{query}”.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[var(--text-muted)] shrink-0">{renderIcon(item)}</span>
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                        <span>{item.hint}</span>
                        {active && <CornerDownLeft className="h-3 w-3 text-[var(--accent)]" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-surface)]/50 px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <span>{filtered.length} commands</span>
        </div>
      </div>
    </dialog>
  );
}
