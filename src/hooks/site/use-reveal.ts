"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveal-on-scroll + count-up, driven by a single shared IntersectionObserver
 * per Section 6 and Section 4.7 item 3/6.
 *
 * Usage:
 *   const ref = useReveal<HTMLDivElement>()
 *   <div ref={ref} className="bb-reveal">...</div>
 *
 * For staggered siblings, set style={{ transitionDelay: `${i * 70}ms` }}.
 *
 * For count-up numbers, use useCountUp(target) which returns [ref, display].
 */

const IO_OPTIONS: IntersectionObserverInit = {
  root: null,
  rootMargin: "0px 0px -10% 0px",
  threshold: 0.15,
};

// Respect reduced motion globally for this module.
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options?: { once?: boolean; threshold?: number }
) {
  const ref = useRef<T | null>(null);
  const once = options?.once ?? true;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        ...IO_OPTIONS,
        threshold: options?.threshold ?? 0.15,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, options?.threshold]);

  return ref;
}

/**
 * Count-up number animation. Returns a ref to attach to the element AND the
 * current display value. The animation triggers once when the element enters
 * the viewport, per Section 4.7 item 3 (eased, max 1.2s).
 */
export function useCountUp(
  target: number,
  opts?: { duration?: number; start?: boolean }
) {
  const duration = opts?.duration ?? 1200;
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = prefersReducedMotion();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            if (reduced) {
              setDisplay(target);
              observer.unobserve(entry.target);
              return;
            }
            const start = performance.now();
            const tick = (now: number) => {
              const elapsed = now - start;
              const t = Math.min(1, elapsed / duration);
              // easeOutExpo for a confident settle
              const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
              setDisplay(Math.round(eased * target));
              if (t < 1) requestAnimationFrame(tick);
              else setDisplay(target);
            };
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, display };
}
