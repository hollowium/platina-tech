"use client";

import { CASE_IMAGES, CASE_STUDIES, FEATURED_CASE_STUDY_SLUGS } from "@/lib/site/content";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight } from "lucide-react";

const SERVICE_LABELS: Record<string, string> = {
  "website-design": "Management Software",
  "ai-chatbot": "AI Solutions",
  "business-automation": "Automation",
  "blog-automation": "Custom Software",
  "all-it-solutions": "Hardware",
};

export function FeaturedWork() {
  const featured = FEATURED_CASE_STUDY_SLUGS.map((slug) =>
    CASE_STUDIES.find((c) => c.slug === slug)!
  ).filter(Boolean);
  const go = useRoute((s) => s.go);
  const headerRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="work"
      aria-labelledby="featured-work-heading"
      className="relative border-t border-white/15 bg-black py-24 md:py-36"
    >
      <div className="container-x">
        <div
          ref={headerRef}
          className="bb-reveal mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-white">02</span>
              <span aria-hidden="true" className="h-px w-8 bg-white/30" />
              Selected Work
            </p>
            <h2
              id="featured-work-heading"
              className="display text-[clamp(2.75rem,8vw,7.5rem)] text-white"
            >
              Case studies
            </h2>
          </div>

          <button
            type="button"
            onClick={() => go("work")}
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            View all work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Hairline 1px grid of featured builds */}
        <div className="grid gap-px border border-white/15 bg-white/15 lg:grid-cols-3">
          {featured.map((cs, i) => (
            <FeaturedCard key={cs.slug} cs={cs} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({
  cs,
  index,
}: {
  cs: (typeof CASE_STUDIES)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  const goCaseStudy = useRoute((s) => s.goCaseStudy);

  return (
    <div
      ref={ref}
      className="bb-reveal flex h-full flex-col bg-black transition-colors duration-500 hover:bg-[#080808]"
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div
        onClick={() => goCaseStudy(cs.slug)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            goCaseStudy(cs.slug);
          }
        }}
        tabIndex={0}
        role="link"
        aria-label={`Read case study: ${cs.clientIndustry}`}
        className="group flex h-full cursor-pointer flex-col"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/15 bg-[#0a0a0a]">
          <img
            src={CASE_IMAGES[cs.slug] ?? "/images/svc-custom.jpg"}
            alt={cs.clientIndustry}
            className="h-full w-full object-cover grayscale contrast-110 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur">
            {SERVICE_LABELS[cs.serviceHero]}
          </span>
          <span className="absolute right-5 top-5 font-mono text-xs text-white/75">
            {cs.duration}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-7 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/45">
            0{index + 1} · {cs.clientIndustry}
          </p>
          <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-white">
            {cs.projectType}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-white/66">
            {cs.previewResult}
          </p>

          <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              Read case study
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
