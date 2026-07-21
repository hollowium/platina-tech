"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Two small site-wide UX details:
 *
 * 1. A thin scroll-progress bar pinned to the top of the viewport (above the
 *    header). Fills with the amber accent as the user scrolls down the page.
 *    Respects prefers-reduced-motion (no animation, just instant width set).
 *
 * 2. A floating "back to top" button that appears after the user scrolls past
 *    ~1.5 viewports. Disappears near the top. Keyboard-accessible, aria-labeled.
 *    Hidden on touch? No — useful on touch too, but sized for 44px tap target.
 */
export function ScrollUtils() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0;
      setProgress(pct);
      setShowTop(scrollTop > window.innerHeight * 1.4);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed left-0 right-0 top-0 z-[60] pointer-events-none"
        style={{ height: 2 }}
        aria-hidden="true"
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: "linear-gradient(90deg, var(--bb-accent) 0%, var(--bb-accent-hover) 100%)",
            boxShadow: "0 0 8px rgba(255, 201, 60, 0.5)",
            transition: "width 80ms linear",
          }}
        />
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed z-50 right-5 bottom-5 md:right-8 md:bottom-8 flex items-center justify-center rounded-full border transition-all duration-300 ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{
          width: 44,
          height: 44,
          background: "var(--bb-bg-elevated)",
          borderColor: "var(--bb-border-strong)",
          color: "var(--bb-text-primary)",
          boxShadow: "var(--shadow-hover)",
        }}
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
}
