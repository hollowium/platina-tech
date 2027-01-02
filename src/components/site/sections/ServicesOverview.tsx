"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/site/content";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight, Plus } from "lucide-react";

export function ServicesOverview() {
  const [openSlug, setOpenSlug] = useState<string>(SERVICES[0].slug);
  const go = useRoute((s) => s.go);
  const headerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="services"
      aria-labelledby="services-overview-heading"
      className="relative bg-black py-24 md:py-36"
    >
      <div className="container-x">
        <div ref={headerRef} className="bb-reveal mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-white">01</span>
              <span aria-hidden="true" className="h-px w-8 bg-white/30" />
              Services
            </p>
            <h2
              id="services-overview-heading"
              className="display text-[clamp(2.75rem,8vw,7.5rem)] text-white"
            >
              What we build
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-white/66 lg:col-span-4 lg:justify-self-end">
            Five core capabilities — scoped in writing before code, delivered in weekly slices, and supported for three months after launch.
          </p>
        </div>

        {/* Vygron signature numbered accordion */}
        <ul className="border-t border-white/15">
          {SERVICES.map((service) => {
            const isOpen = openSlug === service.slug;
            const panelId = `${service.slug}-panel`;

            return (
              <li key={service.slug} id={service.slug} className="border-b border-white/15">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenSlug(isOpen ? "" : service.slug)}
                    className="group grid w-full grid-cols-[2.75rem_1fr_auto] items-center gap-4 py-7 text-left md:grid-cols-[5.5rem_1fr_1fr_auto] md:py-9"
                  >
                    <span
                      className={`font-mono text-sm transition-colors ${
                        isOpen ? "text-white" : "text-white/40 group-hover:text-white/70"
                      }`}
                    >
                      0{service.order}
                    </span>
                    <span
                      className={`display text-[clamp(1.6rem,3.8vw,3.75rem)] transition-all duration-500 ${
                        isOpen
                          ? "text-white md:translate-x-2"
                          : "text-white/65 group-hover:text-white md:group-hover:translate-x-2"
                      }`}
                    >
                      {service.name}
                    </span>
                    <span className="hidden text-sm leading-relaxed text-white/55 md:block md:pr-6">
                      {service.tagline}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-500 md:h-12 md:w-12 ${
                        isOpen
                          ? "rotate-45 border-white bg-white text-black"
                          : "border-white/30 text-white group-hover:border-white"
                      }`}
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="grid gap-8 pb-10 pt-2 md:grid-cols-[5.5rem_1fr_1fr] md:gap-4"
                >
                  <div className="hidden md:block" />
                  <div className="space-y-5 md:pr-8">
                    <p className="text-base leading-relaxed text-white/75 md:text-lg">
                      {service.cardBody}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                      Outcome — {service.outcome}
                    </p>
                  </div>
                  <div className="flex flex-col justify-between gap-6">
                    <ul className="space-y-2.5">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-white/66"
                        >
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => go("services", { anchor: service.slug })}
                      className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                    >
                      Explore {service.shortName}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
