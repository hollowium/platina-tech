"use client";

import { LEGAL_DOCS } from "@/lib/site/content";
import { useRoute } from "@/lib/site/store";
import { BBButton } from "@/components/site/ui/BBButton";
import { ArrowLeft } from "lucide-react";

export function LegalPage({ anchor }: { anchor: "privacy" | "terms" }) {
  const doc = LEGAL_DOCS[anchor];
  const go = useRoute((s) => s.go);

  return (
    <section
      className="relative overflow-hidden"
      style={{ paddingTop: "clamp(140px, 18vh, 200px)", paddingBottom: "clamp(64px, 10vw, 120px)" }}
    >
      <div className="bb-container bb-container--narrow">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            go("home");
          }}
          className="bb-link-arrow mb-8"
          style={{ color: "var(--bb-text-tertiary)" }}
        >
          <ArrowLeft size={14} />
          Back to home
        </a>

        <h1 className="bb-text-h1" style={{ color: "var(--bb-text-primary)" }}>
          {doc.title}
        </h1>
        <p
          className="bb-text-small mt-3"
          style={{ color: "var(--bb-text-tertiary)" }}
        >
          Last updated: {doc.updated}
        </p>

        <div className="mt-10 flex flex-col" style={{ gap: "2.25rem" }}>
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h2
                className="bb-text-h4 mb-3"
                style={{ color: "var(--bb-text-primary)" }}
              >
                {section.heading}
              </h2>
              <div className="flex flex-col" style={{ gap: "0.875rem" }}>
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="bb-text-body"
                    style={{ color: "var(--bb-text-secondary)", lineHeight: 1.8 }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--bb-border)]">
          <BBButton variant="secondary" size="md" onClick={() => go("contact")}>
            Talk to us
          </BBButton>
        </div>
      </div>
    </section>
  );
}
