"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/site/ui/Logo";
import { BBButton } from "@/components/site/ui/BBButton";
import { NAV_LINKS } from "@/lib/site/content";
import { useRoute } from "@/lib/site/store";
import { Menu, X } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const page = useRoute((s) => s.page);
  const go = useRoute((s) => s.go);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNav = (target: Parameters<typeof go>[0]) => {
    setMobileOpen(false);
    go(target);
  };

  const isActive = (linkPage: string) => {
    if (linkPage === "home") return page === "home";
    if (linkPage === "work") return page === "work" || page === "work-detail";
    return page === linkPage;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled ? "bb-header-blur" : "bg-transparent border-b border-transparent"
        }`}
        style={{ height: 72 }}
      >
        <div
          className="bb-container bb-container--wide flex h-full items-center justify-between"
          style={{ height: "100%" }}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNav("home");
            }}
            className="inline-flex items-center"
            aria-label="BlackBee home"
            style={{ color: "var(--bb-text-primary)" }}
          >
            <Logo size={28} />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center" style={{ gap: "2rem" }} aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.page}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.page);
                }}
                className={`bb-nav-link ${isActive(link.page) ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center" style={{ gap: "0.75rem" }}>
            <BBButton variant="primary" size="md" to="contact" magnetic>
              Start a Project
            </BBButton>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-[var(--radius-sm)] p-2 text-[var(--bb-text-primary)] hover:bg-[var(--bb-bg-elevated)] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[var(--bb-bg-base)]/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className={`absolute right-0 top-0 h-[100dvh] w-[82%] max-w-sm bg-[var(--bb-bg-elevated)] border-l border-[var(--bb-border)] p-6 pt-24 flex flex-col transition-transform duration-300`}
          style={{
            transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
            transitionTimingFunction: "var(--ease-confident)",
          }}
          aria-label="Mobile"
        >
          <div className="flex flex-col" style={{ gap: "0.25rem" }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.page}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.page);
                }}
                className={`bb-text-h3 py-3 px-2 rounded-[var(--radius-sm)] transition-colors hover:bg-[var(--bb-bg-elevated-2)] ${
                  isActive(link.page) ? "text-[var(--bb-accent)]" : "text-[var(--bb-text-primary)]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-auto pt-6 border-t border-[var(--bb-border)]">
            <BBButton
              variant="primary"
              size="lg"
              to="contact"
              className="w-full"
            >
              Start a Project
            </BBButton>
            <p className="bb-text-caption mt-4" style={{ textAlign: "center" }}>
              you@blackbee.example <span style={{ color: "var(--bb-accent)" }}>*</span>
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
