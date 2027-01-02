"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/site/ui/Logo";
import { CONTACT, NAV_LINKS } from "@/lib/site/content";
import { useRoute } from "@/lib/site/store";
import { Menu, X } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const page = useRoute((s) => s.page);
  const go = useRoute((s) => s.go);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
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

  const allNav = [{ label: "Home", page: "home" as const }, ...NAV_LINKS];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "border-b border-white/10 bg-black/75 backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between gap-6 transition-[height] duration-500 ${
            scrolled ? "h-16 md:h-20" : "h-20 md:h-24"
          }`}
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNav("home");
            }}
            className="group inline-flex items-center transition-transform duration-500 hover:scale-105"
            aria-label="Platina Tech, back to top"
          >
            <Logo size={26} />
          </a>

          {/* Vygron signature centered glass pill navbar */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="glass-pill flex items-center gap-1 rounded-full p-1">
              {allNav.map((link) => {
                const active = isActive(link.page);
                return (
                  <li key={link.page} className="relative">
                    {active && <span className="absolute inset-0 rounded-full bg-white" aria-hidden="true" />}
                    <a
                      href="#"
                      aria-current={active ? "true" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.page);
                      }}
                      className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                        active ? "font-semibold text-black" : "text-white/65 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleNav("contact");
              }}
              className="hidden h-11 items-center rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black sm:inline-flex"
            >
              Contact us
            </a>

            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-white lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="container-x flex h-full flex-col justify-between pb-12 pt-28" aria-label="Mobile">
          <div className="border-t border-white/15">
            {allNav.map((link, idx) => (
              <a
                key={link.page}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.page);
                }}
                className="flex items-center justify-between border-b border-white/15 py-5 text-white transition-opacity hover:opacity-70"
              >
                <span className="display text-4xl">{link.label}</span>
                <span className="font-mono text-xs text-white/40">0{idx + 1}</span>
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handleNav("contact");
              }}
              className="flex w-full items-center justify-center rounded-full bg-white py-4 text-sm font-semibold text-black"
            >
              Contact us
            </a>
            <p className="text-center font-mono text-xs text-white/50">{CONTACT.email}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
