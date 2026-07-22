"use client";

import { SERVICES } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { AbstractVisual } from "@/components/site/ui/AbstractVisual";
import { useReveal } from "@/hooks/site/use-reveal";
import { useCardTilt } from "@/hooks/site/use-card-tilt";
import { useSpotlight } from "@/hooks/site/use-spotlight";
import { useRoute } from "@/lib/site/store";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const SERVICE_TINTS: Record<string, string> = {
  "website-design": "#FFC93C",
  "ai-chatbot": "#7DD3FC",
  "business-automation": "#3ECF8E",
  "blog-automation": "#FFD666",
  "all-it-solutions": "#FFC93C",
};

export function ServicesOverview() {
  const go = useRoute((s) => s.go);
  const named = SERVICES.filter((s) => !s.isCatchAll);
  const catchAll = SERVICES.find((s) => s.isCatchAll);

  return (
    <section className="bb-section" aria-labelledby="services-overview-heading">
      <div className="bb-container">
        <SectionHeading
          eyebrow="What we do"
          accentEyebrow
          title="Software, end to end."
          subtitle="Four named services, plus everything else. We scope it, build it, ship it, and support it for three months."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
          {named.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={i}
              onClick={() => go("services", { anchor: service.slug })}
            />
          ))}
        </div>

        {catchAll && (
          <div className="mt-6" style={{ marginTop: "1.5rem" }}>
            <CatchAllCard
              service={catchAll}
              index={named.length}
              onClick={() => go("services", { anchor: catchAll.slug })}
            />
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  onClick,
}: {
  service: (typeof SERVICES)[number];
  index: number;
  onClick: () => void;
}) {
  const ref = useReveal<HTMLDivElement>();
  const tiltRef = useCardTilt<HTMLDivElement>({ max: 4 });
  const spotlightRef = useSpotlight<HTMLDivElement>({
    color: `${SERVICE_TINTS[service.slug]}14`,
  });

  return (
    <div
      ref={ref}
      className="bb-reveal"
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div
        ref={tiltRef}
        className="bb-card group relative h-full overflow-hidden cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        }}
        tabIndex={0}
        role="link"
        aria-label={`Learn more about ${service.name}`}
      >
        {/* Spotlight layer (cursor-following) — sits above card bg, below content */}
        <div
          ref={spotlightRef}
          className="bb-spotlight absolute inset-0 rounded-[var(--radius-md)]"
          aria-hidden="true"
        />
        {/* Tinted glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${SERVICE_TINTS[service.slug]}22 0%, transparent 60%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative flex items-start justify-between" style={{ gap: "1rem" }}>
          <div
            className="flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated-2)]"
            style={{ width: 44, height: 44 }}
            aria-hidden="true"
          >
            <ServiceIcon slug={service.slug} tint={SERVICE_TINTS[service.slug]} />
          </div>
          <span
            className="bb-text-caption"
            style={{
              fontFamily: "var(--font-mono), ui-monospace, monospace",
              color: "var(--bb-text-tertiary)",
            }}
          >
            0{service.order}
          </span>
        </div>

        <h3 className="bb-text-h3 mt-5" style={{ color: "var(--bb-text-primary)" }}>
          {service.cardHeadline}
        </h3>
        <p className="bb-text-body mt-3" style={{ color: "var(--bb-text-secondary)" }}>
          {service.cardBody}
        </p>

        <div className="mt-6 flex items-center justify-between">
          <span className="bb-link-arrow">
            Learn more
            <ArrowRight size={14} />
          </span>
          <span
            className="bb-text-caption"
            style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            {service.shortName}
          </span>
        </div>

        {/* Abstract visual peek at the bottom */}
        <div className="mt-6 -mx-6 -mb-6 md:-mx-7 md:-mb-7 overflow-hidden border-t border-[var(--bb-border)] opacity-70 group-hover:opacity-100 transition-opacity duration-300">
          <AbstractVisual kind={service.visualTheme} tint={SERVICE_TINTS[service.slug]} label={`${service.name} abstract visual`} className="rounded-none border-0" />
        </div>
      </div>
    </div>
  );
}

function CatchAllCard({
  service,
  index,
  onClick,
}: {
  service: (typeof SERVICES)[number];
  index: number;
  onClick: () => void;
}) {
  const ref = useReveal<HTMLDivElement>();
  const tiltRef = useCardTilt<HTMLDivElement>({ max: 2 });

  return (
    <div ref={ref} className="bb-reveal" style={{ transitionDelay: `${index * 70}ms` }}>
      <div
        ref={tiltRef}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        }}
        tabIndex={0}
        role="link"
        aria-label={`Learn more about ${service.name}`}
        className="bb-card group relative overflow-hidden cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Accent left rail to mark the catch-all as different */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1"
          style={{ background: "var(--bb-accent)" }}
          aria-hidden="true"
        />
        <div className="grid md:grid-cols-[1.2fr_1fr]">
          <div className="p-6 md:p-8 flex flex-col" style={{ gap: "1rem" }}>
            <div className="flex items-center" style={{ gap: "0.75rem" }}>
              <span
                className="bb-eyebrow bb-eyebrow--accent"
                style={{
                  fontFamily: "var(--font-mono), ui-monospace, monospace",
                }}
              >
                + And everything else
              </span>
            </div>
            <h3 className="bb-text-h3" style={{ color: "var(--bb-text-primary)" }}>
              {service.cardHeadline}
            </h3>
            <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)", maxWidth: "52ch" }}>
              {service.cardBody}
            </p>
            <div className="mt-auto pt-4">
              <span className="bb-link-arrow">
                See what fits
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
          <div className="relative min-h-[180px] border-t md:border-t-0 md:border-l border-[var(--bb-border)]">
            <AbstractVisual kind={service.visualTheme} tint={SERVICE_TINTS[service.slug]} label={`${service.name} abstract visual`} className="absolute inset-0 rounded-none border-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceIcon({ slug, tint }: { slug: string; tint: string }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: tint, strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (slug) {
    case "website-design":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M3 8 H21" />
          <circle cx="6" cy="6" r="0.6" fill={tint} />
          <circle cx="8" cy="6" r="0.6" fill={tint} />
        </svg>
      );
    case "ai-chatbot":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
          <circle cx="9" cy="11" r="0.8" fill={tint} />
          <circle cx="13" cy="11" r="0.8" fill={tint} />
          <circle cx="17" cy="11" r="0.8" fill={tint} />
        </svg>
      );
    case "business-automation":
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M7.5 7.5 L11 16" />
          <path d="M16.5 7.5 L13 16" />
          <path d="M8.5 6 H15.5" />
        </svg>
      );
    case "blog-automation":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "all-it-solutions":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <circle cx="6.5" cy="6.5" r="1.2" fill={tint} />
          <circle cx="17.5" cy="17.5" r="1.2" fill={tint} />
        </svg>
      );
    default:
      return null;
  }
}
