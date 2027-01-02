"use client";

import { CASE_IMAGES, CASE_STUDIES, SERVICES, type CaseStudy } from "@/lib/site/content";
import { Badge } from "@/components/site/ui/Badge";
import { StatCallout } from "@/components/site/ui/StatCallout";
import { BBButton } from "@/components/site/ui/BBButton";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const SERVICE_TINTS: Record<string, string> = {
  "website-design": "#FFFFFF",
  "ai-chatbot": "#7DD3FC",
  "business-automation": "#3ECF8E",
  "blog-automation": "#FFD666",
  "all-it-solutions": "#FFFFFF",
};

export function WorkDetailPage({ slug }: { slug: string }) {
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  const go = useRoute((s) => s.go);
  const goCaseStudy = useRoute((s) => s.goCaseStudy);
  const goContact = useRoute((s) => s.goContact);

  if (!cs) {
    return (
      <section className="bb-section" style={{ paddingTop: "clamp(140px, 18vh, 200px)" }}>
        <div className="bb-container">
          <p className="bb-text-body">Case study not found.</p>
          <BBButton variant="secondary" size="md" onClick={() => go("work")} className="mt-4">
            <ArrowLeft size={14} /> Back to all work
          </BBButton>
        </div>
      </section>
    );
  }

  const heroService = SERVICES.find((s) => s.slug === cs.serviceHero)!;
  const tint = cs.accentTint;
  const otherServices = cs.servicesAlso
    .map((slug) => SERVICES.find((s) => s.slug === slug)!)
    .filter(Boolean);

  // Next case study (wrap around)
  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const nextCs = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-[var(--bb-border)]"
        style={{ paddingTop: "clamp(120px, 16vh, 180px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
      >
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{ background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${tint}18 0%, transparent 70%)` }}
        />
        <div className="bb-container relative">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              go("work");
            }}
            className="bb-link-arrow mb-8"
            style={{ color: "var(--bb-text-tertiary)" }}
          >
            <ArrowLeft size={14} />
            Back to all work
          </a>

          <div className="flex flex-wrap items-center" style={{ gap: "0.5rem" }}>
            <Badge variant="accent">{heroService.shortName}</Badge>
            <Badge variant="outline">{cs.duration}</Badge>
            {otherServices.map((s) => (
              <Badge key={s.slug} variant="outline">
                + {s.shortName}
              </Badge>
            ))}
          </div>

          <h1 className="bb-text-h1 mt-5" style={{ color: "var(--bb-text-primary)", maxWidth: "20ch" }}>
            {cs.projectType}
          </h1>
          <p className="bb-text-body-lg mt-4" style={{ color: "var(--bb-text-secondary)", maxWidth: "60ch" }}>
            <span style={{ color: "var(--bb-text-primary)", fontWeight: 500 }}>{cs.clientIndustry}</span>
            {" — "}
            {cs.previewResult}
          </p>
        </div>
      </section>

      {/* Narrative: challenge / approach / result */}
      <section className="bb-section">
        <div className="bb-container bb-container--narrow">
          <NarrativeBlock
            label="Challenge"
            body={cs.challenge}
          />
          <NarrativeBlock
            label="Approach"
            body={cs.approach}
          />
          <NarrativeBlock
            label="Result"
            body={cs.result}
          />

          {/* Pull quote */}
          <PullQuote cs={cs} />
        </div>
      </section>

      {/* Visuals */}
      <section className="bb-section--tight">
        <div className="bb-container">
          <h2 className="bb-eyebrow mb-6">Supporting visuals</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {cs.visuals.map((v, i) => (
              <VisualBlock key={i} caption={v.caption} kind={v.kind} tint={tint} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="bb-section bg-[var(--bb-bg-elevated)] border-y border-[var(--bb-border)]">
        <div className="bb-container">
          <h2 className="bb-eyebrow mb-8">Key metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cs.metrics.map((m, i) => (
              <MetricBlock key={i} metric={m} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA + next case study */}
      <section className="bb-section">
        <div className="bb-container">
          <div className="rounded-[var(--radius-lg)] border border-[var(--bb-border-strong)] bg-[var(--bb-bg-elevated)] p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between" style={{ gap: "1.5rem" }}>
            <div>
              <h2 className="bb-text-h2" style={{ color: "var(--bb-text-primary)" }}>
                Want results like these?
              </h2>
              <p className="bb-text-body-lg mt-3" style={{ color: "var(--bb-text-secondary)", maxWidth: "48ch" }}>
                Tell us what you are trying to fix. We will tell you honestly whether we can help.
              </p>
            </div>
            <BBButton variant="primary" size="lg" onClick={() => goContact()}>
              Start a Project
              <ArrowRight size={16} />
            </BBButton>
          </div>

          {/* Next case study */}
          <button
            type="button"
            onClick={() => goCaseStudy(nextCs.slug)}
            className="bb-card group mt-8 w-full p-6 md:p-8 flex items-center justify-between text-left transition-all"
            aria-label={`Read next case study: ${nextCs.clientIndustry}`}
          >
            <div>
              <p className="bb-eyebrow mb-2">Next case study</p>
              <p className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
                {nextCs.clientIndustry}
              </p>
              <p className="bb-text-small mt-1" style={{ color: "var(--bb-text-secondary)" }}>
                {nextCs.projectType}
              </p>
            </div>
            <ArrowUpRight size={24} className="text-[var(--bb-text-tertiary)] group-hover:text-[var(--bb-accent)] transition-colors" />
          </button>
        </div>
      </section>
    </>
  );
}

function NarrativeBlock({ label, body }: { label: string; body: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bb-reveal mb-10 last:mb-0">
      <h2
        className="bb-text-h3"
        style={{ color: "var(--bb-accent)", marginBottom: "1rem" }}
      >
        {label}
      </h2>
      <p
        className="bb-text-body-lg"
        style={{ color: "var(--bb-text-secondary)", lineHeight: 1.75, maxWidth: "62ch" }}
      >
        {body}
      </p>
    </div>
  );
}

function PullQuote({ cs }: { cs: CaseStudy }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal mt-12 pl-6 border-l-2"
      style={{ borderColor: "var(--bb-accent)" }}
    >
      <p
        className="bb-text-h3"
        style={{ color: "var(--bb-text-primary)", fontStyle: "normal", lineHeight: 1.4, maxWidth: "44ch" }}
      >
        &ldquo;{cs.pullQuote.text}&rdquo;
      </p>
      <p
        className="bb-text-caption mt-4"
        style={{
          color: "var(--bb-text-tertiary)",
          fontFamily: "var(--font-mono), ui-monospace, monospace",
          textTransform: "uppercase",
          letterSpacing: "0.14em",
        }}
      >
        — {cs.pullQuote.attribution}
      </p>
    </div>
  );
}

const KIND_IMAGES: Record<"wireframe" | "flow" | "network" | "feed", string> = {
  wireframe: "/images/case-fitness.jpg",
  flow: "/images/svc-automation.jpg",
  network: "/images/svc-ai.jpg",
  feed: "/images/case-skincare.jpg",
};

function VisualBlock({
  caption,
  kind,
  index,
}: {
  caption: string;
  kind: "wireframe" | "flow" | "network" | "feed";
  tint: string;
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bb-reveal" style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated-2)] shadow-[var(--shadow-card)]">
        <img
          src={KIND_IMAGES[kind] ?? CASE_IMAGES["boutique-fitness-website"]}
          alt={caption}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <p
        className="bb-text-caption mt-3"
        style={{ color: "var(--bb-text-tertiary)", fontFamily: "var(--font-mono), ui-monospace, monospace" }}
      >
        {caption}
      </p>
    </div>
  );
}

function MetricBlock({
  metric,
  index,
}: {
  metric: { value: number; suffix: string; label: string };
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal flex flex-col p-7 rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-base)]"
      style={{ transitionDelay: `${index * 80}ms`, gap: "0.75rem" }}
    >
      <StatCallout
        value={metric.value}
        suffix={metric.suffix}
        label={metric.label}
        size="lg"
        displayOnly
        displayValue={String(metric.value)}
      />
    </div>
  );
}
