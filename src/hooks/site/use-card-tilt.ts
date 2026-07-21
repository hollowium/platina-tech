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
 * Subtle 3D tilt on cards following cursor position. A few degrees max.
 * Desktop / fine-pointer only. Disabled on touch + reduced motion.
 *
 * Per Section 4.7 item 4. Subtle — reads as "polished," not gimmicky.
 *
 * Usage:
 *   const ref = useCardTilt<HTMLDivElement>({ max: 6 })
 *   <div ref={ref} className="bb-card">...</div>
 */
export function useCardTilt<T extends HTMLElement = HTMLElement>(opts?: {
  max?: number; // max degrees
}) {
  const ref = useRef<T | null>(null);
  const max = opts?.max ?? 6;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!isFinePointer() || prefersReducedMotion()) return;

    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0..1
      const py = (e.clientY - rect.top) / rect.height; // 0..1
      // Center around 0
      const tiltX = (0.5 - py) * max * 2;
      const tiltY = (px - 0.5) * max * 2;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.transform = `perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(0)`;
      });
    };

    const onLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)";
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, [max]);

  return ref;
}
