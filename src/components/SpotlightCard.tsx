"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  canHover?: boolean;
  className?: string;
  dashed?: boolean;
}

export function SpotlightCard({
  children,
  canHover = true,
  className = "",
  dashed = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);

  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mx}px ${my}px, var(--accent-border), transparent 72%)`;
  const sheen = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, var(--spotlight-sheen), transparent 68%)`;

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (!canHover || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-xl border ${
        dashed ? "border-dashed border-[var(--border-strong)]" : "border-[var(--border)]"
      } bg-[var(--bg-elevated)] transition-colors duration-300 hover:border-[var(--border-strong)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl p-px transition-opacity duration-300"
        style={{ opacity: hovered && canHover ? 1 : 0 }}
      >
        <motion.div
          style={{
            background: borderGlow,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
          className="h-full w-full rounded-xl p-px"
        />
      </div>
      <motion.div
        aria-hidden="true"
        style={{ background: sheen, opacity: hovered && canHover ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
