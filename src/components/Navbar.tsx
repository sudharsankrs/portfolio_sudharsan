"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { BASE_PATH, SITE } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "index" },
  { href: "/projects/", label: "projects" },
  { href: "/resume/", label: "resume" },
  { href: "/blog/", label: "writing" },
  { href: "/about/", label: "about" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 no-print px-4 sm:px-6 ${
        scrolled ? "pt-2.5" : "pt-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border transition-all duration-300 px-3.5 sm:px-4 h-12 ${
          scrolled
            ? "border-[var(--border-strong)] bg-[var(--bg-glass)] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.28)] backdrop-blur-lg"
            : "border-[var(--border)] bg-[var(--bg-glass)]/80 backdrop-blur-md"
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-[13px] font-medium tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-opacity"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--mint)] shadow-[0_0_8px_var(--mint)]" />
          <span>{SITE.brandHandle}</span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="text-[var(--text-muted)]">{SITE.brandAlias}</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-transparent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command menu"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)]/75 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Search className="h-3 w-3" />
            <span>Search</span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-1 py-0.5 text-[10px] leading-none">
              ⌘K
            </kbd>
          </button>

          <a
            href={`${BASE_PATH}/llms.txt`}
            className="hidden lg:inline-flex items-center rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            llms.txt
          </a>

          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle dark or light theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)]/70 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )
            ) : (
              <span className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)]/70 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] p-3 backdrop-blur-lg shadow-xl">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-3.5 py-2.5 font-mono text-xs transition-colors ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCommandPalette();
              }}
              className="mt-1 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-secondary)]"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                Search commands
              </span>
              <span className="text-[10px] text-[var(--text-muted)]">⌘K</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
