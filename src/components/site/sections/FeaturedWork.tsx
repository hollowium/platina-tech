"use client";

import { CASE_STUDIES, FEATURED_CASE_STUDY_SLUGS } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { Badge } from "@/components/site/ui/Badge";
import { useReveal } from "@/hooks/site/use-reveal";
import { useCardTilt } from "@/hooks/site/use-card-tilt";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight } from "lucide-react";

const SERVICE_LABELS: Record<string, string> = {
  "website-design": "Website",
  "ai-chatbot": "Chatbot",
  "business-automation": "Automation",
  "blog-automation": "Blog Automation",
  "all-it-solutions": "All IT",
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
  const tiltRef = useCardTilt<HTMLDivElement>({ max: 5 });
  const goCaseStudy = useRoute((s) => s.goCaseStudy);

  return (
    <div ref={ref} className="bb-reveal h-full" style={{ transitionDelay: `${index * 80}ms` }}>
      <div
        ref={tiltRef}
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
        {/* Tinted hero band */}
        <div
          className="relative h-40 overflow-hidden border-b border-[var(--bb-border)]"
          style={{ background: `linear-gradient(135deg, ${cs.accentTint}22 0%, var(--bb-bg-elevated-2) 100%)` }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 400 160" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id={`fc-${cs.slug}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={cs.accentTint} stopOpacity="0.4" />
                <stop offset="100%" stopColor={cs.accentTint} stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="400" height="160" fill={`url(#fc-${cs.slug})`} />
            {/* Industry-coded abstract shape */}
            <g opacity="0.85">
              {cs.heroTheme === "local" && (
                <>
                  <circle cx="80" cy="80" r="34" fill="none" stroke={cs.accentTint} strokeWidth="1.5" opacity="0.6" />
                  <circle cx="80" cy="80" r="18" fill={cs.accentTint} opacity="0.3" />
                  <rect x="160" y="50" width="220" height="60" rx="8" fill="#1B1B1F" stroke="#2A2A2F" />
                  <rect x="175" y="65" width="120" height="6" rx="3" fill={cs.accentTint} opacity="0.8" />
                  <rect x="175" y="78" width="160" height="4" rx="2" fill="#3A3A42" />
                  <rect x="175" y="88" width="100" height="4" rx="2" fill="#3A3A42" />
                </>
              )}
              {cs.heroTheme === "saas" && (
                <>
                  {/* Node graph */}
                  {[[80, 60], [160, 50], [240, 70], [320, 55], [120, 110], [210, 120], [300, 110]].map(([cx, cy], i) => (
                    <g key={i}>
                      {i < 6 && i > 0 && (
                        <line x1={[80, 160, 240, 320, 120, 210][i - 1]} y1={[60, 50, 70, 55, 110, 120][i - 1]} x2={cx} y2={cy} stroke="#3A3A42" strokeWidth="1" />
                      )}
                      <circle cx={cx} cy={cy} r={i === 1 || i === 5 ? 7 : 5} fill={i === 1 || i === 5 ? cs.accentTint : "#A6A6AD"} opacity="0.8" />
                    </g>
                  ))}
                </>
              )}
              {cs.heroTheme === "dtc" && (
                <>
                  {[40, 120, 200, 280].map((x, i) => (
                    <g key={i}>
                      <rect x={x} y={40} width={70} height={80} rx="6" fill="#1B1B1F" stroke="#2A2A2F" />
                      <rect x={x + 8} y={50} width={54} height={36} rx="3" fill={cs.accentTint} opacity={0.25 + i * 0.15} />
                      <rect x={x + 8} y={92} width={40} height={4} rx="2" fill={cs.accentTint} opacity="0.7" />
                      <rect x={x + 8} y={102} width={54} height={3} rx="1.5" fill="#3A3A42" />
                      <rect x={x + 8} y={110} width={30} height={3} rx="1.5" fill="#3A3A42" />
                    </g>
                  ))}
                </>
              )}
            </g>
          </svg>
          <div className="absolute top-3 left-3 flex" style={{ gap: "0.4rem" }}>
            <Badge variant="accent">{SERVICE_LABELS[cs.serviceHero]}</Badge>
            <Badge variant="outline">{cs.duration}</Badge>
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
