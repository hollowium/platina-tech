"use client";

import { CanvasHero } from "@/components/site/ui/CanvasHero";
import { BBButton } from "@/components/site/ui/BBButton";
import { useReveal } from "@/hooks/site/use-reveal";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function HomeHero() {
  const eyebrowRef = useReveal<HTMLSpanElement>();
  const h1Ref = useReveal<HTMLHeadingElement>();
  const subRef = useReveal<HTMLParagraphElement>();
  const ctaRef = useReveal<HTMLDivElement>();

  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingTop: "clamp(140px, 18vh, 200px)", paddingBottom: "clamp(64px, 10vw, 120px)" }}
      aria-labelledby="hero-heading"
    >
      {/* Canvas constellation */}
      <div className="absolute inset-0" aria-hidden="true">
        <CanvasHero />
      </div>
      {/* Hex grid texture — hero only per Section 4.6 */}
      <div className="absolute inset-0 bb-hex-grid" aria-hidden="true" />
      {/* Bottom fade to base */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--bb-bg-base))" }}
        aria-hidden="true"
      />

      <div className="bb-container relative z-10">
        <span
          ref={eyebrowRef}
          className="bb-reveal bb-eyebrow bb-eyebrow--accent"
          style={{ transitionDelay: "0ms" }}
        >
          Digital Solutions Studio
        </span>

        <h1
          id="hero-heading"
          ref={h1Ref}
          className="bb-reveal bb-text-hero mt-5"
          style={{ transitionDelay: "80ms", maxWidth: "18ch", color: "var(--bb-text-primary)" }}
        >
          We build websites, bots, and automations that ship.
        </h1>

        <p
          ref={subRef}
          className="bb-reveal bb-text-body-lg mt-6"
          style={{ transitionDelay: "160ms", maxWidth: "54ch", color: "var(--bb-text-secondary)" }}
        >
          BlackBee is a small studio. We build websites, AI chatbots, automations, and the rest of the software stack — and we take on other IT work when the fit is right. We scope it, build it, and hand you the keys.
        </p>

        <div
          ref={ctaRef}
          className="bb-reveal mt-9 flex flex-col sm:flex-row items-start sm:items-center"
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
          className="bb-reveal mt-14 flex flex-wrap items-center"
          style={{ transitionDelay: "320ms", gap: "0.5rem 1.5rem" }}
          ref={useReveal<HTMLDivElement>()}
        >
          {["Hand-written code", "AI chatbots on your docs", "Automations with audit trails", "3 months post-launch support", "Other IT work welcome"].map(
            (t, i) => (
              <span
                key={t}
                className="bb-text-caption inline-flex items-center"
                style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace" }}
              >
                {i > 0 && <span style={{ color: "var(--bb-border-strong)", marginRight: "1.5rem" }}>/</span>}
                {t}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
