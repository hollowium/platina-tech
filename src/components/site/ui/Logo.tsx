"use client";

/**
 * Platina Tech logo — sharp monochrome PT monogram.
 */
export function Logo({ className = "", size = 34 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/platina-logo.jpg"
        alt=""
        width={size}
        height={size}
        aria-hidden="true"
        className="shrink-0 rounded-md object-cover mix-blend-screen"
        style={{ width: size, height: size }}
      />
      <span
        className="text-sm font-bold uppercase tracking-[0.14em] text-white"
        style={{ fontFamily: "var(--font-manrope)", lineHeight: 1 }}
      >
        Platina Tech
      </span>
    </span>
  );
}
