"use client";

import { CASE_IMAGES, CASE_STUDIES, FEATURED_CASE_STUDY_SLUGS } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { Badge } from "@/components/site/ui/Badge";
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

  return (
    <section className="bb-section" aria-labelledby="featured-work-heading">
      <div className="bb-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between" style={{ gap: "1.5rem" }}>
          <SectionHeading
            eyebrow="Featured work"
            accentEyebrow
            title="A few representative engagements."
            subtitle="Clients are described by role and industry, not by name. Numbers are illustrative — the shape of the work, not an audited report."
          />
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              useRoute.getState().go("work");
            }}
            className="bb-link-arrow shrink-0"
          >
            View all case studies
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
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
    <div ref={ref} className="bb-reveal h-full" style={{ transitionDelay: `${index * 80}ms` }}>
      <div
        className="bb-card group h-full overflow-hidden cursor-pointer flex flex-col"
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
      >
        {/* Photo band */}
        <div className="relative h-44 overflow-hidden border-b border-[var(--bb-border)] bg-[var(--bb-bg-elevated-2)]">
          <img
            src={CASE_IMAGES[cs.slug] ?? "/images/svc-custom.jpg"}
            alt={cs.clientIndustry}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex" style={{ gap: "0.4rem" }}>
            <Badge variant="accent">{SERVICE_LABELS[cs.serviceHero]}</Badge>
            <Badge variant="outline" className="bg-[var(--bb-bg-elevated)]/90 backdrop-blur-sm">
              {cs.duration}
            </Badge>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1" style={{ gap: "0.75rem" }}>
          <p className="bb-text-caption" style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace" }}>
            {cs.clientIndustry}
          </p>
          <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
            {cs.projectType}
          </h3>
          <p className="bb-text-small flex-1" style={{ color: "var(--bb-text-secondary)" }}>
            {cs.previewResult}
          </p>
          <span className="bb-link-arrow mt-2">
            Read case study
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
