"use client";

import { BBButton } from "@/components/site/ui/BBButton";
import { useReveal } from "@/hooks/site/use-reveal";
import { ArrowRight } from "lucide-react";

export function CTABand({
  title = "Have a project in mind?",
  body = "Tell us what you are trying to build. We reply to every serious inquiry within one business day — with a written scope or a clear no.",
  ctaLabel = "Start a Project",
}: {
  title?: string;
  body?: string;
  ctaLabel?: string;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="bb-section--tight" aria-label="Call to action">
      <div className="bb-container">
        <div
          ref={ref}
          className="bb-reveal relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--bb-border-strong)] bg-[var(--bb-bg-elevated)] px-6 py-12 md:px-16 md:py-16"
        >
          {/* Subtle hex accent in corner */}
          <div
            className="absolute -right-16 -top-16 pointer-events-none"
            aria-hidden="true"
            style={{ opacity: 0.5 }}
          >
            <svg width="280" height="280" viewBox="0 0 280 280" fill="none">
              <path d="M140 30 L230 80 L230 200 L140 250 L50 200 L50 80 Z" stroke="var(--bb-border-strong)" strokeWidth="1" fill="none" />
              <path d="M140 60 L200 95 L200 185 L140 220 L80 185 L80 95 Z" stroke="var(--bb-border)" strokeWidth="1" fill="none" />
              <circle cx="140" cy="140" r="6" fill="var(--bb-accent)" opacity="0.6" />
            </svg>
          </div>

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between" style={{ gap: "1.5rem" }}>
            <div className="max-w-xl">
              <h2 className="bb-text-h2" style={{ color: "var(--bb-text-primary)" }}>
                {title}
              </h2>
              <p className="bb-text-body-lg mt-3" style={{ color: "var(--bb-text-secondary)" }}>
                {body}
              </p>
            </div>
            <div className="shrink-0">
              <BBButton variant="primary" size="lg" to="contact" magnetic>
                {ctaLabel}
                <ArrowRight size={16} />
              </BBButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
