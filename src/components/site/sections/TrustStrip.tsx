"use client";

import { TRUST_STATS, INDUSTRIES } from "@/lib/site/content";
import { StatCallout } from "@/components/site/ui/StatCallout";
import { useReveal } from "@/hooks/site/use-reveal";

export function TrustStrip() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      className="border-y border-[var(--bb-border)] bg-[var(--bb-bg-elevated)]"
      aria-label="Studio at a glance"
    >
      <div className="bb-container bb-container--wide">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--bb-border)]">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-start justify-center px-5 py-8 md:px-8 md:py-10"
              style={{ gap: "0.5rem" }}
            >
              <StatCallout
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                displayValue={stat.displayValue}
              />
            </div>
          ))}
        </div>

        {/* Industries row — second line of proof */}
        <div
          ref={ref}
          className="bb-reveal border-t border-[var(--bb-border)] py-6 flex flex-col md:flex-row md:items-center"
          style={{ gap: "1rem 1.5rem" }}
        >
          <span
            className="bb-eyebrow shrink-0"
            style={{ minWidth: "max-content" }}
          >
            Work shipped for
          </span>
          <div className="flex flex-wrap items-center" style={{ gap: "0.5rem 1rem" }}>
            {INDUSTRIES.map((industry, i) => (
              <span
                key={industry}
                className="bb-text-small inline-flex items-center"
                style={{
                  color: i === 0 ? "var(--bb-text-primary)" : "var(--bb-text-secondary)",
                  fontFamily: "var(--font-mono), ui-monospace, monospace",
                  fontSize: "0.8rem",
                  letterSpacing: "0.02em",
                }}
              >
                {i > 0 && (
                  <span
                    style={{
                      color: "var(--bb-border-strong)",
                      marginRight: "1rem",
                    }}
                    aria-hidden="true"
                  >
                    /
                  </span>
                )}
                {industry}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
