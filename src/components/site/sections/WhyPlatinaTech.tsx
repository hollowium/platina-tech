"use client";

import { VALUE_PROPS } from "@/lib/site/content";
import { useReveal } from "@/hooks/site/use-reveal";

export function WhyPlatinaTech() {
  const headerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      aria-labelledby="why-heading"
      className="relative border-t border-white/15 bg-black py-24 md:py-36"
    >
      <div className="container-x">
        {/* Vygron 01 About sticky split layout */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div ref={headerRef} className="bb-reveal lg:sticky lg:top-32">
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="font-mono text-xs tracking-widest text-white">05</span>
                <span aria-hidden="true" className="h-px w-8 bg-white/30" />
                Why Platina Tech
              </p>
              <h2 id="why-heading" className="display text-[clamp(2.5rem,5.2vw,5.5rem)] text-white">
                Small, technical, and you own everything.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/66">
                We are the studio you call when you want software built right, shipped on time, and owned by you at the end.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-white/15">
              {VALUE_PROPS.map((vp, i) => (
                <ValuePropRow key={vp.title} vp={vp} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuePropRow({
  vp,
  index,
}: {
  vp: (typeof VALUE_PROPS)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal border-b border-white/15 py-10 md:py-12"
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">
        0{index + 1}
      </span>
      <h3 className="display mt-4 text-2xl text-white md:text-4xl">
        {vp.title}
      </h3>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-white/66 md:text-lg">
        {vp.body}
      </p>
    </div>
  );
}
