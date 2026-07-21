"use client";

/**
 * BlackBee Solutions logo — a precise hexagonal mark with a sharp inner bevel.
 * Per Section 4.1: "the bee concept survives only subtly (precision, sharp
 * lines, hexagonal motifs in background textures — never literal bee/hive
 * imagery, never cartoon icons)". This is a geometric hex mark, not a bee.
 */
export function Logo({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer hex */}
        <path
          d="M16 2.5 L27.5 9 L27.5 23 L16 29.5 L4.5 23 L4.5 9 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          opacity="0.9"
        />
        {/* Inner sharp mark — a precise bevel suggesting a "B" stance */}
        <path
          d="M11 11 L11 21 M11 11 L19 11 Q22 11 22 14 Q22 16 19 16 L11 16 M11 16 L19 16 Q22 16 22 19 Q22 21 19 21 L11 21"
          stroke="var(--bb-accent)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span
        className="bb-text-h4"
        style={{ fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1 }}
      >
        BlackBee
        <span style={{ color: "var(--bb-accent)" }}>.</span>
      </span>
    </span>
  );
}
