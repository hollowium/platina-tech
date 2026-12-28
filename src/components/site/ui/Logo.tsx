"use client";

/**
 * Platina Tech logo — a clean geometric mark.
 */
export function Logo({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="30" height="30" rx="4" fill="var(--bb-accent)" />
        <path
          d="M9 7h8a6.5 6.5 0 0 1 0 13h-3v3H9zm5 5v3h3a1.5 1.5 0 0 0 0-3z"
          fill="var(--bb-bg-base)"
        />
      </svg>
      <span
        className="bb-text-h4"
        style={{ fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}
      >
        Platina Tech
        <span style={{ color: "var(--bb-accent)" }}>.</span>
      </span>
    </span>
  );
}
