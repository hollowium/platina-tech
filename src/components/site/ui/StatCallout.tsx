"use client";

import { useCountUp } from "@/hooks/site/use-reveal";

interface StatCalloutProps {
  value: number;
  suffix?: string;
  label: string;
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
  const fontSize = size === "lg" ? "clamp(2.5rem, 5vw, 4rem)" : "clamp(2rem, 4vw, 3rem)";
  return (
    <div className="flex flex-col gap-2">
      <span
        ref={ref}
        className="display text-white"
        style={{ fontSize, lineHeight: 0.95 }}
      >
        {displayOnly ? displayValue : display}
        <span className="text-white/50">{suffix}</span>
      </span>
      <span className="eyebrow">
        {label}
      </span>
    </div>
  );
}
