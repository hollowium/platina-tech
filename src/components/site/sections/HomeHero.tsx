"use client";

import { useState, type MouseEvent } from "react";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight } from "lucide-react";

const WORDMARK = ["P", "L", "A", "T", "I", "N", "A"];
const HEADLINE_WORDS = ["We", "build", "software", "that", "runs", "your", "business."];

export function HomeHero() {
  const go = useRoute((s) => s.go);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black pt-24 md:pt-28"
    >
      {/* Subtle 88px radial-masked grid backdrop */}
      <div aria-hidden="true" className="grid-backdrop absolute inset-0" />

      {/* Big glowing white cursor-following spotlight behind hero & PLATINA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left,top,opacity] duration-150 ease-out md:h-[760px] md:w-[760px]"
        style={{
          left: spot.active ? `${spot.x}px` : "50%",
          top: spot.active ? `${spot.y}px` : "48%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.18) 28%, rgba(255,255,255,0.05) 55%, transparent 74%)",
          filter: "blur(48px)",
          opacity: spot.active ? 1 : 0.85,
        }}
      />

      {/* Ambient monochrome glass orbs for real depth behind frosted pills */}
      <div aria-hidden="true" className="ambient-orb absolute -left-32 top-1/4 h-[34rem] w-[34rem]" />
      <div aria-hidden="true" className="ambient-orb absolute -right-24 bottom-12 h-[30rem] w-[30rem]" />

      <div className="container-x relative z-10 flex flex-1 flex-col">
        {/* Top bar: Eyebrow + pulsing pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <p className="eyebrow fade-up flex items-center gap-3" style={{ ["--d" as string]: "0.1s" }}>
            <span aria-hidden="true" className="h-px w-10 bg-white/40" />
            Platina Tech · Software, AI &amp; Automation
          </p>

          <button
            type="button"
            onClick={() => go("work")}
            className="glass-pill fade-up group inline-flex items-center gap-3 rounded-full py-2 pl-3 pr-4 text-xs font-medium text-white transition-colors hover:border-white"
            style={{ ["--d" as string]: "0.2s" }}
          >
            <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-white" />
            10+ projects shipped · Explore our work
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </button>
        </div>

        {/* Center: Giant full-bleed wordmark */}
        <div className="flex flex-1 items-center py-10 md:py-6">
          <div className="relative w-full">
            <p
              aria-hidden="true"
              className="display relative z-10 select-none overflow-hidden whitespace-nowrap py-[0.04em] text-center text-[clamp(3.8rem,19.5vw,24rem)] leading-[0.82] text-white"
              style={{ letterSpacing: "-0.06em", filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.88))" }}
            >
              {WORDMARK.map((ch, i) => (
                <span
                  key={`${ch}-${i}`}
                  className="rise"
                  style={{ ["--d" as string]: `${i * 0.06}s` }}
                >
                  {ch}
                </span>
              ))}
            </p>
            {/* Authentic macOS glowing white cursor pointer darting smoothly behind PLATINA */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="animate-cursor-dart">
                <svg
                  viewBox="0 0 28 38"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[23vw] w-[17vw] max-h-[200px] max-w-[148px] min-h-[115px] min-w-[85px] opacity-95"
                  style={{
                    filter:
                      "drop-shadow(0 0 28px rgba(255,255,255,0.75)) drop-shadow(0 0 72px rgba(255,255,255,0.42))",
                  }}
                >
                  <path
                    d="M3.2 2.4L3.2 31.8L9.9 25.4L14.3 35.2L19.1 33.1L14.8 23.6L24.1 23.6L3.2 2.4Z"
                    fill="#FFFFFF"
                    stroke="#0A0A0A"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row: Vygron 12-col split with dual-pill arrow CTAs */}
        <div className="grid gap-8 border-t border-white/15 pb-10 pt-8 md:grid-cols-12 md:pb-14">
          <h1
            id="hero-title"
            className="text-[clamp(2.25rem,4.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white md:col-span-7"
          >
            <span className="sr-only">Platina Tech: </span>
            {HEADLINE_WORDS.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                <span className="rise" style={{ ["--d" as string]: `${0.35 + i * 0.05}s` }}>
                  {word}&nbsp;
                </span>
              </span>
            ))}
          </h1>

          <div className="flex flex-col justify-end gap-8 md:col-span-5 md:pl-10">
            <p className="fade-up max-w-md text-base leading-relaxed text-white/66 md:text-lg" style={{ ["--d" as string]: "0.65s" }}>
              Management software, AI solutions, process automation, custom apps, and supporting hardware for businesses that want to work faster.
            </p>

            {/* Vygron signature dual-pill detached arrow buttons */}
            <div className="fade-up flex flex-wrap gap-3" style={{ ["--d" as string]: "0.75s" }}>
              <button
                type="button"
                onClick={() => go("work")}
                className="group inline-flex items-center rounded-full"
              >
                <span className="inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-black transition-colors group-hover:bg-white/90">
                  Explore work
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                  else go("contact");
                }}
                className="group inline-flex items-center rounded-full"
              >
                <span className="inline-flex h-11 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors group-hover:border-white">
                  Talk to us
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
