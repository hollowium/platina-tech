"use client";

import { useState, useMemo } from "react";
import { CASE_STUDIES, SERVICES, type ServiceSlug } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { Badge } from "@/components/site/ui/Badge";
import { useReveal } from "@/hooks/site/use-reveal";
import { useCardTilt } from "@/hooks/site/use-card-tilt";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight } from "lucide-react";

const SERVICE_LABELS: Record<ServiceSlug, string> = {
  "website-design": "Websites",
  "ai-chatbot": "Chatbots",
  "business-automation": "Automations",
  "blog-automation": "Blog Automation",
  "all-it-solutions": "All IT",
};

type Filter = "all" | ServiceSlug;

export function WorkPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return CASE_STUDIES;
    return CASE_STUDIES.filter(
      (cs) => cs.serviceHero === filter || cs.servicesAlso.includes(filter)
    );
  }, [filter]);

  return (
    <>
      <section
        className="relative overflow-hidden border-b border-[var(--bb-border)]"
        style={{ paddingTop: "clamp(120px, 16vh, 180px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
      >
        <div className="absolute inset-0 bb-hex-grid" aria-hidden="true" style={{ opacity: 0.5 }} />
        <div className="bb-container relative">
          <SectionHeading
            eyebrow="Work"
            accentEyebrow
            title="Case studies, grounded."
            subtitle="A few representative engagements. Clients are described by role and industry, not by name. Numbers are illustrative, not audited."
          />
        </div>
      </section>

      <section className="bb-section">
        <div className="bb-container">
          {/* Filter bar — only show services that actually have case studies */}
          <div className="flex flex-wrap items-center" style={{ gap: "0.5rem", marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
            <FilterPill active={filter === "all"} onClick={() => setFilter("all")} label="All work" />
            {SERVICES.filter((s) => !s.isCatchAll).map((s) => (
              <FilterPill
                key={s.slug}
                active={filter === s.slug}
                onClick={() => setFilter(s.slug)}
                label={SERVICE_LABELS[s.slug]}
              />
            ))}
            <span
              className="ml-auto bb-text-caption"
              style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace" }}
            >
              {filtered.length} {filtered.length === 1 ? "study" : "studies"}
            </span>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-[var(--radius-md)] border border-dashed border-[var(--bb-border-strong)] p-12 text-center">
              <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
                No case studies in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.map((cs, i) => (
                <CaseCard key={cs.slug} cs={cs} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function FilterPill({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full bb-text-small transition-colors border ${
        active
          ? "bg-[var(--bb-accent)] text-[var(--bb-bg-base)] border-[var(--bb-accent)]"
          : "bg-transparent text-[var(--bb-text-secondary)] border-[var(--bb-border-strong)] hover:text-[var(--bb-text-primary)] hover:border-[var(--bb-text-tertiary)]"
      }`}
      style={{ fontWeight: 500 }}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

function CaseCard({ cs, index }: { cs: (typeof CASE_STUDIES)[number]; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  const tiltRef = useCardTilt<HTMLDivElement>({ max: 4 });
  const goCaseStudy = useRoute((s) => s.goCaseStudy);

  return (
    <div ref={ref} className="bb-reveal h-full" style={{ transitionDelay: `${index * 70}ms` }}>
      <div
        ref={tiltRef}
        className="bb-card group h-full overflow-hidden cursor-pointer flex flex-col md:flex-row"
        onClick={() => goCaseStudy(cs.slug)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            goCaseStudy(cs.slug);
          }
        }}
        tabIndex={0}
        role="link"
        aria-label={`Read case study: ${cs.clientIndustry} — ${cs.projectType}`}
      >
        {/* Visual band */}
        <div
          className="relative md:w-2/5 overflow-hidden border-b md:border-b-0 md:border-r border-[var(--bb-border)] flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${cs.accentTint}22 0%, var(--bb-bg-elevated-2) 100%)`,
            minHeight: 180,
          }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 300 240" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id={`wc-${cs.slug}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={cs.accentTint} stopOpacity="0.35" />
                <stop offset="100%" stopColor={cs.accentTint} stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="300" height="240" fill={`url(#wc-${cs.slug})`} />
            <g opacity="0.9">
              {/* Theme-specific abstract */}
              {cs.heroTheme === "local" && (
                <>
                  <circle cx="80" cy="100" r="36" fill="none" stroke={cs.accentTint} strokeWidth="1.5" opacity="0.6" />
                  <circle cx="80" cy="100" r="18" fill={cs.accentTint} opacity="0.3" />
                  <rect x="150" y="60" width="120" height="80" rx="8" fill="#1B1B1F" stroke="#2A2A2F" />
                  <rect x="162" y="74" width="80" height="6" rx="3" fill={cs.accentTint} opacity="0.8" />
                  <rect x="162" y="88" width="96" height="4" rx="2" fill="#3A3A42" />
                  <rect x="162" y="100" width="70" height="4" rx="2" fill="#3A3A42" />
                  <rect x="162" y="120" width="40" height="10" rx="3" fill={cs.accentTint} opacity="0.6" />
                </>
              )}
              {cs.heroTheme === "saas" && (
                <>
                  {[[60, 80], [130, 60], [200, 90], [260, 70], [100, 150], [180, 160], [250, 150]].map(([cx, cy], i) => (
                    <g key={i}>
                      {i > 0 && i < 7 && (
                        <line
                          x1={[60, 130, 200, 260, 100, 180][i - 1]}
                          y1={[80, 60, 90, 70, 150, 160][i - 1]}
                          x2={cx}
                          y2={cy}
                          stroke="#3A3A42"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={i === 1 || i === 5 ? 8 : 5}
                        fill={i === 1 || i === 5 ? cs.accentTint : "#A6A6AD"}
                        opacity="0.85"
                      />
                    </g>
                  ))}
                </>
              )}
              {cs.heroTheme === "dtc" && (
                <>
                  {[40, 110, 180].map((x, i) => (
                    <g key={i}>
                      <rect x={x} y={50} width={70} height={140} rx="6" fill="#1B1B1F" stroke="#2A2A2F" />
                      <rect x={x + 8} y={60} width={54} height={70} rx="3" fill={cs.accentTint} opacity={0.25 + i * 0.18} />
                      <rect x={x + 8} y={140} width={40} height={5} rx="2" fill={cs.accentTint} opacity="0.7" />
                      <rect x={x + 8} y={152} width={54} height={3} rx="1.5" fill="#3A3A42" />
                      <rect x={x + 8} y={162} width={30} height={3} rx="1.5" fill="#3A3A42" />
                      <rect x={x + 8} y={175} width={20} height="10" rx="3" fill={cs.accentTint} opacity="0.5" />
                    </g>
                  ))}
                </>
              )}
            </g>
          </svg>
        </div>

        {/* Content */}
        <div className="p-6 md:p-7 flex flex-col flex-1" style={{ gap: "0.75rem" }}>
          <div className="flex flex-wrap items-center" style={{ gap: "0.4rem" }}>
            <Badge variant="accent">{SERVICE_LABELS[cs.serviceHero]}</Badge>
            <Badge variant="outline">{cs.duration}</Badge>
          </div>
          <p className="bb-text-caption" style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace" }}>
            {cs.clientIndustry}
          </p>
          <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
            {cs.projectType}
          </h3>
          <p className="bb-text-body flex-1" style={{ color: "var(--bb-text-secondary)" }}>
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
