"use client";

import { TRUST_STATS, INDUSTRIES } from "@/lib/site/content";
import { StatCallout } from "@/components/site/ui/StatCallout";
import { useReveal } from "@/hooks/site/use-reveal";

export function TrustStrip() {
  const ref = useReveal<HTMLDivElement>();
  // Duplicate the industries array so the marquee loops seamlessly.
  const marqueeItems = [...INDUSTRIES, ...INDUSTRIES];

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

        {/* Industries marquee — slow, tasteful, pauses on hover */}
        <div
          ref={ref}
          className="bb-reveal border-t border-[var(--bb-border)] py-5 flex items-center"
          style={{ gap: "1.5rem" }}
        >
          <span
            className="bb-eyebrow shrink-0 hidden md:inline-flex items-center"
            style={{ minWidth: "max-content" }}
          >
            <span
              style={{
                display: "inline-block",
                width: 20,
                height: 1,
                background: "var(--bb-accent)",
                marginRight: "0.625rem",
              }}
              aria-hidden="true"
            />
            Work shipped for
          </span>
          <div className="bb-marquee flex-1">
            <div className="bb-marquee__track" style={{ gap: "2.5rem" }}>
              {marqueeItems.map((industry, i) => (
                <span
                  key={`${industry}-${i}`}
                  className="bb-text-small inline-flex items-center"
                  style={{
                    color: "var(--bb-text-secondary)",
                    fontFamily: "var(--font-mono), ui-monospace, monospace",
                    fontSize: "0.8rem",
                    letterSpacing: "0.02em",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      color: "var(--bb-accent)",
                      marginRight: "0.75rem",
                      opacity: 0.6,
                    }}
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
