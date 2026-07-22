"use client";

import { useEffect, useRef } from "react";

/**
 * Spotlight hover effect — a radial gradient that follows the cursor inside
 * the element. Top-tier sites (Linear, Vercel docs) use this on cards. The
 * gradient is applied via a CSS variable `--spotlight-x` / `--spotlight-y`
 * that the element's background can reference.
 *
 * Disabled on touch + reduced-motion.
 *
 * Usage:
 *   const ref = useSpotlight<HTMLDivElement>()
 *   <div ref={ref} className="bb-card-spotlight">...</div>
 *
 * And in CSS:
 *   .bb-card-spotlight::before {
 *     background: radial-gradient(circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%),
 *                 rgba(255,201,60,0.08), transparent 40%);
 *   }
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>(opts?: {
  color?: string;
}) {
  const ref = useRef<T | null>(null);
  const color = opts?.color ?? "rgba(255, 201, 60, 0.08)";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty("--spotlight-x", `${x}%`);
        el.style.setProperty("--spotlight-y", `${y}%`);
        el.style.setProperty("--spotlight-color", color);
      });
    };
    const onLeave = () => {
      el.style.setProperty("--spotlight-x", "50%");
      el.style.setProperty("--spotlight-y", "-100%");
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    // Initialize off-card
    el.style.setProperty("--spotlight-x", "50%");
    el.style.setProperty("--spotlight-y", "-100%");
    el.style.setProperty("--spotlight-color", color);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [color]);

  return ref;
}
