"use client";

import { TRUST_STATS, INDUSTRIES } from "@/lib/site/content";
import { useReveal } from "@/hooks/site/use-reveal";

export function TrustStrip() {
  const ref = useReveal<HTMLDivElement>();
  const marqueeItems = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <section
      id="clients"
      aria-label="Studio at a glance"
      className="relative border-t border-white/15 bg-black"
    >
      {/* Monumental stats grid with 1px hairline gaps */}
      <div className="grid grid-cols-2 gap-px border-b border-white/15 bg-white/15 lg:grid-cols-4">
        {TRUST_STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col justify-between bg-black p-7 transition-colors duration-500 hover:bg-[#080808] md:p-10 lg:p-12"
          >
            <p className="display text-[clamp(2.75rem,6vw,5.5rem)] text-white">
              {stat.displayValue ?? stat.value}
              <span className="text-white/50">{stat.suffix}</span>
            </p>
            <p className="eyebrow mt-6">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Infinite monochrome ticker */}
      <div ref={ref} className="bb-reveal border-b border-white/15 py-5">
        <div className="ticker-wrap">
          <div className="ticker items-center gap-12 pr-12">
            {marqueeItems.map((industry, i) => (
              <span
                key={`${industry}-${i}`}
                className="inline-flex items-center gap-12 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-white/60"
              >
                {industry}
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
