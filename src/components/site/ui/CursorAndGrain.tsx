"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Top-tier polish layer:
 *
 * 1. Custom cursor — a small dot + a larger lagging ring, both with mix-blend
 *    mode: difference so they invert against any background. Grows on hover
 *    over interactive elements. Disabled on touch + reduced-motion.
 *
 * 2. Grain texture overlay — a subtle SVG noise fixed across the viewport at
 *    ~3% opacity. Adds analog depth that separates premium sites from flat
 *    AI-generated ones.
 *
 * Both are pure CSS/SVG, no dependencies.
 */
export function CursorAndGrain() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return fine && !reduced;
  });

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("bb-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      // Detect hover over interactive elements
      const target = e.target as HTMLElement | null;
      const isInteractive = !!target?.closest(
        'a, button, [role="link"], [role="button"], input, textarea, select, [tabindex]'
      );
      if (isInteractive !== hovering) {
        hovering = isInteractive;
        if (ringRef.current) {
          ringRef.current.style.width = hovering ? "56px" : "32px";
          ringRef.current.style.height = hovering ? "56px" : "32px";
          ringRef.current.style.borderColor = hovering
            ? "rgba(255, 201, 60, 0.7)"
            : "rgba(245, 245, 247, 0.4)";
        }
      }
    };

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.remove("bb-custom-cursor");
    };
  }, []);

  return (
    <>
      {/* Grain overlay — always on, very subtle */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55]"
        style={{
          opacity: 0.035,
          mixBlendMode: "overlay",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Custom cursor — only on fine-pointer devices */}
      {enabled && (
        <>
          <div
            ref={dotRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[100]"
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "999px",
              background: "var(--bb-accent)",
              mixBlendMode: "difference",
              willChange: "transform",
            }}
          />
          <div
            ref={ringRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-[100]"
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "999px",
              border: "1px solid rgba(245, 245, 247, 0.4)",
              transition: "width 220ms var(--ease-confident), height 220ms var(--ease-confident), border-color 220ms var(--ease-confident)",
              mixBlendMode: "difference",
              willChange: "transform",
            }}
          />
        </>
      )}
    </>
  );
}
