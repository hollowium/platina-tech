"use client";

import { useCountUp } from "@/hooks/site/use-reveal";

interface StatCalloutProps {
  value: number;
  suffix?: string;
  label: string;
  /** If the "value" should be displayed as-is without count-up (e.g. for
   * non-numeric prefixes), set displayOnly and pass displayValue. */
  displayOnly?: boolean;
  displayValue?: string;
  size?: "md" | "lg";
}

export function StatCallout({
  value,
  suffix = "",
  label,
  displayOnly = false,
  displayValue,
  size = "md",
}: StatCalloutProps) {
  const { ref, display } = useCountUp(value, { duration: 1100 });
  const fontSize = size === "lg" ? "clamp(2rem, 4vw, 2.75rem)" : "clamp(1.75rem, 3vw, 2.25rem)";
  return (
    <div className="flex flex-col" style={{ gap: "0.35rem" }}>
      <span
        ref={ref}
        className="bb-text-mono"
        style={{
          fontSize,
          lineHeight: 1,
          fontWeight: 500,
          color: "var(--bb-text-primary)",
          letterSpacing: "-0.01em",
        }}
      >
        {displayOnly ? displayValue : display}
        <span style={{ color: "var(--bb-accent)" }}>{suffix}</span>
      </span>
      <span
        className="bb-text-caption"
        style={{
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          color: "var(--bb-text-tertiary)",
          fontFamily: "var(--font-mono), ui-monospace, monospace",
        }}
      >
        {label}
      </span>
    </div>
  );
}
