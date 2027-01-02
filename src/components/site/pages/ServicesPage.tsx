"use client";

import { useEffect, useState } from "react";
import { SERVICE_IMAGES, SERVICES } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { BBButton } from "@/components/site/ui/BBButton";
import { Badge } from "@/components/site/ui/Badge";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { Check, ArrowRight } from "lucide-react";

const SERVICE_TINTS: Record<string, string> = {
  "website-design": "#FFFFFF",
  "ai-chatbot": "#7DD3FC",
  "business-automation": "#3ECF8E",
  "blog-automation": "#FFD666",
  "all-it-solutions": "#FFFFFF",
};

export function ServicesPage() {
  const [activeSlug, setActiveSlug] = useState<string>(SERVICES[0].slug);
  const anchor = useRoute((s) => s.anchor);

  // On mount, if there's an anchor, scroll to it.
  useEffect(() => {
    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [anchor]);

  // Scroll-spy to highlight active section in the sticky nav.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    SERVICES.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const goService = (slug: string) => {
    const el = document.getElementById(slug);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Page header */}
      <section
        className="relative overflow-hidden border-b border-[var(--bb-border)]"
        style={{ paddingTop: "clamp(120px, 16vh, 180px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
      >
        <div className="absolute inset-0 bb-hex-grid" aria-hidden="true" style={{ opacity: 0.5 }} />
        <div className="bb-container relative">
          <SectionHeading
            eyebrow="Services"
            accentEyebrow
            title="Software, end to end."
            subtitle="Four named services, plus everything else. Each engagement starts with a written scope and ships with three months of post-launch support."
          />
        </div>
      </section>

      {/* Sticky in-page anchor nav (desktop) */}
      <div className="sticky top-[72px] z-30 border-b border-[var(--bb-border)] bg-[var(--bb-bg-base)]/85 backdrop-blur-md">
        <div className="bb-container bb-container--wide">
          <nav className="hidden md:flex items-center overflow-x-auto" aria-label="Services sections" style={{ gap: "0.25rem", padding: "0.75rem 0" }}>
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  goService(s.slug);
                }}
                className={`shrink-0 px-3 py-2 rounded-[var(--radius-sm)] bb-text-small transition-colors ${
                  activeSlug === s.slug
                    ? "text-[var(--bb-bg-base)] bg-[var(--bb-accent)]"
                    : "text-[var(--bb-text-secondary)] hover:text-[var(--bb-text-primary)] hover:bg-[var(--bb-bg-elevated)]"
                }`}
                style={{ fontWeight: 500 }}
              >
                <span className="bb-text-mono" style={{ opacity: 0.7, marginRight: "0.5rem" }}>0{s.order}</span>
                {s.shortName}
              </a>
            ))}
          </nav>
          {/* Mobile: pill select-style scroller */}
          <nav className="md:hidden flex items-center overflow-x-auto py-3" aria-label="Services sections" style={{ gap: "0.5rem", WebkitOverflowScrolling: "touch" }}>
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  goService(s.slug);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-full bb-text-small transition-colors ${
                  activeSlug === s.slug
                    ? "text-[var(--bb-bg-base)] bg-[var(--bb-accent)]"
                    : "text-[var(--bb-text-secondary)] bg-[var(--bb-bg-elevated)] border border-[var(--bb-border)]"
                }`}
                style={{ fontWeight: 500 }}
              >
                {s.shortName}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Service sections */}
      {SERVICES.map((service, i) => (
        <ServiceSection key={service.slug} service={service} index={i} />
      ))}

      <CTASection />
    </>
  );
}

function ServiceSection({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  const isReversed = index % 2 === 1;
  const tint = SERVICE_TINTS[service.slug];
  const goContact = useRoute((s) => s.goContact);

  return (
    <section
      id={service.slug}
      className="bb-section scroll-mt-32"
      aria-labelledby={`${service.slug}-heading`}
    >
      <div className="bb-container">
        <div
          ref={ref}
          className="bb-reveal grid gap-10 md:gap-16 md:grid-cols-2 md:items-center"
          style={{ gridTemplateAreas: isReversed ? '"visual content"' : '"content visual"' }}
        >
          {/* Content */}
          <div style={{ gridArea: "content" }} className="flex flex-col" >
            <div className="flex items-center" style={{ gap: "0.75rem" }}>
              <Badge variant="accent">0{service.order}</Badge>
              <Badge variant="outline">{service.shortName}</Badge>
            </div>
            <h2
              id={`${service.slug}-heading`}
              className="bb-text-h1 mt-5"
              style={{ color: "var(--bb-text-primary)" }}
            >
              {service.name}
            </h2>
            <p className="bb-text-body-lg mt-4" style={{ color: "var(--bb-text-secondary)", maxWidth: "52ch" }}>
              {service.intro}
            </p>

            <div className="mt-7 flex flex-col" style={{ gap: "0.625rem" }}>
              <h3 className="bb-eyebrow">What's included</h3>
              <ul className="flex flex-col" style={{ gap: "0.625rem" }}>
                {service.included.map((item) => (
                  <li key={item} className="flex items-start" style={{ gap: "0.625rem" }}>
                    <span
                      className="mt-1 shrink-0 flex items-center justify-center rounded-full"
                      style={{
                        width: 18,
                        height: 18,
                        background: "var(--bb-accent-muted)",
                        border: "1px solid var(--bb-accent)",
                      }}
                      aria-hidden="true"
                    >
                      <Check size={11} color="var(--bb-accent)" strokeWidth={3} />
                    </span>
                    <span className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--bb-border)] flex flex-col sm:flex-row sm:items-center justify-between" style={{ gap: "1rem" }}>
              <p className="bb-text-small" style={{ color: "var(--bb-text-tertiary)" }}>
                <span className="bb-eyebrow" style={{ display: "block", marginBottom: "0.25rem" }}>Outcome</span>
                <span style={{ color: "var(--bb-text-primary)", fontWeight: 500 }}>{service.outcome}</span>
              </p>
              <BBButton
                variant="secondary"
                size="md"
                onClick={() => goContact()}
                className="shrink-0"
              >
                Talk to us about {service.shortName}
                <ArrowRight size={14} />
              </BBButton>
            </div>
          </div>

          {/* Photo */}
          <div style={{ gridArea: "visual" }}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated-2)] shadow-[var(--shadow-card)]">
              <img
                src={SERVICE_IMAGES[service.slug]}
                alt={service.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bb-section--tight border-t border-[var(--bb-border)] bg-[var(--bb-bg-elevated)]">
      <div className="bb-container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between" style={{ gap: "1.5rem" }}>
          <div>
            <h2 className="bb-text-h2" style={{ color: "var(--bb-text-primary)" }}>
              Not sure which one you need?
            </h2>
            <p className="bb-text-body-lg mt-3" style={{ color: "var(--bb-text-secondary)", maxWidth: "52ch" }}>
              Tell us what is broken or slow. We will point you at the right service — or tell you honestly if none of them are the fit.
            </p>
          </div>
          <BBButton variant="primary" size="lg" to="contact">
            Start a Project
            <ArrowRight size={16} />
          </BBButton>
        </div>
      </div>
    </section>
  );
}
