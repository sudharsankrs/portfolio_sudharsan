"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MousePointer2 } from "lucide-react";
import { BASE_PATH } from "@/data/site";

declare global {
  interface Window {
    __swarmRebuild?: {
      start: () => void;
      stop: () => void;
      running: boolean;
    };
  }
}

const SCRIPT_ID = "cursor-craft-swarm-script";
let loaderPromise: Promise<Window["__swarmRebuild"] | null> | null = null;

function loadSwarmScript(): Promise<Window["__swarmRebuild"] | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (window.__swarmRebuild) return Promise.resolve(window.__swarmRebuild);
  if (loaderPromise) return loaderPromise;

  loaderPromise = new Promise((resolve) => {
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) {
      existing.addEventListener("load", () => resolve(window.__swarmRebuild ?? null), { once: true });
      existing.addEventListener("error", () => {
        loaderPromise = null;
        resolve(null);
      }, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = `${BASE_PATH}/cursor-craft/swarm.js`;
    script.async = true;
    script.onload = () => resolve(window.__swarmRebuild ?? null);
    script.onerror = () => {
      loaderPromise = null;
      script.remove();
      resolve(null);
    };
    document.body.appendChild(script);
  });

  return loaderPromise;
}

export function CursorCraftButton() {
  const pathname = usePathname();
  const [running, setRunning] = useState(false);
  const [loading, setLoading] = useState(false);
  const prevPath = useRef(pathname);

  const handleStart = useCallback(() => {
    if (loading || running) return;
    if (window.__swarmRebuild) {
      window.__swarmRebuild.start();
      return;
    }
    setLoading(true);
    loadSwarmScript().then((api) => {
      setLoading(false);
      api?.start();
    });
  }, [loading, running]);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => loadSwarmScript(), { timeout: 2500 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => loadSwarmScript(), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onState = (e: Event) => {
      const detail = (e as CustomEvent<{ running?: boolean }>).detail;
      setRunning(Boolean(detail?.running));
    };
    const onTrigger = () => handleStart();

    window.addEventListener("swarm-rebuild:state", onState);
    window.addEventListener("trigger-swarm-rebuild", onTrigger);
    return () => {
      window.removeEventListener("swarm-rebuild:state", onState);
      window.removeEventListener("trigger-swarm-rebuild", onTrigger);
    };
  }, [handleStart]);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      if (window.__swarmRebuild?.running) {
        window.__swarmRebuild.stop();
      }
    }
  }, [pathname]);

  return (
    <button
      type="button"
      onClick={handleStart}
      disabled={loading}
      data-swarm-ignore="true"
      aria-label="Rebuild this page with Cursor Swarm"
      title="Watch a swarm of multiplayer cursors rebuild this page live"
      className={`no-print fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-3 py-2 sm:px-3.5 sm:py-2 font-sans text-[11px] sm:text-xs font-medium text-[var(--text-primary)] shadow-[0_8px_28px_-8px_rgba(9,9,11,0.22)] dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[0_12px_30px_-8px_rgba(79,70,229,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer select-none ${
        running ? "opacity-0 pointer-events-none scale-95" : "opacity-100 scale-100"
      }`}
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent)]" />
      ) : (
        <MousePointer2 className="h-3.5 w-3.5 text-[var(--accent)] fill-[var(--accent)]/20" />
      )}
      <span>{loading ? "Loading…" : "Rebuild this page"}</span>
    </button>
  );
}
