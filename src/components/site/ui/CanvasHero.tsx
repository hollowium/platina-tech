"use client";

import { useEffect, useRef } from "react";

/**
 * Generative canvas hero background — a slow-moving particle/node network
 * (dots connected by thin lines when close enough, like a constellation).
 * Muted grays with occasional faint accent-gold node pulses.
 *
 * Per Section 4.7 item 1:
 * - Capped frame rate (rAF + visibility-based throttle)
 * - Pauses when tab not visible (document.visibilitychange)
 * - Static fallback under prefers-reduced-motion (we just don't animate —
 *   the canvas still renders a single static frame so the hero isn't empty)
 * - Respects devicePixelRatio for crispness, but capped at 2 for perf
 */
export function CanvasHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let rafId = 0;
    let lastFrame = 0;
    const TARGET_FPS = 32;
    const FRAME_INTERVAL = 1000 / TARGET_FPS;

    type Node = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      pulse: number; // 0..1, occasional gold pulse
      pulseDecay: number;
    };

    let nodes: Node[] = [];
    const CONNECT_DIST = 130;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales with area but capped.
      const area = width * height;
      const target = Math.min(70, Math.max(28, Math.floor(area / 16000)));
      nodes = new Array(target).fill(0).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 1.4,
        pulse: 0,
        pulseDecay: 0,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections first (behind nodes)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONNECT_DIST) {
            const alpha = (1 - dist / CONNECT_DIST) * 0.18;
            ctx.strokeStyle = `rgba(166, 166, 173, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const isPulsing = n.pulse > 0.01;
        const baseAlpha = 0.55;
        const goldAlpha = isPulsing ? n.pulse * 0.9 : 0;
        // Composite: gray base + gold pulse on top
        ctx.fillStyle = `rgba(166, 166, 173, ${baseAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        if (isPulsing) {
          ctx.fillStyle = `rgba(255, 201, 60, ${goldAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 1.5, 0, Math.PI * 2);
          ctx.fill();
          // soft glow
          ctx.fillStyle = `rgba(255, 201, 60, ${(goldAlpha * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      if (document.hidden) return;
      if (now - lastFrame < FRAME_INTERVAL) return;
      lastFrame = now;

      // Move nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        // Occasional gold pulse — rare
        if (n.pulseDecay > 0) {
          n.pulse = Math.max(0, n.pulse - n.pulseDecay);
        } else if (Math.random() < 0.0008) {
          n.pulse = 1;
          n.pulseDecay = 0.012 + Math.random() * 0.01;
        }
      }

      draw();
    };

    const onVisibility = () => {
      // Just let the rAF loop skip when hidden — no re-init needed.
    };

    resize();
    draw(); // draw at least one frame (covers reduced-motion case)
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(step);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ pointerEvents: "none" }}
    />
  );
}
