"use client";

import { type ReactNode } from "react";
import { useReveal } from "@/hooks/site/use-reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  accentEyebrow?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  accentEyebrow = false,
  className = "",
}: SectionHeadingProps) {
  const ref = useReveal<HTMLDivElement>();
  const alignClass = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <div
      ref={ref}
      className={`bb-reveal flex flex-col ${alignClass} max-w-2xl ${className}`}
      style={{ gap: "0.75rem" }}
    >
      {eyebrow && (
        <span className={`bb-eyebrow ${accentEyebrow ? "bb-eyebrow--accent" : ""}`}>
          {eyebrow}
        </span>
      )}
      <h2 className="bb-text-h2" style={{ color: "var(--bb-text-primary)" }}>
        {title}
      </h2>
      {subtitle && (
        <p className="bb-text-body-lg" style={{ maxWidth: "44ch" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
