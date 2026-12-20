/**
 * Custom multiplayer cursor swarm overlay ("Rebuild this page").
 * Animates a small team of designer/engineer cursors drawing selection boxes
 * around visible blocks and revealing the page live. Respects [data-swarm-ignore="true"].
 */
(function () {
  if (window.__swarmRebuild) return;

  const AGENTS = [
    { name: "layout", color: "#8b7cf6" },
    { name: "tokens", color: "#34d399" },
    { name: "motion", color: "#38bdf8" },
    { name: "types", color: "#f472b6" },
    { name: "grid", color: "#fbbf24" },
  ];

  let overlay = null;
  let running = false;
  let timers = [];
  let savedStyles = [];

  function emit(state) {
    window.dispatchEvent(new CustomEvent("swarm-rebuild:state", { detail: { running: state } }));
  }

  function clearTimers() {
    while (timers.length) clearTimeout(timers.pop());
  }

  function cleanup() {
    clearTimers();
    savedStyles.forEach(({ el, opacity, transform, transition }) => {
      el.style.transition = transition;
      el.style.opacity = opacity;
      el.style.transform = transform;
    });
    savedStyles = [];
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    running = false;
    emit(false);
  }

  function collectTargets() {
    const selectors = "main section > *, main article, header > div, footer > div";
    const candidates = Array.from(document.querySelectorAll(selectors)).filter((el) => {
      if (el.closest('[data-swarm-ignore="true"]')) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 40 && rect.height > 28 && rect.bottom > 0 && rect.top < window.innerHeight + 600;
    });
    // Deduplicate nested overlaps, cap at 14 targets for snappy pacing
    return candidates
      .filter((el) => !candidates.some((other) => other !== el && other.contains(el)))
      .slice(0, 14);
  }

  function createCursorEl(agent) {
    const wrap = document.createElement("div");
    wrap.style.cssText =
      "position:fixed;left:0;top:0;z-index:10002;pointer-events:none;transform:translate3d(-120px,-120px,0);transition:transform 460ms cubic-bezier(0.22,1,0.36,1);display:flex;align-items:flex-start;gap:4px;will-change:transform;";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.style.filter = "drop-shadow(0 2px 6px rgba(0,0,0,0.45))";
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M4 3l7.2 17.5 2.4-6.9 6.9-2.4L4 3z");
    path.setAttribute("fill", agent.color);
    path.setAttribute("stroke", "#09090b");
    path.setAttribute("stroke-width", "1.6");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);

    const tag = document.createElement("span");
    tag.textContent = agent.name;
    tag.style.cssText = `margin-top:14px;margin-left:-4px;background:${agent.color};color:#09090b;font:700 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;padding:3px 7px;border-radius:999px;box-shadow:0 4px 12px rgba(0,0,0,0.35);letter-spacing:0.04em;`;

    wrap.appendChild(svg);
    wrap.appendChild(tag);
    return wrap;
  }

  function start() {
    if (running) return;
    running = true;
    emit(true);

    const targets = collectTargets();
    if (!targets.length) {
      cleanup();
      return;
    }

    overlay = document.createElement("div");
    overlay.setAttribute("data-swarm-ignore", "true");
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.cssText = "position:fixed;inset:0;z-index:10000;pointer-events:none;overflow:hidden;";

    // Floating HUD pill with Stop button
    const hud = document.createElement("div");
    hud.style.cssText =
      "position:fixed;bottom:20px;right:20px;z-index:10003;pointer-events:auto;display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:999px;background:rgba(15,15,18,0.88);border:1px solid rgba(255,255,255,0.2);color:#fafafa;font:500 11.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;backdrop-filter:blur(12px);box-shadow:0 12px 32px rgba(0,0,0,0.5);";
    hud.innerHTML =
      '<span style="width:7px;height:7px;border-radius:999px;background:#34d399;box-shadow:0 0 8px #34d399;"></span><span>Swarm rebuilding…</span>';
    const stopBtn = document.createElement("button");
    stopBtn.type = "button";
    stopBtn.textContent = "Stop";
    stopBtn.style.cssText =
      "margin-left:4px;padding:4px 9px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:rgba(255,255,255,0.08);color:#fafafa;font:inherit;cursor:pointer;";
    stopBtn.onclick = cleanup;
    hud.appendChild(stopBtn);
    overlay.appendChild(hud);

    document.body.appendChild(overlay);

    // Temporarily hide targets so cursors visibly "place" them
    savedStyles = targets.map((el) => {
      const snap = {
        el,
        opacity: el.style.opacity,
        transform: el.style.transform,
        transition: el.style.transition,
      };
      el.style.transition = "opacity 360ms ease, transform 420ms cubic-bezier(0.22,1,0.36,1)";
      el.style.opacity = "0.14";
      el.style.transform = "translateY(14px) scale(0.985)";
      return snap;
    });

    const cursors = AGENTS.map((agent, i) => {
      const el = createCursorEl(agent);
      const sx = (window.innerWidth / (AGENTS.length + 1)) * (i + 1);
      el.style.transform = `translate3d(${sx}px, ${window.innerHeight + 30}px, 0)`;
      overlay.appendChild(el);
      return { agent, el };
    });

    // Dispatch cursors sequentially across targets
    targets.forEach((target, idx) => {
      const cursor = cursors[idx % cursors.length];
      const baseDelay = 120 + idx * 175;

      timers.push(
        setTimeout(() => {
          if (!running || !overlay) return;
          const rect = target.getBoundingClientRect();
          const cx = Math.max(12, Math.min(window.innerWidth - 90, rect.left + 12));
          const cy = Math.max(12, Math.min(window.innerHeight - 40, rect.top + 12));
          cursor.el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

          // Draw dashed selection wireframe
          const box = document.createElement("div");
          const bx = Math.max(4, rect.left);
          const by = Math.max(4, rect.top);
          const bw = Math.min(window.innerWidth - bx - 4, rect.width);
          const bh = Math.min(window.innerHeight - by - 4, rect.height);

          if (bw > 20 && bh > 16) {
            box.style.cssText = `position:fixed;left:${bx}px;top:${by}px;width:${bw}px;height:${bh}px;border:1.5px dashed ${cursor.agent.color};border-radius:14px;background:${cursor.agent.color}12;opacity:0;transition:opacity 220ms ease;pointer-events:none;`;
            const badge = document.createElement("span");
            badge.textContent = `${Math.round(rect.width)}×${Math.round(rect.height)}`;
            badge.style.cssText = `position:absolute;top:-10px;right:10px;background:${cursor.agent.color};color:#09090b;font:700 9px/1 ui-monospace,monospace;padding:2px 6px;border-radius:999px;`;
            box.appendChild(badge);
            overlay.appendChild(box);
            requestAnimationFrame(() => {
              box.style.opacity = "1";
            });
          }

          // Reveal element + glide cursor across
          timers.push(
            setTimeout(() => {
              if (!running) return;
              target.style.opacity = "1";
              target.style.transform = "translateY(0) scale(1)";
              const endX = Math.max(20, Math.min(window.innerWidth - 90, rect.right - 36));
              const endY = Math.max(20, Math.min(window.innerHeight - 40, rect.bottom - 20));
              cursor.el.style.transform = `translate3d(${endX}px, ${endY}px, 0)`;

              timers.push(
                setTimeout(() => {
                  box.style.opacity = "0";
                  setTimeout(() => box.remove(), 260);
                }, 280)
              );
            }, 340)
          );
        }, baseDelay)
      );
    });

    const totalMs = 120 + targets.length * 175 + 950;
    timers.push(
      setTimeout(() => {
        // Exit cursors gracefully
        cursors.forEach((c, i) => {
          const tx = i % 2 === 0 ? -120 : window.innerWidth + 120;
          const ty = -80;
          c.el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });
        timers.push(setTimeout(cleanup, 520));
      }, totalMs)
    );
  }

  window.__swarmRebuild = {
    start,
    stop: cleanup,
    get running() {
      return running;
    },
  };
})();
