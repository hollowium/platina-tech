"use client";

import { LEGAL_STUBS } from "@/lib/site/content";
import { useRoute } from "@/lib/site/store";
import { BBButton } from "@/components/site/ui/BBButton";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export function LegalPage({ anchor }: { anchor: "privacy" | "terms" }) {
  const stub = LEGAL_STUBS[anchor];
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

        <div
          className="flex items-start rounded-[var(--radius-md)] border p-4 mb-8"
          style={{
            borderColor: "var(--bb-accent)",
            background: "rgba(255, 201, 60, 0.06)",
            gap: "0.75rem",
          }}
          role="note"
        >
          <AlertTriangle size={18} style={{ color: "var(--bb-accent)", marginTop: 2, flexShrink: 0 }} />
          <p className="bb-text-small" style={{ color: "var(--bb-text-primary)" }}>
            <strong style={{ fontWeight: 600 }}>Placeholder.</strong>{" "}
            This page is not legal advice and has not been reviewed by counsel. Replace it before launch.
          </p>
        </div>

        <h1 className="bb-text-h1" style={{ color: "var(--bb-text-primary)" }}>
          {stub.title}
        </h1>
        <p
          className="bb-text-body-lg mt-6"
          style={{ color: "var(--bb-text-secondary)", lineHeight: 1.8 }}
        >
          {stub.body}
        </p>

        <div className="mt-10 pt-6 border-t border-[var(--bb-border)]">
          <BBButton variant="secondary" size="md" onClick={() => go("contact")}>
            Talk to us
          </BBButton>
        </div>
      </div>
    </section>
  );
}
