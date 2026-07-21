"use client";

import { TRUST_STATS } from "@/lib/site/content";
import { StatCallout } from "@/components/site/ui/StatCallout";

export function TrustStrip() {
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
      </div>
    </section>
  );
}
