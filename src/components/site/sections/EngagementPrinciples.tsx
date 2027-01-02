"use client";

import { ENGAGEMENT_PRINCIPLES } from "@/lib/site/content";
import { ArrowUpRight } from "lucide-react";

export function EngagementPrinciples() {
  return (
    <section
      id="quality"
      aria-labelledby="principles-heading"
      className="relative overflow-hidden border-t border-white/15 bg-black py-24 md:py-36"
    >
      {/* Ambient glow behind glass QA cards */}
      <div aria-hidden="true" className="ambient-orb absolute right-10 top-1/3 h-[28rem] w-[28rem]" />

      {/* Vygron giant outlined background watermark */}
      <span
        aria-hidden="true"
        className="display outline-text pointer-events-none absolute -right-[0.05em] -top-[0.12em] select-none text-[30vw] leading-none opacity-40"
      >
        QA
      </span>

      <div className="container-x relative grid gap-14 lg:grid-cols-12">
        {/* Sticky left column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-white/30" />
              Quality
            </p>
            <h2
              id="principles-heading"
              className="display text-[clamp(2.75rem,6vw,6.25rem)] text-white"
            >
              The quality we maintain
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/66">
              What we build runs real businesses every day. These are the standards every product and client project is held to.
            </p>
          </div>
        </div>

        {/* Vygron inverted-on-hover rounded-2xl cards */}
        <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {ENGAGEMENT_PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <div className="glass-card group flex h-full min-h-60 flex-col rounded-2xl p-6 transition-all duration-500 hover:!border-white hover:!bg-white hover:text-black md:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-white/50 transition-colors group-hover:text-black/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-black group-hover:bg-black group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="mt-auto pt-10 text-2xl font-bold uppercase leading-tight tracking-tight text-white transition-colors group-hover:text-black">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/66 transition-colors group-hover:text-black/65">
                  {p.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
