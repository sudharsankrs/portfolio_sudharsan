"use client";

import { useEffect, useRef } from "react";

const DARK_PALETTE = ["#4c1d95", "#6d28d9", "#8b7cf6", "#a78bfa", "#34d399", "#67e8f9"];
const LIGHT_PALETTE = ["#3730a3", "#4f46e5", "#6366f1", "#16a34a", "#22c55e", "#84cc16"];

interface Pixel {
  born: number;
  color: string;
  life: number;
  maxAlpha: number;
}

export function CursorPixelTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pixels = new Map<string, Pixel>();
    let prev: { x: number; y: number } | null = null;
    let rafId = 0;
    let resizeRaf = 0;
    let vw = 0;
    let vh = 0;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w === vw && h === vh) return;
      vw = w;
      vh = h;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };

    resize();

    const onResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        resize();
      });
    };

    const draw = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, vw, vh);

      pixels.forEach((px, key) => {
        const progress = (now - px.born) / px.life;
        if (progress >= 1) {
          pixels.delete(key);
          return;
        }
        const step = Math.floor(4 * progress);
        const alpha = px.maxAlpha * (1 - step / 4);
        const inset = step >= 3 ? 2 : step >= 2 ? 1 : 0;
        const size = 7 - 2 * inset;
        const [gx, gy] = key.split(",").map(Number);

        ctx.globalAlpha = alpha;
        ctx.fillStyle = px.color;
        ctx.fillRect(8 * gx + inset, 8 * gy + inset, size, size);
      });

      ctx.globalAlpha = 1;
      rafId = pixels.size > 0 ? requestAnimationFrame(draw) : 0;
    };

    const addPixel = (gx: number, gy: number, baseIdx: number, isDark: boolean) => {
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const idx =
        Math.random() < 0.08 ? 0 : Math.min(palette.length - 1, baseIdx + Math.floor(Math.random() * 2));
      pixels.set(`${gx},${gy}`, {
        born: performance.now(),
        color: palette[idx],
        life: 880 * (0.7 + 0.5 * Math.random()),
        maxAlpha: isDark ? 0.68 : 0.82,
      });
    };

    const spawnAt = (x: number, y: number, isDark: boolean) => {
      const gx = Math.floor(x / 8);
      const gy = Math.floor(y / 8);
      addPixel(gx, gy, 1, isDark);

      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        if (Math.random() < 0.75) {
          addPixel(gx + dx, gy + dy, 3, isDark);
        }
      }

      for (let i = 0; i < 3; i++) {
        if (Math.random() < 0.46) {
          addPixel(
            gx + Math.round((Math.random() - 0.5) * 6),
            gy + Math.round((Math.random() - 0.5) * 6),
            4,
            isDark
          );
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const isDark = document.documentElement.classList.contains("dark");
      const x = e.clientX;
      const y = e.clientY;
      if (prev) {
        const steps = Math.max(1, Math.min(26, Math.floor(Math.hypot(x - prev.x, y - prev.y) / 8)));
        for (let i = 1; i <= steps; i++) {
          spawnAt(prev.x + ((x - prev.x) * i) / steps, prev.y + ((y - prev.y) * i) / steps, isDark);
        }
      } else {
        spawnAt(x, y, isDark);
      }
      prev = { x, y };
      if (!rafId) rafId = requestAnimationFrame(draw);
    };

    const onPointerLeave = () => {
      prev = null;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-swarm-ignore="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
