"use client";

import { VALUE_PROPS } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { useReveal } from "@/hooks/site/use-reveal";

export function WhyPlatinaTech() {
  return (
    <section className="bb-section" aria-labelledby="why-heading">
      <div className="bb-container">
        <SectionHeading
          eyebrow="Why Platina Tech"
          title="Small, technical, and we hand over the keys."
          subtitle="We are not the cheapest option and not the biggest. We are the studio you call when you want it built right, shipped on time, and owned by you at the end."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
          {VALUE_PROPS.map((vp, i) => (
            <ValuePropCard key={vp.title} vp={vp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuePropCard({
  vp,
  index,
}: {
  vp: (typeof VALUE_PROPS)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal p-7 rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated)] h-full flex flex-col"
      style={{ transitionDelay: `${index * 80}ms`, gap: "1rem" }}
    >
      <div
        className="flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated-2)]"
        style={{ width: 40, height: 40 }}
        aria-hidden="true"
      >
        <span
          className="bb-text-mono"
          style={{ color: "var(--bb-accent)", fontSize: "0.85rem", fontWeight: 500 }}
        >
          0{index + 1}
        </span>
      </div>
      <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
        {vp.title}
      </h3>
      <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
        {vp.body}
      </p>
    </div>
  );
}
