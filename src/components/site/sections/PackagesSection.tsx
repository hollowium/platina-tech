"use client";

import { PACKAGES, type Package } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { BBButton } from "@/components/site/ui/BBButton";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { Check, ArrowRight } from "lucide-react";

export function PackagesSection() {
  const goContact = useRoute((s) => s.goContact);

  return (
    <section className="bb-section" aria-labelledby="packages-heading">
      <div className="bb-container">
        <SectionHeading
          eyebrow="Packages"
          accentEyebrow
          title="Starting points, not cages."
          subtitle="Honest ranges so you know roughly what to expect. Real scope and price are quoted per engagement after a quick call — nothing is locked in here."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={i} onSelect={() => goContact()} />
          ))}
        </div>

        <p
          className="bb-text-caption mt-8"
          style={{
            color: "var(--bb-text-tertiary)",
            fontFamily: "var(--font-mono), ui-monospace, monospace",
            maxWidth: "70ch",
          }}
        >
          Prices are starting points in USD. Larger scopes (platform migrations, multi-service engagements, ongoing retainer work) are quoted separately. The "All IT" catch-all is scoped by the hour or by the project, whichever fits the work.
        </p>
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  index,
  onSelect,
}: {
  pkg: Package;
  index: number;
  onSelect: () => void;
}) {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className="bb-reveal h-full"
      style={{ transitionDelay: `${index * 70}ms` }}
    >
      <div
        className={`relative h-full flex flex-col rounded-[var(--radius-md)] p-6 md:p-7 transition-all duration-300 ${
          pkg.popular
            ? "border border-[var(--bb-accent)] bg-[var(--bb-bg-elevated)]"
            : "border border-[var(--bb-border)] bg-[var(--bb-bg-elevated)] hover:border-[var(--bb-border-strong)]"
        }`}
        style={{
          boxShadow: pkg.popular
            ? "0 0 0 1px var(--bb-accent), 0 8px 24px rgba(255, 201, 60, 0.08)"
            : "var(--shadow-card)",
        }}
      >
        {pkg.popular && (
          <span
            className="absolute -top-3 left-6 px-3 py-1 rounded-full bb-text-caption"
            style={{
              background: "var(--bb-accent)",
              color: "var(--bb-bg-base)",
              fontWeight: 600,
              letterSpacing: "0.12em",
              fontFamily: "var(--font-mono), ui-monospace, monospace",
              textTransform: "uppercase",
            }}
          >
            Most picked
          </span>
        )}

        <div className="flex items-start justify-between" style={{ gap: "0.75rem" }}>
          <div>
            <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
              {pkg.name}
            </h3>
            <p className="bb-text-small mt-1" style={{ color: "var(--bb-text-secondary)" }}>
              {pkg.tagline}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-baseline" style={{ gap: "0.4rem" }}>
          <span
            className="bb-text-h2"
            style={{
              color: pkg.popular ? "var(--bb-accent)" : "var(--bb-text-primary)",
              fontFamily: "var(--font-display), sans-serif",
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {pkg.priceFrom}
          </span>
          <span
            className="bb-text-caption"
            style={{
              color: "var(--bb-text-tertiary)",
              fontFamily: "var(--font-mono), ui-monospace, monospace",
            }}
          >
            from
          </span>
        </div>
        <p
          className="bb-text-caption mt-1"
          style={{
            color: "var(--bb-text-tertiary)",
            fontFamily: "var(--font-mono), ui-monospace, monospace",
          }}
        >
          {pkg.timeline}
        </p>

        <div
          className="mt-5 pt-5 border-t border-[var(--bb-border)]"
        >
          <p className="bb-text-caption mb-3" style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace", textTransform: "uppercase", letterSpacing: "0.14em" }}>
            Best for
          </p>
          <p className="bb-text-small" style={{ color: "var(--bb-text-secondary)", lineHeight: 1.55 }}>
            {pkg.best}
          </p>
        </div>

        <ul className="mt-5 flex flex-col flex-1" style={{ gap: "0.625rem" }}>
          {pkg.includes.map((item) => (
            <li key={item} className="flex items-start" style={{ gap: "0.5rem" }}>
              <span
                className="mt-1 shrink-0 flex items-center justify-center rounded-full"
                style={{
                  width: 16,
                  height: 16,
                  background: pkg.popular ? "var(--bb-accent)" : "var(--bb-accent-muted)",
                  border: pkg.popular ? "none" : "1px solid var(--bb-accent)",
                }}
                aria-hidden="true"
              >
                <Check
                  size={10}
                  color={pkg.popular ? "var(--bb-bg-base)" : "var(--bb-accent)"}
                  strokeWidth={3}
                />
              </span>
              <span className="bb-text-small" style={{ color: "var(--bb-text-secondary)" }}>
                {item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6 pt-5 border-t border-[var(--bb-border)]">
          <BBButton
            variant={pkg.popular ? "primary" : "secondary"}
            size="md"
            onClick={onSelect}
            magnetic={false}
            className="w-full"
          >
            Start with {pkg.name}
            <ArrowRight size={14} />
          </BBButton>
        </div>
      </div>
    </div>
  );
}
