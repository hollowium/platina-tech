"use client";

import { Logo } from "@/components/site/ui/Logo";
import { FOOTER } from "@/lib/site/content";
import { useRoute } from "@/lib/site/store";

export function Footer() {
  const go = useRoute((s) => s.go);
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-auto border-t border-[var(--bb-border)] bg-[var(--bb-bg-base)]"
      style={{ paddingTop: "clamp(48px, 7vw, 80px)", paddingBottom: "clamp(32px, 4vw, 48px)" }}
    >
      <div className="bb-container bb-container--wide">
        <div className="grid gap-10 md:gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand col */}
          <div className="flex flex-col" style={{ gap: "1rem", maxWidth: "32ch" }}>
            <Logo size={28} />
            <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
              {FOOTER.tagline}
            </p>
            <div className="flex items-center" style={{ gap: "1rem" }}>
              {FOOTER.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bb-text-small transition-colors hover:text-[var(--bb-accent)] inline-flex items-center"
                  style={{ color: "var(--bb-text-tertiary)", gap: "0.25rem" }}
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {FOOTER.navGroups.map((group) => (
            <div key={group.title} className="flex flex-col" style={{ gap: "0.75rem" }}>
              <h3 className="bb-eyebrow">{group.title}</h3>
              <ul className="flex flex-col" style={{ gap: "0.5rem" }}>
                {group.links.map((link) => {
                  const t = link.target;
                  return (
                    <li key={link.label}>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          go(t.page, { anchor: "anchor" in t ? t.anchor : undefined });
                        }}
                        className="bb-text-small transition-colors hover:text-[var(--bb-accent)]"
                        style={{ color: "var(--bb-text-secondary)" }}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal stub note + copyright */}
        <div className="mt-12 pt-6 border-t border-[var(--bb-border)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="bb-text-caption" style={{ color: "var(--bb-text-tertiary)", maxWidth: "64ch" }}>
            Legal pages are stubs — replace with real Privacy Policy and Terms reviewed by counsel before launch.
          </p>
          <p className="bb-text-caption" style={{ color: "var(--bb-text-tertiary)" }}>
            &copy; {year} BlackBee Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
