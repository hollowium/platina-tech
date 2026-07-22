"use client";

import { CanvasHero3D } from "@/components/site/ui/CanvasHero3D";
import { BBButton } from "@/components/site/ui/BBButton";
import { useReveal } from "@/hooks/site/use-reveal";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HomeHero() {
  const eyebrowRef = useReveal<HTMLSpanElement>();
  const h1Ref = useReveal<HTMLHeadingElement>();
  const subRef = useReveal<HTMLParagraphElement>();
  const ctaRef = useReveal<HTMLDivElement>();
  const detailRef = useReveal<HTMLDivElement>();

  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingTop: "clamp(120px, 16vh, 180px)", paddingBottom: "clamp(64px, 10vw, 120px)" }}
      aria-labelledby="hero-heading"
    >
      {/* 3D wireframe canvas — the signature visual moment */}
      <div className="absolute inset-0" aria-hidden="true">
        <CanvasHero3D />
      </div>
      {/* Hex grid texture — hero only, very faint */}
      <div className="absolute inset-0 bb-hex-grid" aria-hidden="true" style={{ opacity: 0.6 }} />
      {/* Radial vignette to focus center */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, transparent 0%, var(--bb-bg-base) 85%)",
        }}
      />
      {/* Bottom fade to base */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--bb-bg-base))" }}
        aria-hidden="true"
      />

      <div className="bb-container relative z-10">
        <div className="flex items-center" style={{ gap: "0.625rem" }}>
          <span
            className="inline-block"
            style={{ width: 24, height: 1, background: "var(--bb-accent)" }}
            aria-hidden="true"
          />
          <span
            ref={eyebrowRef}
            className="bb-reveal bb-eyebrow bb-eyebrow--accent"
            style={{ transitionDelay: "0ms" }}
          >
            Digital Solutions Studio
          </span>
        </div>

        <h1
          id="hero-heading"
          ref={h1Ref}
          className="bb-reveal bb-text-hero bb-text-balance mt-6"
          style={{ transitionDelay: "80ms", maxWidth: "22ch", color: "var(--bb-text-primary)" }}
        >
          We build the software your business runs on.
        </h1>

        <p
          ref={subRef}
          className="bb-reveal bb-text-body-lg mt-7"
          style={{ transitionDelay: "160ms", maxWidth: "52ch", color: "var(--bb-text-secondary)" }}
        >
          BlackBee is an engineering studio. We ship websites, AI chatbots, automations, and full software systems for founders and operators across 12 industries — and we stay on for three months after launch.
        </p>

        <div
          ref={ctaRef}
          className="bb-reveal mt-10 flex flex-col sm:flex-row items-start sm:items-center"
          style={{ transitionDelay: "240ms", gap: "0.875rem" }}
        >
          <BBButton variant="primary" size="lg" to="contact" magnetic>
            Start a Project
            <ArrowRight size={16} />
          </BBButton>
          <BBButton variant="secondary" size="lg" to="work">
            See Our Work
            <ArrowUpRight size={16} />
          </BBButton>
        </div>

        {/* Tech-flavor detail line */}
        <div
          ref={detailRef}
          className="bb-reveal mt-16 flex flex-wrap items-center"
          style={{ transitionDelay: "320ms", gap: "0.5rem 1.5rem" }}
        >
          {[
            "Hand-written code",
            "AI chatbots on your docs",
            "Automations with audit trails",
            "3 months post-launch support",
            "Other IT work welcome",
          ].map((t, i) => (
            <span
              key={t}
              className="bb-text-caption inline-flex items-center"
              style={{
                color: "var(--bb-text-tertiary)",
                fontFamily: "var(--font-mono), ui-monospace, monospace",
              }}
            >
              {i > 0 && (
                <span
                  style={{ color: "var(--bb-border-strong)", marginRight: "1.5rem" }}
                  aria-hidden="true"
                >
                  /
                </span>
              )}
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
