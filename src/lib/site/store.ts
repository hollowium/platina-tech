"use client";

import { create } from "zustand";
import type { PageName, ServiceSlug } from "@/lib/site/content";

// Re-export so consumers can import from either module.
export type { PageName, ServiceSlug };

export interface RouteState {
  page: PageName;
  // For work-detail pages
  caseSlug: string | null;
  // For legal pages
  legalAnchor: "privacy" | "terms" | null;
  // Pending in-page anchor (used when navigating to /services#ai-chatbot etc.)
  anchor: string | null;
  // Navigation actions
  go: (page: PageName, opts?: { anchor?: string; caseSlug?: string }) => void;
  goHome: () => void;
  goService: (slug: ServiceSlug) => void;
  goCaseStudy: (slug: string) => void;
  goLegal: (anchor: "privacy" | "terms") => void;
  goContact: () => void;
}

export const useRoute = create<RouteState>((set, get) => ({
  page: "home",
  caseSlug: null,
  legalAnchor: null,
  anchor: null,

  go: (page, opts) => {
    const anchor = opts?.anchor ?? null;
    const caseSlug = opts?.caseSlug ?? null;
    const legalAnchor =
      page === "legal"
        ? (anchor as "privacy" | "terms") ?? get().legalAnchor
        : null;
    set({ page, caseSlug, anchor, legalAnchor });
    // Scroll handling: if anchor, the target page will scroll on mount.
    // Otherwise jump to top.
    if (typeof window !== "undefined") {
      if (anchor) {
        // Let the page mount, then scroll to the anchor element.
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            const el = document.getElementById(anchor);
            if (el) {
              const headerOffset = 88;
              const top =
                el.getBoundingClientRect().top + window.scrollY - headerOffset;
              window.scrollTo({ top, behavior: "smooth" });
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          });
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  },

  goHome: () => get().go("home"),
  goService: (slug) => get().go("services", { anchor: slug }),
  goCaseStudy: (slug) => get().go("work-detail", { caseSlug: slug }),
  goLegal: (anchor) => get().go("legal", { anchor }),
  goContact: () => get().go("contact"),
}));
