"use client";

import { PROCESS_STEPS } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { useReveal } from "@/hooks/site/use-reveal";

export function HowWeWork() {
  return (
    <section className="bb-section bg-[var(--bb-bg-elevated)]" aria-labelledby="how-heading">
      <div className="bb-container">
        <SectionHeading
          eyebrow="How we work"
          title="A four-step process. No surprises."
          subtitle="Every engagement follows the same shape. You always know what is happening, what is next, and what you are paying for."
        />

        <div
          className="mt-12 grid gap-6 md:grid-cols-4 md:gap-4"
          style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}
        >
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStepCard key={step.step} step={step} index={i} total={PROCESS_STEPS.length} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStepCard({
  step,
  index,
  total,
}: {
  step: (typeof PROCESS_STEPS)[number];
  index: number;
  total: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal relative"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Connector arrow on desktop */}
      {index < total - 1 && (
        <div
          className="hidden md:block absolute top-7 -right-2 text-[var(--bb-border-strong)]"
          aria-hidden="true"
          style={{ zIndex: 1 }}
        >
          <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
            <path d="M0 6 H16 M12 2 L16 6 L12 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}

      <div className="flex flex-col h-full p-6 rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-base)]" style={{ gap: "0.875rem" }}>
        <div className="flex items-center justify-between">
          <span
            className="bb-text-mono"
            style={{
              fontSize: "0.75rem",
              color: "var(--bb-accent)",
              letterSpacing: "0.18em",
              fontWeight: 500,
            }}
          >
            STEP {step.step}
          </span>
          <span
            className="bb-text-h2"
            style={{
              color: "var(--bb-border-strong)",
              fontFamily: "var(--font-display), sans-serif",
              fontWeight: 700,
              lineHeight: 1,
            }}
            aria-hidden="true"
          >
            {step.step}
          </span>
        </div>
        <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
          {step.title}
        </h3>
        <p className="bb-text-small" style={{ color: "var(--bb-text-secondary)" }}>
          {step.body}
        </p>
      </div>
    </div>
  );
}
