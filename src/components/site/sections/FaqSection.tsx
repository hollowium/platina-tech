"use client";

import { FAQS } from "@/lib/site/content";
import { useReveal } from "@/hooks/site/use-reveal";
import { Plus } from "lucide-react";

export function FaqSection() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative border-t border-white/15 bg-black py-24 md:py-36"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-white/30" />
              FAQ
            </p>
            <h2 id="faq-title" className="display text-[clamp(2.75rem,6vw,5.75rem)] text-white">
              Questions, answered
            </h2>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">
              Short, honest answers. If yours is not here, send it through the contact form.
            </p>
          </div>
        </div>

        <div ref={ref} className="bb-reveal lg:col-span-8">
          <div className="border-t border-white/15">
            {FAQS.map((faq, i) => (
              <details
                key={faq.q}
                className="group border-b border-white/15"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 md:py-7 [&::-webkit-details-marker]:hidden">
                  <h3 className="flex items-start gap-5 text-lg font-semibold leading-snug text-white md:text-2xl">
                    <span className="mt-1.5 font-mono text-xs font-normal text-white/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{faq.q}</span>
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-all duration-500 group-open:rotate-45 group-open:border-white group-open:bg-white group-open:text-black"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-3xl pb-7 pl-9 text-base leading-relaxed text-white/66 md:text-lg">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
