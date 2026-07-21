"use client";

import { useId } from "react";

/**
 * Abstract, geometric, dark-mode-friendly SVG/gradient compositions per
 * Section 9. NO stock photos, NO fake dashboards, NO hotlinked images.
 *
 * Variants:
 *   - browser: abstract browser-window wireframe (for website sections)
 *   - network: abstract node graph (for chatbot sections)
 *   - pipeline: abstract flow/pipeline (for automation sections)
 *   - feed: abstract content feed cards (for blog automation sections)
 *   - flow: linear flow with nodes + arrows (case study approach visual)
 *   - wireframe: stacked wireframe blocks (case study structure visual)
 */

type VisualKind =
  | "browser"
  | "network"
  | "pipeline"
  | "feed"
  | "flow"
  | "wireframe"
  | "stack";

interface AbstractVisualProps {
  kind: VisualKind;
  tint?: string; // accent tint hex
  className?: string;
  label?: string; // accessible label
}

export function AbstractVisual({
  kind,
  tint = "#FFC93C",
  className = "",
  label,
}: AbstractVisualProps) {
  // useId() is stable across SSR and client hydration, avoiding mismatches.
  const rawId = useId();
  const id = `av-${kind}-${rawId.replace(/[:]/g, "")}`;
  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--bb-border)] bg-[var(--bb-bg-elevated)] ${className}`}
      role="img"
      aria-label={label || `${kind} abstract visual`}
    >
      <svg
        viewBox="0 0 400 280"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#131316" />
            <stop offset="100%" stopColor="#0A0A0C" />
          </linearGradient>
          <linearGradient id={`${id}-tint`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={tint} stopOpacity="0.35" />
            <stop offset="100%" stopColor={tint} stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="0.5" cy="0.4" r="0.6">
            <stop offset="0%" stopColor={tint} stopOpacity="0.22" />
            <stop offset="100%" stopColor={tint} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill={`url(#${id}-bg)`} />
        <rect width="400" height="280" fill={`url(#${id}-glow)`} />

        {/* subtle hex line grid */}
        <g opacity="0.12" stroke="#A6A6AD" strokeWidth="0.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 56} y1="0" x2={i * 56} y2="280" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 56} x2="400" y2={i * 56} />
          ))}
        </g>

        {kind === "browser" && <BrowserArt id={id} tint={tint} />}
        {kind === "network" && <NetworkArt id={id} tint={tint} />}
        {kind === "pipeline" && <PipelineArt id={id} tint={tint} />}
        {kind === "feed" && <FeedArt id={id} tint={tint} />}
        {kind === "flow" && <FlowArt id={id} tint={tint} />}
        {kind === "wireframe" && <WireframeArt id={id} tint={tint} />}
        {kind === "stack" && <StackArt id={id} tint={tint} />}
      </svg>
    </div>
  );
}

function BrowserArt({ id, tint }: { id: string; tint: string }) {
  return (
    <g>
      {/* Browser chrome */}
      <rect x="60" y="50" width="280" height="180" rx="10" fill="#1B1B1F" stroke="#2A2A2F" />
      <rect x="60" y="50" width="280" height="28" rx="10" fill="#131316" />
      <rect x="60" y="70" width="280" height="10" fill="#131316" />
      <circle cx="74" cy="64" r="3.5" fill="#3A3A42" />
      <circle cx="86" cy="64" r="3.5" fill="#3A3A42" />
      <circle cx="98" cy="64" r="3.5" fill="#3A3A42" />
      <rect x="115" y="58" width="210" height="12" rx="6" fill="#0A0A0C" stroke="#2A2A2F" />

      {/* Hero block */}
      <rect x="80" y="96" width="160" height="14" rx="3" fill={tint} opacity="0.85" />
      <rect x="80" y="118" width="200" height="6" rx="3" fill="#A6A6AD" opacity="0.55" />
      <rect x="80" y="130" width="170" height="6" rx="3" fill="#A6A6AD" opacity="0.4" />
      {/* CTA pill */}
      <rect x="80" y="150" width="72" height="20" rx="6" fill={tint} opacity="0.9" />

      {/* Right visual block */}
      <rect x="240" y="96" width="86" height="86" rx="8" fill={`url(#${id}-tint)`} stroke="#2A2A2F" />
      <circle cx="283" cy="139" r="20" fill="none" stroke={tint} strokeWidth="1.5" opacity="0.7" />
      <circle cx="283" cy="139" r="10" fill={tint} opacity="0.5" />

      {/* Footer strip */}
      <rect x="80" y="200" width="240" height="6" rx="3" fill="#3A3A42" />
      <rect x="80" y="212" width="180" height="6" rx="3" fill="#2A2A2F" />
    </g>
  );
}

function NetworkArt({ id, tint }: { id: string; tint: string }) {
  // Node graph
  const nodes = [
    { x: 90, y: 90, r: 7 },
    { x: 200, y: 70, r: 10 },
    { x: 310, y: 100, r: 6 },
    { x: 140, y: 170, r: 8 },
    { x: 250, y: 180, r: 9 },
    { x: 330, y: 200, r: 5 },
    { x: 80, y: 220, r: 5 },
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4], [3, 4], [4, 5], [3, 6], [0, 6],
  ];
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#3A3A42"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.r + 6} fill={tint} opacity="0.12" />
          <circle cx={n.x} cy={n.y} r={n.r} fill={i === 1 || i === 4 ? tint : "#A6A6AD"} opacity={i === 1 || i === 4 ? 0.9 : 0.7} />
        </g>
      ))}
      {/* A chat bubble outline to hint at "chatbot" */}
      <g transform="translate(280, 40)" opacity="0.85">
        <rect x="0" y="0" width="80" height="40" rx="10" fill="#1B1B1F" stroke="#2A2A2F" />
        <path d="M14 40 L20 50 L26 40 Z" fill="#1B1B1F" stroke="#2A2A2F" />
        <circle cx="20" cy="20" r="3" fill={tint} />
        <circle cx="34" cy="20" r="3" fill="#A6A6AD" />
        <circle cx="48" cy="20" r="3" fill="#A6A6AD" />
      </g>
    </g>
  );
}

function PipelineArt({ id, tint }: { id: string; tint: string }) {
  return (
    <g>
      {/* Three pipeline stages connected by arrows */}
      {[
        { x: 50, label: "Trigger" },
        { x: 165, label: "Process" },
        { x: 280, label: "Output" },
      ].map((s, i) => (
        <g key={i} transform={`translate(${s.x}, 110)`}>
          <rect width="80" height="60" rx="10" fill="#1B1B1F" stroke="#2A2A2F" />
          <rect x="10" y="12" width="40" height="6" rx="3" fill={i === 1 ? tint : "#A6A6AD"} opacity={i === 1 ? 0.85 : 0.6} />
          <rect x="10" y="24" width="60" height="4" rx="2" fill="#3A3A42" />
          <rect x="10" y="32" width="50" height="4" rx="2" fill="#3A3A42" />
          <rect x="10" y="44" width="34" height="8" rx="3" fill={tint} opacity={i === 2 ? 0.8 : 0.4} />
          <text x="40" y="78" textAnchor="middle" fill="#6E6E76" fontSize="9" fontFamily="ui-monospace, monospace" letterSpacing="0.1em">
            {s.label.toUpperCase()}
          </text>
        </g>
      ))}
      {/* Connecting arrows */}
      <g stroke={tint} strokeWidth="1.5" fill="none" opacity="0.8">
        <path d="M135 140 L160 140" markerEnd="url(#arrow)" />
        <path d="M250 140 L275 140" markerEnd="url(#arrow)" />
      </g>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill={tint} />
        </marker>
      </defs>
      {/* Background logs strip */}
      <g opacity="0.5" transform="translate(50, 220)">
        <rect width="310" height="40" rx="6" fill="#0A0A0C" stroke="#2A2A2F" />
        <text x="12" y="18" fill="#3ECF8E" fontSize="9" fontFamily="ui-monospace, monospace">run #1248 ok</text>
        <text x="12" y="32" fill="#A6A6AD" fontSize="9" fontFamily="ui-monospace, monospace">3 steps · 412ms · logged</text>
      </g>
    </g>
  );
}

function FeedArt({ id, tint }: { id: string; tint: string }) {
  return (
    <g>
      {/* Draft -> Edit -> Publish feed cards */}
      {[
        { y: 40, state: "DRAFT", stateColor: "#6E6E76" },
        { y: 110, state: "EDIT", stateColor: tint },
        { y: 180, state: "PUBLISH", stateColor: "#3ECF8E" },
      ].map((c, i) => (
        <g key={i} transform={`translate(50, ${c.y})`}>
          <rect width="300" height="56" rx="10" fill="#1B1B1F" stroke="#2A2A2F" />
          <rect x="14" y="14" width="160" height="8" rx="3" fill="#A6A6AD" opacity="0.7" />
          <rect x="14" y="28" width="220" height="5" rx="2" fill="#3A3A42" />
          <rect x="14" y="38" width="180" height="5" rx="2" fill="#3A3A42" />
          <rect x="240" y="14" width="46" height="14" rx="7" fill={c.stateColor} opacity="0.85" />
          <text x="263" y="24" textAnchor="middle" fill="#0A0A0C" fontSize="8" fontFamily="ui-monospace, monospace" fontWeight="700" letterSpacing="0.1em">
            {c.state}
          </text>
        </g>
      ))}
      {/* Connecting curve suggesting flow */}
      <path d="M30 70 Q40 140 30 210" stroke={tint} strokeWidth="1.5" fill="none" opacity="0.6" strokeDasharray="3 4" />
    </g>
  );
}

function FlowArt({ id, tint }: { id: string; tint: string }) {
  // Linear flow: 4 steps with arrows
  const steps = ["Input", "Check", "Route", "Log"];
  return (
    <g>
      {steps.map((s, i) => {
        const x = 30 + i * 95;
        return (
          <g key={i} transform={`translate(${x}, 110)`}>
            <rect width="76" height="56" rx="10" fill="#1B1B1F" stroke="#2A2A2F" />
            <circle cx="38" cy="22" r="6" fill={i === 1 ? tint : "#A6A6AD"} opacity={i === 1 ? 0.9 : 0.6} />
            <rect x="14" y="36" width="48" height="5" rx="2" fill="#3A3A42" />
            <text x="38" y="78" textAnchor="middle" fill="#6E6E76" fontSize="9" fontFamily="ui-monospace, monospace" letterSpacing="0.1em">
              {s.toUpperCase()}
            </text>
          </g>
        );
      })}
      <g stroke={tint} strokeWidth="1.5" fill="none" opacity="0.8">
        <path d="M106 138 L125 138" markerEnd="url(#arrow-flow)" />
        <path d="M201 138 L220 138" markerEnd="url(#arrow-flow)" />
        <path d="M296 138 L315 138" markerEnd="url(#arrow-flow)" />
      </g>
      <defs>
        <marker id="arrow-flow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill={tint} />
        </marker>
      </defs>
    </g>
  );
}

function WireframeArt({ id, tint }: { id: string; tint: string }) {
  return (
    <g>
      {/* Stacked wireframe blocks suggesting a site structure */}
      <rect x="50" y="40" width="300" height="36" rx="8" fill="#1B1B1F" stroke="#2A2A2F" />
      <rect x="64" y="52" width="60" height="12" rx="3" fill={tint} opacity="0.85" />
      <rect x="270" y="52" width="64" height="12" rx="3" fill="#3A3A42" />

      <rect x="50" y="92" width="300" height="120" rx="8" fill="#1B1B1F" stroke="#2A2A2F" />
      <rect x="68" y="110" width="140" height="14" rx="3" fill="#A6A6AD" opacity="0.7" />
      <rect x="68" y="132" width="180" height="6" rx="3" fill="#3A3A42" />
      <rect x="68" y="144" width="160" height="6" rx="3" fill="#3A3A42" />
      <rect x="68" y="166" width="80" height="22" rx="6" fill={tint} opacity="0.85" />
      <rect x="240" y="108" width="92" height="92" rx="8" fill={`url(#${id}-tint)`} stroke="#2A2A2F" />

      <rect x="50" y="228" width="300" height="24" rx="6" fill="#1B1B1F" stroke="#2A2A2F" />
      <rect x="64" y="236" width="180" height="8" rx="3" fill="#3A3A42" />
    </g>
  );
}

function StackArt({ id, tint }: { id: string; tint: string }) {
  // A grid of capability tiles — represents the breadth of "all IT" work.
  const tiles = [
    { x: 40, y: 40, label: "API", accent: false },
    { x: 110, y: 40, label: "CI/CD", accent: false },
    { x: 180, y: 40, label: "DB", accent: true },
    { x: 250, y: 40, label: "UI", accent: false },
    { x: 320, y: 40, label: "AUTH", accent: false },
    { x: 40, y: 100, label: "WIDGET", accent: false },
    { x: 110, y: 100, label: "EXPORT", accent: false },
    { x: 180, y: 100, label: "BOT", accent: true },
    { x: 250, y: 100, label: "QUEUE", accent: false },
    { x: 320, y: 100, label: "LOG", accent: false },
    { x: 40, y: 160, label: "MAIL", accent: false },
    { x: 110, y: 160, label: "SYNC", accent: false },
    { x: 180, y: 160, label: "CRON", accent: false },
    { x: 250, y: 160, label: "WEBHOOK", accent: true },
    { x: 320, y: 160, label: "CACHE", accent: false },
    { x: 40, y: 220, label: "PIPE", accent: false },
    { x: 110, y: 220, label: "VM", accent: false },
    { x: 180, y: 220, label: "ENV", accent: false },
    { x: 250, y: 220, label: "DNS", accent: false },
    { x: 320, y: 220, label: "MON", accent: false },
  ];
  return (
    <g>
      {tiles.map((t, i) => (
        <g key={i} transform={`translate(${t.x}, ${t.y})`}>
          <rect
            width="56"
            height="44"
            rx="6"
            fill={t.accent ? "#1B1B1F" : "#0F0F12"}
            stroke={t.accent ? tint : "#2A2A2F"}
            strokeWidth={t.accent ? 1.25 : 1}
          />
          {t.accent && (
            <circle cx="10" cy="10" r="2.5" fill={tint} opacity="0.9" />
          )}
          <text
            x="28"
            y="27"
            textAnchor="middle"
            fill={t.accent ? tint : "#6E6E76"}
            fontSize="9"
            fontFamily="ui-monospace, monospace"
            fontWeight="500"
            letterSpacing="0.05em"
          >
            {t.label}
          </text>
        </g>
      ))}
    </g>
  );
}
