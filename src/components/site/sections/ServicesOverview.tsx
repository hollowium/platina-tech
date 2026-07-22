"use client";

import { SERVICES } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight } from "lucide-react";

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

        <div
          className="grid gap-px bg-[var(--bb-border)] border border-[var(--bb-border)] rounded-[var(--radius-lg)] overflow-hidden"
          style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}
        >
          <div className="grid md:grid-cols-2 gap-px bg-[var(--bb-border)]">
            {named.map((service, i) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={i}
                onClick={() => go("services", { anchor: service.slug })}
              />
            ))}
          </div>
        </div>

        {catchAll && (
          <div style={{ marginTop: "1rem" }}>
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
  const ref = useReveal<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={`Learn more about ${service.name}`}
      className="bb-reveal group relative w-full text-left bg-[var(--bb-bg-elevated)] hover:bg-[var(--bb-bg-elevated-2)] transition-colors duration-300 p-7 md:p-9"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      {/* Top row: number + arrow */}
      <div className="flex items-start justify-between">
        <span
          className="bb-text-mono"
          style={{
            fontSize: "0.75rem",
            color: "var(--bb-text-tertiary)",
            letterSpacing: "0.18em",
            fontWeight: 500,
          }}
        >
          0{service.order}
        </span>
        <span
          className="text-[var(--bb-text-tertiary)] group-hover:text-[var(--bb-accent)] transition-all duration-300"
          style={{
            transform: "translate(0, 0)",
          }}
        >
          <ArrowUpRight
            size={18}
            style={{
              transform: "translate(0, 0)",
              transition: "transform 300ms var(--ease-confident)",
            }}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>

      {/* Big headline */}
      <h3
        className="bb-text-h3 mt-8"
        style={{ color: "var(--bb-text-primary)", transition: "color 300ms var(--ease-confident)" }}
      >
        {service.name}
      </h3>

      {/* Body */}
      <p
        className="bb-text-body mt-3"
        style={{ color: "var(--bb-text-secondary)", maxWidth: "42ch" }}
      >
        {service.cardBody}
      </p>

      {/* Bottom tag */}
      <div className="mt-8 pt-5 border-t border-[var(--bb-border)]">
        <span
          className="bb-text-caption"
          style={{
            color: "var(--bb-text-tertiary)",
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          {service.shortName}
        </span>
      </div>
    </button>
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
  const ref = useReveal<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={`Learn more about ${service.name}`}
      className="bb-reveal group relative w-full text-left overflow-hidden"
      style={{
        transitionDelay: `${index * 60}ms`,
        background: "linear-gradient(135deg, var(--bb-bg-elevated) 0%, var(--bb-bg-base) 100%)",
        border: "1px solid var(--bb-border)",
        borderRadius: "var(--radius-lg)",
      }}
    >
      {/* Accent left rail */}
      <span
        className="absolute left-0 top-0 bottom-0"
        style={{ width: 3, background: "var(--bb-accent)" }}
        aria-hidden="true"
      />
      <div className="grid md:grid-cols-[1.3fr_1fr] gap-0">
        <div className="p-7 md:p-9 flex flex-col" style={{ gap: "1rem" }}>
          <span
            className="bb-eyebrow bb-eyebrow--accent"
            style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
          >
            + And everything else
          </span>
          <h3 className="bb-text-h3" style={{ color: "var(--bb-text-primary)" }}>
            {service.cardHeadline}
          </h3>
          <p
            className="bb-text-body"
            style={{ color: "var(--bb-text-secondary)", maxWidth: "52ch" }}
          >
            {service.cardBody}
          </p>
          <div className="mt-auto pt-4">
            <span className="bb-link-arrow">
              See what fits
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
        <div className="relative min-h-[140px] border-t md:border-t-0 md:border-l border-[var(--bb-border)] flex items-center justify-center p-6">
          <CatchAllVisual />
        </div>
      </div>
    </button>
  );
}

function CatchAllVisual() {
  // A restrained grid of capability tags — monospace, faded, with a few
  // accent dots. Ties to "all IT" without being busy.
  const tags = [
    "API", "CI/CD", "DB", "AUTH",
    "WEBHOOK", "QUEUE", "CRON", "CACHE",
    "MAIL", "SYNC", "PIPE", "DNS",
  ];
  return (
    <div className="grid grid-cols-4 gap-2 w-full max-w-xs">
      {tags.map((t, i) => (
        <span
          key={t}
          className="bb-text-mono flex items-center justify-center rounded-[var(--radius-sm)] border py-2"
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.06em",
            color: i % 5 === 0 ? "var(--bb-accent)" : "var(--bb-text-tertiary)",
            borderColor: i % 5 === 0 ? "var(--bb-accent)" : "var(--bb-border)",
            background: i % 5 === 0 ? "rgba(255,201,60,0.06)" : "transparent",
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}
