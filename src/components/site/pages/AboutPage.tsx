"use client";

import { ABOUT } from "@/lib/site/content";
import { SectionHeading } from "@/components/site/ui/SectionHeading";
import { BBButton } from "@/components/site/ui/BBButton";
import { useReveal } from "@/hooks/site/use-reveal";
import { useRoute } from "@/lib/site/store";
import { ArrowRight } from "lucide-react";

export function AboutPage() {
  const goContact = useRoute((s) => s.goContact);

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-[var(--bb-border)]"
        style={{ paddingTop: "clamp(120px, 16vh, 180px)", paddingBottom: "clamp(48px, 6vw, 80px)" }}
      >
        <div className="absolute inset-0 bb-hex-grid" aria-hidden="true" style={{ opacity: 0.5 }} />
        <div className="bb-container relative">
          <SectionHeading
            eyebrow="About"
            accentEyebrow
            title={ABOUT.mission}
          />
        </div>
      </section>

      {/* Founding story */}
      <section className="bb-section">
        <div className="bb-container bb-container--narrow">
          <RevealBlock>
            <h2 className="bb-eyebrow mb-5">How we started</h2>
            <p
              className="bb-text-body-lg"
              style={{ color: "var(--bb-text-secondary)", lineHeight: 1.8 }}
            >
              {ABOUT.foundingStory}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Approach */}
      <section className="bb-section bg-[var(--bb-bg-elevated)] border-y border-[var(--bb-border)]">
        <div className="bb-container bb-container--narrow">
          <RevealBlock>
            <h2 className="bb-eyebrow mb-5">How we work</h2>
            <p
              className="bb-text-body-lg"
              style={{ color: "var(--bb-text-secondary)", lineHeight: 1.8 }}
            >
              {ABOUT.approach}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Values */}
      <section className="bb-section">
        <div className="bb-container">
          <SectionHeading
            eyebrow="What we value"
            title="Three values, each with a concrete meaning."
            subtitle="Not posters on a wall. Each one shows up in how we actually run an engagement."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
            {ABOUT.values.map((v, i) => (
              <ValueCard key={v.title} title={v.title} body={v.body} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Role-based team */}
      <section className="bb-section bg-[var(--bb-bg-elevated)] border-y border-[var(--bb-border)]">
        <div className="bb-container">
          <SectionHeading
            eyebrow="Who we are"
            title="The roles behind every engagement."
            subtitle="Engineering, design, and delivery — the three disciplines on every BlackBee project. No fabricated bios, no stock headshots."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)" }}>
            {ABOUT.roles.map((r, i) => (
              <RoleCard key={r.role} role={r.role} body={r.body} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bb-section">
        <div className="bb-container">
          <SectionHeading
            eyebrow="How we're different"
            title="Three things we do that most studios don't."
          />
          <div className="mt-12 flex flex-col" style={{ marginTop: "clamp(2.5rem, 5vw, 3.5rem)", gap: "1rem" }}>
            {ABOUT.differentiators.map((d, i) => (
              <DifferentiatorRow key={d.title} title={d.title} body={d.body} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bb-section--tight border-t border-[var(--bb-border)] bg-[var(--bb-bg-elevated)]">
        <div className="bb-container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between" style={{ gap: "1.5rem" }}>
            <div>
              <h2 className="bb-text-h2" style={{ color: "var(--bb-text-primary)" }}>
                Want to talk?
              </h2>
              <p className="bb-text-body-lg mt-3" style={{ color: "var(--bb-text-secondary)", maxWidth: "48ch" }}>
                We read every inquiry and reply with a real answer. No sales call required.
              </p>
            </div>
            <BBButton variant="primary" size="lg" onClick={() => goContact()} magnetic>
              Start a Project
              <ArrowRight size={16} />
            </BBButton>
          </div>
        </div>
      </section>
    </>
  );
}

function RevealBlock({ children }: { children: React.ReactNode }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bb-reveal">
      {children}
    </div>
  );
}

function ValueCard({ title, body, index }: { title: string; body: string; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal p-7 rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated)] h-full flex flex-col"
      style={{ transitionDelay: `${index * 80}ms`, gap: "1rem" }}
    >
      <span
        className="bb-text-mono"
        style={{ color: "var(--bb-accent)", fontSize: "0.85rem", letterSpacing: "0.18em" }}
      >
        0{index + 1}
      </span>
      <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
        {title}
      </h3>
      <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
        {body}
      </p>
    </div>
  );
}

function RoleCard({ role, body, index }: { role: string; body: string; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal p-7 rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-base)] h-full flex flex-col"
      style={{ transitionDelay: `${index * 80}ms`, gap: "1rem" }}
    >
      {/* Abstract avatar — geometric, not a fake headshot */}
      <div
        className="flex items-center justify-center rounded-[var(--radius-md)] border border-[var(--bb-border)]"
        style={{
          width: 56,
          height: 56,
          background: "var(--bb-bg-elevated-2)",
        }}
        aria-hidden="true"
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 4 L26 10 L26 22 L16 28 L6 22 L6 10 Z"
            stroke="var(--bb-accent)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.8"
          />
          <circle cx="16" cy="16" r="4" fill="var(--bb-accent)" opacity="0.6" />
        </svg>
      </div>
      <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
        {role}
      </h3>
      <p className="bb-text-body" style={{ color: "var(--bb-text-secondary)" }}>
        {body}
      </p>
    </div>
  );
}

function DifferentiatorRow({ title, body, index }: { title: string; body: string; index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="bb-reveal grid gap-4 md:grid-cols-[auto_1fr] md:gap-8 py-6 border-b border-[var(--bb-border)] last:border-b-0"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <span
        className="bb-text-mono"
        style={{ color: "var(--bb-accent)", fontSize: "1.5rem", fontWeight: 500, lineHeight: 1 }}
      >
        0{index + 1}
      </span>
      <div>
        <h3 className="bb-text-h4" style={{ color: "var(--bb-text-primary)" }}>
          {title}
        </h3>
        <p className="bb-text-body mt-2" style={{ color: "var(--bb-text-secondary)", maxWidth: "60ch" }}>
          {body}
        </p>
      </div>
    </div>
  );
}
