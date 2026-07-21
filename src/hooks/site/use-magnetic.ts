"use client";

import { useEffect, useRef } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Magnetic button effect — primary CTAs subtly pull toward the cursor within a
 * small radius. Desktop / fine-pointer only. Disabled on touch + reduced motion.
 *
 * Per Section 4.7 item 2.
 *
 * Usage:
 *   const ref = useMagnetic<HTMLAnchorElement>({ strength: 0.25, radius: 80 })
 *   <a ref={ref} className="bb-btn bb-btn--primary">...</a>
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(opts?: {
  strength?: number; // 0..1, how far it pulls
  radius?: number; // px, max distance from center that still pulls
}) {
  const ref = useRef<T | null>(null);
  const strength = opts?.strength ?? 0.25;
  const radius = opts?.radius ?? 90;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!isFinePointer() || prefersReducedMotion()) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < radius + Math.max(rect.width, rect.height) / 2) {
        targetX = dx * strength;
        targetY = dy * strength;
      } else {
        targetX = 0;
        targetY = 0;
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, [strength, radius]);

  return ref;
}
