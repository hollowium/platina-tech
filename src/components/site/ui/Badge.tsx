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
      ? "bg-white text-black border border-white"
      : variant === "outline"
        ? "border border-white/25 text-white/75"
        : "bg-white/10 text-white/80 border border-white/15";
  return (
    <span className={`${base} ${variantClass} ${className}`} style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}>
      {children}
    </span>
  );
}
