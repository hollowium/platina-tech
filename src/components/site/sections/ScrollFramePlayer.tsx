"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Scroll-driven 3D frame player.
 *
 * A tall sticky section. As the user scrolls through it, a canvas-rendered
 * wireframe object rotates — rotation is bound to scroll progress, not time.
 * This is the Apple AirPods / MacBook Pro page pattern: pin a visual, drive
 * it with scroll.
 *
 * The object is a nested icosahedron + dodecahedron (two layers of hex
 * geometry, tying to the BlackBee motif). Rendered via 2D canvas with manual
 * 3D projection — no WebGL, no dependencies.
 *
 * Respects prefers-reduced-motion (renders a single static frame).
 */
export function ScrollFramePlayer() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let rafId = 0;
    let currentProgress = 0;
    let targetProgress = 0;
    let lastFrame = 0;
    const TARGET_FPS = 60;
    const FRAME_INTERVAL = 1000 / TARGET_FPS;

    // ---- Geometry: icosahedron (outer) + dodecahedron (inner) ----
    const t = (1 + Math.sqrt(5)) / 2;

    // Icosahedron vertices (outer shell)
    const icoVerts: [number, number, number][] = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len] as [number, number, number];
    });
    const icoEdges: [number, number][] = [
      [0,1],[0,5],[0,7],[0,10],[0,11],
      [1,5],[1,7],[1,8],[1,9],
      [2,3],[2,4],[2,6],[2,10],[2,11],
      [3,4],[3,6],[3,8],[3,9],
      [4,5],[4,9],[4,11],
      [5,9],[5,11],
      [6,7],[6,8],[6,10],
      [7,8],[7,10],
      [8,9],
      [10,11],
    ];

    // Smaller inner icosahedron (rotates opposite direction)
    const innerScale = 0.55;
    const innerVerts = icoVerts.map(([x, y, z]) => [
      x * innerScale,
      y * innerScale,
      z * innerScale,
    ] as [number, number, number]);

    // Accent nodes — vertices that pulse gold at certain scroll points
    const accentIndices = [0, 4, 8];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const project = (
      x: number,
      y: number,
      z: number,
      rotX: number,
      rotY: number,
      rotZ: number
    ): { x: number; y: number; z: number } => {
      // Y rotation
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      let x1 = x * cosY - z * sinY;
      let z1 = x * sinY + z * cosY;
      // X rotation
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      let y1 = y * cosX - z1 * sinX;
      z1 = y * sinX + z1 * cosX;
      // Z rotation
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);
      const x2 = x1 * cosZ - y1 * sinZ;
      y1 = x1 * sinZ + y1 * cosZ;
      x1 = x2;
      // Perspective
      const fov = 2.6;
      const dist = 3.0;
      const scale = fov / (dist + z1);
      return { x: x1 * scale, y: y1 * scale, z: z1 };
    };

    const draw = (p: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.34;

      // Rotation driven by scroll progress.
      // Full 360 on Y, partial tilt on X, slow roll on Z.
      const outerRotY = p * Math.PI * 2;
      const outerRotX = 0.3 + p * Math.PI * 0.5;
      const outerRotZ = p * Math.PI * 0.3;
      // Inner rotates opposite + faster
      const innerRotY = -p * Math.PI * 2.4 + 0.5;
      const innerRotX = -0.3 - p * Math.PI * 0.6;
      const innerRotZ = -p * Math.PI * 0.4;

      // Draw inner icosahedron first (behind)
      const innerProjected = innerVerts.map((v) => {
        const proj = project(v[0], v[1], v[2], innerRotX, innerRotY, innerRotZ);
        return { x: cx + proj.x * radius, y: cy + proj.y * radius, z: proj.z };
      });
      // Inner edges — dimmer
      for (const [a, b] of icoEdges) {
        const pa = innerProjected[a];
        const pb = innerProjected[b];
        const depth = (pa.z + pb.z) / 2;
        const alpha = Math.max(0.05, Math.min(0.2, 0.2 - depth * 0.08));
        ctx.strokeStyle = `rgba(255, 201, 60, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Draw outer icosahedron
      const outerProjected = icoVerts.map((v) => {
        const proj = project(v[0], v[1], v[2], outerRotX, outerRotY, outerRotZ);
        return { x: cx + proj.x * radius, y: cy + proj.y * radius, z: proj.z };
      });
      // Edges sorted back-to-front
      const edgeData = icoEdges.map(([a, b]) => ({
        a,
        b,
        depth: (outerProjected[a].z + outerProjected[b].z) / 2,
      }));
      edgeData.sort((x, y) => x.depth - y.depth);
      for (const { a, b, depth } of edgeData) {
        const pa = outerProjected[a];
        const pb = outerProjected[b];
        const alpha = Math.max(0.06, Math.min(0.42, 0.42 - depth * 0.14));
        ctx.strokeStyle = `rgba(245, 245, 247, ${alpha.toFixed(3)})`;
        ctx.lineWidth = depth < 0 ? 0.7 : 1.1;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Accent vertices — pulse based on scroll progress
      for (let i = 0; i < outerProjected.length; i++) {
        const p2 = outerProjected[i];
        const isAccent = accentIndices.includes(i);
        const baseR = p2.z > 0 ? 2.2 : 1.4;
        const baseAlpha = p2.z > 0 ? 0.7 : 0.3;
        if (isAccent) {
          // Pulse stronger at certain progress points
          const pulsePhase = (p * Math.PI * 2 + i * 0.8) % (Math.PI * 2);
          const pulse = (Math.sin(pulsePhase) + 1) / 2;
          ctx.fillStyle = `rgba(255, 201, 60, ${(0.3 + pulse * 0.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p2.x, p2.y, baseR + 6 + pulse * 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255, 201, 60, 0.95)`;
          ctx.beginPath();
          ctx.arc(p2.x, p2.y, baseR + 1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(245, 245, 247, ${baseAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p2.x, p2.y, baseR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress: 0 when section top hits top of viewport, 1 when section
      // bottom hits bottom of viewport.
      const total = rect.height - vh;
      if (total <= 0) {
        targetProgress = 0;
      } else {
        const scrolled = Math.max(0, -rect.top);
        targetProgress = Math.max(0, Math.min(1, scrolled / total));
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (now - lastFrame < FRAME_INTERVAL) return;
      lastFrame = now;
      // Ease current toward target
      currentProgress += (targetProgress - currentProgress) * 0.12;
      if (Math.abs(targetProgress - currentProgress) < 0.0005) {
        currentProgress = targetProgress;
      }
      setProgress(currentProgress);
      draw(currentProgress);
      if (currentProgress === targetProgress) {
        rafId = 0;
        return;
      }
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // If reduced motion, just draw a single static frame at progress 0.3
    if (prefersReduced) {
      draw(0.3);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // The copy steps that fade in/out based on progress
  const steps = [
    { at: 0.0, eyebrow: "Discover", title: "We map the problem.", body: "Audits, calls, and a written scope before a line of code. Nothing ships on a guess." },
    { at: 0.25, eyebrow: "Design", title: "We lock the architecture.", body: "Structure, copy, and visual direction agreed up front. You see the real thing early." },
    { at: 0.5, eyebrow: "Build", title: "We ship in slices.", body: "Reviewable progress every week. You click something real and give feedback on the actual product." },
    { at: 0.75, eyebrow: "Launch", title: "We deploy and document.", body: "Code, keys, runbooks — all handed over. You own everything we built." },
    { at: 0.95, eyebrow: "Support", title: "We stay on for three months.", body: "The bugs that matter only surface under real traffic. We fix them, then we are done." },
  ];

  const activeStep = steps.reduce((acc, step) => {
    if (progress >= step.at) return step;
    return acc;
  }, steps[0]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "300vh" }}
      aria-label="How we work — scroll to play"
    >
      {/* Sticky viewport */}
      <div
        className="sticky top-0 flex items-center justify-center overflow-hidden"
        style={{ height: "100vh" }}
      >
        {/* Canvas fills the sticky viewport */}
        <div className="absolute inset-0" aria-hidden="true">
          <canvas ref={canvasRef} className="h-full w-full" />
        </div>

        {/* Radial vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, transparent 0%, var(--bb-bg-base) 85%)",
          }}
        />

        {/* Copy overlay — left-aligned, fades based on progress */}
        <div className="bb-container relative z-10 w-full">
          <div className="max-w-xl">
            <div className="flex items-center" style={{ gap: "0.625rem" }}>
              <span
                className="inline-block"
                style={{ width: 24, height: 1, background: "var(--bb-accent)" }}
                aria-hidden="true"
              />
              <span className="bb-eyebrow bb-eyebrow--accent">{activeStep.eyebrow}</span>
            </div>
            <h2
              className="bb-text-h1 bb-text-balance mt-5"
              style={{ color: "var(--bb-text-primary)" }}
            >
              {activeStep.title}
            </h2>
            <p
              className="bb-text-body-lg mt-5"
              style={{ color: "var(--bb-text-secondary)", maxWidth: "44ch" }}
            >
              {activeStep.body}
            </p>

            {/* Progress dots */}
            <div className="mt-10 flex items-center" style={{ gap: "0.5rem" }}>
              {steps.map((s, i) => {
                const isActive = progress >= s.at - 0.05;
                const isCurrent = activeStep.at === s.at;
                return (
                  <span
                    key={i}
                    aria-hidden="true"
                    style={{
                      width: isCurrent ? 32 : 8,
                      height: 4,
                      borderRadius: 999,
                      background: isActive
                        ? "var(--bb-accent)"
                        : "var(--bb-border-strong)",
                      transition: "all 420ms var(--ease-confident)",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll hint — fades out after first 10% */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
          style={{
            opacity: Math.max(0, 1 - progress * 8),
            transition: "opacity 300ms var(--ease-confident)",
            gap: "0.5rem",
          }}
          aria-hidden="true"
        >
          <span
            className="bb-text-caption"
            style={{
              color: "var(--bb-text-tertiary)",
              fontFamily: "var(--font-mono), ui-monospace, monospace",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
            }}
          >
            Scroll to play
          </span>
          <svg
            width="14"
            height="20"
            viewBox="0 0 14 20"
            fill="none"
            style={{ animation: "bb-bounce 1.6s ease-in-out infinite" }}
          >
            <rect x="0.5" y="0.5" width="13" height="19" rx="6.5" stroke="var(--bb-text-tertiary)" />
            <circle cx="7" cy="6" r="1.5" fill="var(--bb-accent)" />
          </svg>
        </div>
      </div>

      <style>{`
        @keyframes bb-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes bb-bounce {
            0%, 100% { transform: translateY(0); }
          }
        }
      `}</style>
    </section>
  );
}
