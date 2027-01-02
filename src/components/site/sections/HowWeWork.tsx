"use client";

import { PROCESS_STEPS } from "@/lib/site/content";
import { useReveal } from "@/hooks/site/use-reveal";

export function HowWeWork() {
  const headerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="process"
      aria-labelledby="how-heading"
      className="relative border-t border-white/15 bg-black py-24 md:py-36"
    >
      <div className="container-x">
        <div ref={headerRef} className="bb-reveal mb-14 md:mb-20">
          <p className="eyebrow mb-5 flex items-center gap-3">
            <span className="font-mono text-xs tracking-widest text-white">03</span>
            <span aria-hidden="true" className="h-px w-8 bg-white/30" />
            Process
          </p>
          <h2 id="how-heading" className="display text-[clamp(2.5rem,6vw,6rem)] text-white">
            How we work
          </h2>
        </div>

        <div className="grid gap-px border border-white/15 bg-white/15 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => (
            <ProcessStepCard key={step.step} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStepCard({
  step,
  index,
}: {
  step: (typeof PROCESS_STEPS)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal flex min-h-[280px] flex-col justify-between bg-black p-7 transition-colors duration-500 hover:bg-[#080808] md:p-9"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
          Step {step.step}
        </span>
        <h3 className="display mt-6 text-3xl text-white md:text-4xl">
          {step.title}
        </h3>
      </div>

      <p className="mt-10 text-sm leading-relaxed text-white/66">
        {step.body}
      </p>
    </div>
  );
}
