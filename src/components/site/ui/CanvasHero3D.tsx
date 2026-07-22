"use client";

import { useEffect, useRef } from "react";

/**
 * 3D wireframe hero — a rotating icosahedron/hex-sphere rendered via 2D canvas
 * with manual 3D projection. No WebGL, no dependencies, ~6KB. Ties to the
 * BlackBee hex motif without being a literal bee. Inspired by the kind of
 * restrained 3D Apple uses on product pages — one signature visual moment,
 * not a gimmick.
 *
 * - Rotates slowly on two axes
 * - Edges fade with depth (back edges dimmer than front)
 * - Occasional accent-gold node pulses on vertices
 * - Pauses on tab hidden + prefers-reduced-motion
 * - Capped 30fps, devicePixelRatio capped at 2
 */
export function CanvasHero3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    let rafId = 0;
    let lastFrame = 0;
    const TARGET_FPS = 30;
    const FRAME_INTERVAL = 1000 / TARGET_FPS;

    // Icosahedron vertices (normalized to unit sphere)
    const t = (1 + Math.sqrt(5)) / 2;
    const verts: [number, number, number][] = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len] as [number, number, number];
    });

    // Icosahedron edges (20 faces, 30 edges)
    const edges: [number, number][] = [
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

    // Subdivide once for a denser hex-sphere look
    const midCache = new Map<string, number>();
    function midpoint(a: number, b: number): number {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const cached = midCache.get(key);
      if (cached !== undefined) return cached;
      const [ax, ay, az] = verts[a];
      const [bx, by, bz] = verts[b];
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      const mz = (az + bz) / 2;
      const len = Math.hypot(mx, my, mz);
      const idx = verts.length;
      verts.push([mx / len, my / len, mz / len]);
      midCache.set(key, idx);
      return idx;
    }

    const subdividedEdges: [number, number][] = [...edges];
    for (const [a, b] of edges) {
      const m = midpoint(a, b);
      subdividedEdges.push([a, m], [b, m]);
    }

    // Pulse state per vertex (rare gold pulse)
    const pulses = new Array(verts.length).fill(0);

    let rotX = 0.3;
    let rotY = 0;
    let rotZ = 0;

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
      z: number
    ): { x: number; y: number; z: number } => {
      // Rotate around Y
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      let x1 = x * cosY - z * sinY;
      let z1 = x * sinY + z * cosY;
      // Rotate around X
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      let y1 = y * cosX - z1 * sinX;
      z1 = y * sinX + z1 * cosX;
      // Rotate around Z (slow tilt)
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);
      const x2 = x1 * cosZ - y1 * sinZ;
      y1 = x1 * sinZ + y1 * cosZ;
      x1 = x2;
      // Perspective
      const fov = 2.4;
      const dist = 3.2;
      const scale = fov / (dist + z1);
      return {
        x: x1 * scale,
        y: y1 * scale,
        z: z1,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.36;

      // Project all vertices
      const projected = verts.map((v) => {
        const p = project(v[0], v[1], v[2]);
        return { x: cx + p.x * radius, y: cy + p.y * radius, z: p.z };
      });

      // Draw edges, sorted by average depth (back to front)
      const edgeData = subdividedEdges.map(([a, b]) => ({
        a,
        b,
        depth: (projected[a].z + projected[b].z) / 2,
      }));
      edgeData.sort((x, y) => x.depth - y.depth);

      for (const { a, b, depth } of edgeData) {
        const pa = projected[a];
        const pb = projected[b];
        // Depth-based alpha: front edges brighter
        const alpha = Math.max(0.04, Math.min(0.32, 0.32 - depth * 0.12));
        ctx.strokeStyle = `rgba(166, 166, 173, ${alpha.toFixed(3)})`;
        ctx.lineWidth = depth < 0 ? 0.6 : 0.9;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      // Draw vertices with pulse
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const pulse = pulses[i];
        const baseR = p.z > 0 ? 1.6 : 1.1;
        const baseAlpha = p.z > 0 ? 0.5 : 0.25;

        if (pulse > 0.01) {
          // Gold pulse glow
          ctx.fillStyle = `rgba(255, 201, 60, ${(pulse * 0.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, baseR + 8 * pulse, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255, 201, 60, ${(pulse * 0.95).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, baseR + 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(245, 245, 247, ${baseAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, baseR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      if (document.hidden) return;
      if (now - lastFrame < FRAME_INTERVAL) return;
      lastFrame = now;

      rotY += 0.0028;
      rotX += 0.0009;
      rotZ += 0.0004;

      // Random gold pulses — rare
      for (let i = 0; i < pulses.length; i++) {
        if (pulses[i] > 0) {
          pulses[i] = Math.max(0, pulses[i] - 0.01);
        } else if (Math.random() < 0.0004) {
          pulses[i] = 1;
        }
      }

      draw();
    };

    const onVisibility = () => {
      // rAF loop self-throttles on hidden
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(step);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ pointerEvents: "none" }}
    />
  );
}
