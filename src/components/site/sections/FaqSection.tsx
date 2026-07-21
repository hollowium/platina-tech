"use client";

import { useState } from "react";
import { FAQS } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { useReveal } from "@/hooks/site/use-reveal";
import { Plus } from "lucide-react";

export function FaqSection() {
  return (
    <section className="bb-section bg-[var(--bb-bg-elevated)] border-y border-[var(--bb-border)]">
      <div className="bb-container bb-container--narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions we get asked."
          subtitle="Short, honest answers. If yours is not here, send it through the contact form."
        />
        <div className="mt-10 flex flex-col" style={{ marginTop: "clamp(2rem, 4vw, 3rem)", gap: "0.75rem" }}>
          {FAQS.map((faq, i) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const ref = useReveal<HTMLDivElement>();
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div
      ref={ref}
      className="bb-reveal rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-base)] overflow-hidden"
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <h3 style={{ margin: 0 }}>
        <button
          id={buttonId}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="w-full flex items-center justify-between text-left px-5 py-4 md:px-6 md:py-5 transition-colors hover:bg-[var(--bb-bg-elevated-2)]"
        >
          <span
            className="bb-text-h4"
            style={{ color: "var(--bb-text-primary)", paddingRight: "1rem" }}
          >
            {q}
          </span>
          <span
            className="shrink-0 flex items-center justify-center rounded-full border"
            style={{
              width: 28,
              height: 28,
              borderColor: open ? "var(--bb-accent)" : "var(--bb-border-strong)",
              color: open ? "var(--bb-accent)" : "var(--bb-text-tertiary)",
              transition: "all 200ms var(--ease-confident)",
              transform: open ? "rotate(45deg)" : "rotate(0deg)",
            }}
            aria-hidden="true"
          >
            <Plus size={16} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="px-5 pb-5 md:px-6 md:pb-6"
      >
        <p
          className="bb-text-body"
          style={{ color: "var(--bb-text-secondary)", lineHeight: 1.7, maxWidth: "62ch" }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}
