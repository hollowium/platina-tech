"use client";

import { type ReactNode } from "react";

export function Badge({
  children,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  variant?: "default" | "accent" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center rounded-full px-3 py-1 text-[0.7rem] font-medium tracking-[0.14em] uppercase";
  const variantClass =
    variant === "accent"
      ? "bg-[var(--bb-accent-muted)] text-[var(--bb-accent)] border border-[var(--bb-accent)]/30"
      : variant === "outline"
        ? "border border-[var(--bb-border-strong)] text-[var(--bb-text-secondary)]"
        : "bg-[var(--bb-bg-elevated-2)] text-[var(--bb-text-secondary)] border border-[var(--bb-border)]";
  return (
    <span className={`${base} ${variantClass} ${className}`} style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}>
      {children}
    </span>
  );
}
