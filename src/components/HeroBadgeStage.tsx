"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Music2, RotateCw, Twitter } from "lucide-react";
import { BASE_PATH, SITE } from "@/data/site";
import {
  buildFallbackContributions,
  normalizeContributions,
  type ContributionData,
} from "@/lib/github";

interface Node {
  x: number;
  y: number;
  ox: number;
  oy: number;
  pinned?: boolean;
}

function drawStrapRibbon(
  ctx: CanvasRenderingContext2D,
  pts: { x: number; y: number }[],
  opts: {
    width: number;
    front: string;
    back: string;
    stitch: string;
    printText?: string;
    printColor?: string;
    printFont?: string;
    phase?: number;
  }
) {
  if (pts.length < 2) return;
  const n = pts.length;
  const tx: number[] = [];
  const ty: number[] = [];
  const dists: number[] = [0];

  for (let i = 0; i < n; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(n - 1, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    tx.push(dx / len);
    ty.push(dy / len);
    if (i > 0) {
      dists.push(dists[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    }
  }

  const totalLen = dists[n - 1] || 1;
  const half = opts.width / 2;

  ctx.save();
  // Ribbon body
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const nx = -ty[i];
    const ny = tx[i];
    const px = pts[i].x + nx * half;
    const py = pts[i].y + ny * half;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  for (let i = n - 1; i >= 0; i--) {
    const nx = -ty[i];
    const ny = tx[i];
    ctx.lineTo(pts[i].x - nx * half, pts[i].y - ny * half);
  }
  ctx.closePath();

  const grad = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[n - 1].x, pts[n - 1].y);
  grad.addColorStop(0, opts.back);
  grad.addColorStop(0.55, opts.front);
  grad.addColorStop(1, opts.front);
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle edge stitches
  ctx.strokeStyle = opts.stitch;
  ctx.lineWidth = 0.75;
  ctx.setLineDash([3, 3]);
  for (const side of [-0.74, 0.74]) {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const nx = -ty[i];
      const ny = tx[i];
      const px = pts[i].x + nx * half * side;
      const py = pts[i].y + ny * half * side;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Repeating printed lanyard text
  if (opts.printText && opts.printColor && opts.printFont) {
    ctx.font = opts.printFont;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillStyle = opts.printColor;
    let d = opts.phase ?? 16;
    let charIdx = 0;
    while (d < totalLen - 12) {
      const ch = opts.printText[charIdx % opts.printText.length];
      const cw = ctx.measureText(ch).width + 1.3;
      let seg = 0;
      while (seg < n - 2 && dists[seg + 1] < d) seg++;
      const segLen = dists[seg + 1] - dists[seg] || 1;
      const t = Math.max(0, Math.min(1, (d - dists[seg]) / segLen));
      if (ch !== " ") {
        const x = pts[seg].x + (pts[seg + 1].x - pts[seg].x) * t;
        const y = pts[seg].y + (pts[seg + 1].y - pts[seg].y) * t;
        const ang = Math.atan2(ty[seg], tx[seg]);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      }
      d += cw;
      charIdx++;
    }
  }

  ctx.restore();
}

function catmullSample(nodes: Node[], subdivs = 6): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    const p0 = nodes[Math.max(0, i - 1)];
    const p1 = nodes[i];
    const p2 = nodes[i + 1];
    const p3 = nodes[Math.min(nodes.length - 1, i + 2)];
    for (let s = 0; s < subdivs; s++) {
      const t = s / subdivs;
      const t2 = t * t;
      const t3 = t2 * t;
      const x =
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
      const y =
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
      out.push({ x, y });
    }
  }
  out.push({ x: nodes[nodes.length - 1].x, y: nodes[nodes.length - 1].y });
  return out;
}

export function HeroBadgeStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contribs, setContribs] = useState<ContributionData>(() => buildFallbackContributions());
  const [stageHeight, setStageHeight] = useState(590);

  // Physics refs
  const cardPosRef = useRef({ x: 0, y: 120, vx: 0, vy: 0, rot: 0, vrot: 0 });
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    grabOffsetX: number;
    grabOffsetY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    grabOffsetX: 0,
    grabOffsetY: 0,
    moved: false,
  });

  // Load live GitHub contribution heatmap (falls back gracefully to seeded demo data)
  useEffect(() => {
    if (!SITE.githubUsername) return;
    let cancelled = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(SITE.githubUsername)}?y=last`)
      .then((res) => (res.ok ? res.json() : null))
      .then((raw) => {
        if (!cancelled && raw?.contributions?.length) {
          setContribs(normalizeContributions(raw));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Lanyard physics & canvas loop
  useEffect(() => {
    const stage = stageRef.current;
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    const card = cardRef.current;
    if (!stage || !backCanvas || !frontCanvas || !card) return;

    const bCtx = backCanvas.getContext("2d");
    const fCtx = frontCanvas.getContext("2d");
    if (!bCtx || !fCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let sw = stage.clientWidth || 960;
    let sh = 590;
    let cardW = card.offsetWidth || 440;
    let cardH = card.offsetHeight || 390;
    let strapRestY = 128;

    const updateSize = () => {
      sw = stage.clientWidth || 960;
      cardW = card.offsetWidth || Math.min(440, sw - 32);
      cardH = card.offsetHeight || 390;
      const isMobile = sw < 640;
      strapRestY = isMobile ? 104 : 132;
      sh = strapRestY + cardH + (isMobile ? 48 : 66);
      setStageHeight(sh);

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      for (const c of [backCanvas, frontCanvas]) {
        c.width = Math.round(sw * dpr);
        c.height = Math.round(sh * dpr);
        c.style.width = `${sw}px`;
        c.style.height = `${sh}px`;
      }
      bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!dragStateRef.current.active) {
        cardPosRef.current.x = sw / 2;
        cardPosRef.current.y = strapRestY;
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(stage);

    // Subtle initial sway
    if (!reducedMotion) {
      cardPosRef.current.x = sw / 2 + 18;
      cardPosRef.current.rot = -0.05;
    }

    let rafId = 0;

    const tick = () => {
      const p = cardPosRef.current;
      const anchorX = sw / 2;
      const anchorY = strapRestY;

      if (!dragStateRef.current.active) {
        if (reducedMotion) {
          p.x = anchorX;
          p.y = anchorY;
          p.rot = 0;
        } else {
          // Spring pendulum back to resting point
          const ax = (anchorX - p.x) * 0.065;
          const ay = (anchorY - p.y) * 0.09;
          p.vx = (p.vx + ax) * 0.88;
          p.vy = (p.vy + ay) * 0.86;
          p.x += p.vx;
          p.y += p.vy;

          const targetRot = Math.max(-0.34, Math.min(0.34, -p.vx * 0.018 + (anchorX - p.x) * 0.0014));
          p.vrot = (p.vrot + (targetRot - p.rot) * 0.14) * 0.82;
          p.rot += p.vrot;
        }
      }

      // Apply card transform (pivot around lanyard slot top-center)
      card.style.transform = `translate3d(${(p.x - cardW / 2).toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${(
        (p.rot * 180) /
        Math.PI
      ).toFixed(2)}deg)`;

      // Compute slot attachment point in stage coordinates
      const slotOffset = 10;
      const attachX = p.x - Math.sin(p.rot) * slotOffset;
      const attachY = p.y + Math.cos(p.rot) * slotOffset;
      const spread = Math.min(115, Math.max(66, sw * 0.11));

      // Draw back lanyard straps
      bCtx.clearRect(0, 0, sw, sh);
      fCtx.clearRect(0, 0, sw, sh);

      const isDark = document.documentElement.classList.contains("dark");
      const palette = isDark
        ? {
            front: "#ebe8e1",
            back: "#ccc8be",
            stitch: "rgba(18,18,22,0.22)",
            print: "rgba(14,14,18,0.88)",
            metal: "#d4d4d8",
            metalDark: "#52525b",
          }
        : {
            front: "#18181b",
            back: "#2f2f38",
            stitch: "rgba(255,255,255,0.22)",
            print: "rgba(244,244,247,0.92)",
            metal: "#3f3f46",
            metalDark: "#18181b",
          };

      const leftMidX = (sw / 2 - spread + attachX) / 2 + (attachX - sw / 2) * 0.08;
      const rightMidX = (sw / 2 + spread + attachX) / 2 + (attachX - sw / 2) * 0.08;
      const midY = (attachY - 12) * 0.56;

      const leftNodes: Node[] = [
        { x: sw / 2 - spread, y: -12, ox: 0, oy: 0 },
        { x: leftMidX, y: midY, ox: 0, oy: 0 },
        { x: attachX - 5, y: attachY - 18, ox: 0, oy: 0 },
        { x: attachX, y: attachY - 6, ox: 0, oy: 0 },
      ];
      const rightNodes: Node[] = [
        { x: attachX, y: attachY - 6, ox: 0, oy: 0 },
        { x: attachX + 5, y: attachY - 18, ox: 0, oy: 0 },
        { x: rightMidX, y: midY, ox: 0, oy: 0 },
        { x: sw / 2 + spread, y: -12, ox: 0, oy: 0 },
      ];

      const strapWidth = sw < 640 ? 13 : 16;
      const fontSpec = `700 ${sw < 640 ? 6.8 : 7.8}px ui-monospace, SFMono-Regular, Menlo, monospace`;

      bCtx.save();
      bCtx.shadowColor = isDark ? "rgba(0,0,0,0.45)" : "rgba(0,0,0,0.22)";
      bCtx.shadowBlur = 10;
      bCtx.shadowOffsetY = 4;
      drawStrapRibbon(bCtx, catmullSample(leftNodes, 6), {
        width: strapWidth,
        front: palette.front,
        back: palette.back,
        stitch: palette.stitch,
        printText: SITE.lanyardText,
        printColor: palette.print,
        printFont: fontSpec,
        phase: 16,
      });
      drawStrapRibbon(bCtx, catmullSample(rightNodes, 6), {
        width: strapWidth,
        front: palette.front,
        back: palette.back,
        stitch: palette.stitch,
        printText: SITE.lanyardText,
        printColor: palette.print,
        printFont: fontSpec,
        phase: 8,
      });
      bCtx.restore();

      // Draw front clasp hardware overlapping badge slot
      fCtx.save();
      fCtx.translate(attachX, attachY);
      fCtx.rotate(p.rot);

      // Ring
      fCtx.strokeStyle = palette.metal;
      fCtx.lineWidth = 2.6;
      fCtx.beginPath();
      fCtx.arc(0, -14, 7, 0, Math.PI * 2);
      fCtx.stroke();

      // Swivel clip hook entering punched slot
      fCtx.fillStyle = palette.metal;
      fCtx.strokeStyle = palette.metalDark;
      fCtx.lineWidth = 1;
      fCtx.beginPath();
      fCtx.roundRect(-5, -10, 10, 18, 4);
      fCtx.fill();
      fCtx.stroke();

      // Highlight stripe on clasp
      fCtx.fillStyle = "rgba(255,255,255,0.45)";
      fCtx.fillRect(-2, -8, 2, 13);
      fCtx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: px,
      startY: py,
      grabOffsetX: px - cardPosRef.current.x,
      grabOffsetY: py - cardPosRef.current.y,
      moved: false,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    // Update subtle specular glare on front card
    if (glareRef.current && cardRef.current) {
      const cRect = cardRef.current.getBoundingClientRect();
      const gx = ((e.clientX - cRect.left) / Math.max(1, cRect.width)) * 100;
      const gy = ((e.clientY - cRect.top) / Math.max(1, cRect.height)) * 100;
      glareRef.current.style.background = `radial-gradient(340px circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 62%)`;
    }

    const ds = dragStateRef.current;
    if (!ds.active || ds.pointerId !== e.pointerId) return;

    const dist = Math.hypot(px - ds.startX, py - ds.startY);
    if (dist > 6) ds.moved = true;

    const nx = px - ds.grabOffsetX;
    const ny = Math.max(54, Math.min(260, py - ds.grabOffsetY));
    const dx = nx - cardPosRef.current.x;

    cardPosRef.current.vx = dx;
    cardPosRef.current.vy = ny - cardPosRef.current.y;
    cardPosRef.current.x = Math.max(120, Math.min(stage.clientWidth - 120, nx));
    cardPosRef.current.y = ny;
    cardPosRef.current.rot = Math.max(-0.35, Math.min(0.35, (stage.clientWidth / 2 - cardPosRef.current.x) * 0.0018 - dx * 0.015));
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    if (!ds.active || ds.pointerId !== e.pointerId) return;
    const wasTap = !ds.moved;
    ds.active = false;
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    if (wasTap) {
      setFlipped((f) => !f);
    }
  };

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <section
      aria-label="Interactive Identification Badge"
      className="relative flex flex-col items-center pb-10 pt-16 sm:pt-12 dot-field"
    >
      {/* Badge Stage */}
      <div
        ref={stageRef}
        className="badge-stage"
        style={{ height: `${stageHeight}px` }}
      >
        <canvas ref={backCanvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" />

        {/* Hanging Badge Card */}
        <div
          ref={cardRef}
          tabIndex={0}
          role="button"
          aria-pressed={flipped}
          aria-label="Interactive identification badge — drag to swing or press Enter to flip"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          className={`badge-card z-10 w-[calc(100%-2rem)] max-w-[440px] ${dragging ? "is-dragging" : ""}`}
        >
          <div className="badge-perspective">
            <div
              className="badge-flip transition-transform duration-700"
              style={{
                transform: `rotateY(${flipped ? 180 : 0}deg)`,
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* FRONT FACE */}
              <div className="badge-face badge-face-front p-6 sm:p-7 pt-10 sm:pt-11">
                <div className="badge-slot" aria-hidden="true" />
                <div className="badge-dots pointer-events-none absolute inset-0" aria-hidden="true" />
                <div ref={glareRef} className="badge-glare absolute inset-0" aria-hidden="true" />

                <div className="relative z-20 flex flex-col">
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={SITE.avatar}
                        alt={SITE.fullName}
                        className="h-14 w-14 rounded-2xl border border-[var(--border-strong)] object-cover shadow-md"
                      />
                      <div>
                        <div className="font-display text-lg font-bold tracking-[-0.025em] leading-tight">
                          {SITE.fullName}
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--mint)]/30 bg-[var(--mint-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--mint)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint)] animate-pulse" />
                          <span>{SITE.availability}</span>
                        </div>
                      </div>
                    </div>

                    <span className="hidden sm:inline-flex rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      drag
                    </span>
                  </div>

                  <p className="mt-3.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {SITE.heroBadgeSubtitle}
                  </p>

                  {/* Hero Headline inside card */}
                  <h1 className="font-display mt-4 text-[1.55rem] sm:text-[1.82rem] font-bold tracking-[-0.03em] leading-[1.15]">
                    {SITE.heroHeadlinePrefix}{" "}
                    <span className="text-[var(--text-secondary)]">{SITE.heroHeadline}</span>
                  </h1>

                  <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {SITE.shortBio}
                  </p>

                  {/* Footer inside card */}
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                    <span>
                      {SITE.twitterHandle} · {SITE.brandAlias}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      <span>click card to flip</span>
                      <RotateCw className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div className="badge-face badge-face-back p-6 sm:p-7 pt-10 sm:pt-11">
                <div className="badge-slot" aria-hidden="true" />
                <div className="badge-dots pointer-events-none absolute inset-0" aria-hidden="true" />

                <div className="relative z-20 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      <span>FIND ME</span>
                      <span>
                        GITHUB · {contribs.total} ({contribs.yearRange})
                      </span>
                    </div>

                    {/* 52-week GitHub Contribution Heatmap */}
                    <div className="mt-2.5 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]/75 p-2.5">
                      <div className="grid grid-cols-[repeat(52,minmax(0,1fr))] gap-[2px]">
                        {contribs.weeks.map((week, wi) => (
                          <div key={wi} className="grid grid-rows-7 gap-[2px]">
                            {week.map((day, di) => (
                              <span
                                key={`${wi}-${di}`}
                                data-level={day.level}
                                title={day.date ? `${day.date}: ${day.count} contributions` : ""}
                                className="badge-contrib-cell aspect-square w-full rounded-[1.5px]"
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Spotify Now Playing Card */}
                    {SITE.spotify.enabled && (
                      <a
                        href={SITE.spotify.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]/80 px-3.5 py-2.5 hover:border-[var(--accent-border)] transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--mint-soft)] text-[var(--mint)] shrink-0">
                            <Music2 className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold">{SITE.spotify.track}</div>
                            <div className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                              {SITE.spotify.artist} · {SITE.spotify.status}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-end gap-[2px] h-3.5 shrink-0" aria-hidden="true">
                          <span className="w-[3px] h-2 rounded-full bg-[var(--mint)] animate-pulse" />
                          <span className="w-[3px] h-3.5 rounded-full bg-[var(--mint)] animate-pulse [animation-delay:180ms]" />
                          <span className="w-[3px] h-1.5 rounded-full bg-[var(--mint)] animate-pulse [animation-delay:320ms]" />
                        </div>
                      </a>
                    )}

                    {/* Social Pills */}
                    <div className="mt-3 grid grid-cols-3 gap-1.5 font-mono text-[11px]">
                      <a
                        href={SITE.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/75 py-1.5 hover:border-[var(--accent-border)] transition-colors"
                      >
                        <Twitter className="h-3 w-3" />
                        <span>X</span>
                      </a>
                      <a
                        href={SITE.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/75 py-1.5 hover:border-[var(--accent-border)] transition-colors"
                      >
                        <Linkedin className="h-3 w-3" />
                        <span>LinkedIn</span>
                      </a>
                      <a
                        href={SITE.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]/75 py-1.5 hover:border-[var(--accent-border)] transition-colors"
                      >
                        <Github className="h-3 w-3" />
                        <span>GitHub</span>
                      </a>
                    </div>

                    {/* Quick Page Links */}
                    <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10.5px]">
                      <Link
                        href="/projects/"
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)]/70 px-2.5 py-1 hover:border-[var(--accent-border)] transition-colors"
                      >
                        projects
                      </Link>
                      <Link
                        href="/resume/"
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)]/70 px-2.5 py-1 hover:border-[var(--accent-border)] transition-colors"
                      >
                        resume
                      </Link>
                      <Link
                        href="/blog/"
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)]/70 px-2.5 py-1 hover:border-[var(--accent-border)] transition-colors"
                      >
                        writing
                      </Link>
                      <a
                        href={`${BASE_PATH}/llms.txt`}
                        className="rounded-md border border-[var(--border)] bg-[var(--bg-surface)]/70 px-2.5 py-1 hover:border-[var(--accent-border)] transition-colors"
                      >
                        llms.txt
                      </a>
                    </div>
                  </div>

                  {/* Back footer */}
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-[11px]">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="h-3 w-3 text-[var(--mint)]" />
                      ) : (
                        <Mail className="h-3 w-3" />
                      )}
                      <span>{copiedEmail ? "Copied!" : SITE.email}</span>
                      <Copy className="h-2.5 w-2.5 opacity-60" />
                    </button>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      <span>flip back</span>
                      <RotateCw className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <canvas ref={frontCanvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30" />
      </div>

      {/* Hero CTA Row */}
      <div className="relative z-20 mt-1 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 px-4">
        <Link
          href="/projects/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity shadow-sm"
        >
          <span>View Projects</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/resume/"
          className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-border)] transition-colors"
        >
          Inspect Resume
        </Link>
        <Link
          href="/blog/"
          className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)]/80 px-5 py-2.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
        >
          Read Writeups
        </Link>
      </div>
    </section>
  );
}
