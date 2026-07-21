"use client";

import { ENGAGEMENT_PRINCIPLES } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { useReveal } from "@/hooks/site/use-reveal";

export function EngagementPrinciples() {
  return (
    <section
      className="bb-section--tight border-y border-[var(--bb-border)]"
      style={{ background: "var(--bb-bg-elevated)" }}
      aria-labelledby="principles-heading"
    >
      <div className="bb-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between" style={{ gap: "1.5rem", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
          <SectionHeading
            eyebrow="How we engage"
            title="Four rules, every engagement."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENT_PRINCIPLES.map((p, i) => (
            <PrincipleCard key={p.title} title={p.title} body={p.body} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PrincipleCard({
  title,
  body,
  index,
}: {
  title: string;
  body: string;
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal flex flex-col"
      style={{ transitionDelay: `${index * 70}ms`, gap: "0.625rem" }}
    >
      <div className="flex items-center" style={{ gap: "0.625rem" }}>
        <span
          className="bb-text-mono shrink-0 flex items-center justify-center rounded-full border"
          style={{
            width: 28,
            height: 28,
            background: "var(--bb-bg-base)",
            borderColor: "var(--bb-accent)",
            color: "var(--bb-accent)",
            fontSize: "0.75rem",
            fontWeight: 600,
          }}
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
          {title}
        </h3>
      </div>
      <p className="bb-text-small" style={{ color: "var(--bb-text-secondary)", lineHeight: 1.6 }}>
        {body}
      </p>
    </div>
  );
}
