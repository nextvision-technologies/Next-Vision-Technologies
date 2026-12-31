"use client";

// Shared canvas fireworks: rockets rise, burst into gold, pink and violet sparks and fall with short trails.
// Used by the New Year poster (components/layout/NewYearPoster) and the NewYearWish article block.
import { useEffect, useRef } from "react";

const palette = ["#ffb347", "#ffd27a", "#f0437a", "#c084fc", "#a78bfa", "#ff9a3c", "#fde68a", "#f472b6"];

type Particle = { x: number; y: number; vx: number; vy: number; life: number; decay: number; color: string; size: number; sparkle: boolean };
type Rocket = { x: number; y: number; vx: number; vy: number; targetY: number; color: string };

/** Canvas fireworks that fill the parent (give the canvas position:absolute; inset:0 via className).
 * Pauses when the tab is hidden or `active` is false; nothing runs for reduced-motion users. */
export function Fireworks({ intense = false, active = true, className = "" }: { intense?: boolean; active?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, last = 0, nextLaunch = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rockets: Rocket[] = [];
    const parts: Particle[] = [];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = () => palette[Math.floor(Math.random() * palette.length)];

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const burst = (x: number, y: number, color: string) => {
      const n = Math.round(rand(48, 80));
      const second = Math.random() < 0.45 ? pick() : color;
      const ring = Math.random() < 0.3; // some bursts are clean rings
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + rand(-0.05, 0.05);
        const sp = ring ? 3.1 : rand(0.8, 3.6);
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: rand(0.008, 0.016),
          color: i % 3 === 0 ? second : color, size: rand(1.1, 2.2), sparkle: Math.random() < 0.35 });
      }
    };
    const launch = () => {
      const x = rand(w * 0.12, w * 0.88);
      rockets.push({ x, y: h + 4, vx: rand(-0.6, 0.6), vy: -rand(h * 0.0105, h * 0.0135), targetY: rand(h * 0.08, h * 0.42), color: pick() });
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(2, (t - (last || t)) / 16.7);
      last = t;
      // fade the previous frame to leave short trails, keeping the canvas transparent
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      if (t > nextLaunch) { launch(); if (Math.random() < 0.35) launch(); nextLaunch = t + rand(intense ? 380 : 650, intense ? 800 : 1300); }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.045 * dt;
        ctx.fillStyle = "#ffe8b0";
        ctx.beginPath(); ctx.arc(r.x, r.y, 1.6, 0, Math.PI * 2); ctx.fill();
        parts.push({ x: r.x, y: r.y + 2, vx: rand(-0.2, 0.2), vy: rand(0.3, 0.8), life: 0.6, decay: 0.04, color: "#ffb347", size: 1, sparkle: false });
        if (r.y <= r.targetY || r.vy >= 0) { burst(r.x, r.y, r.color); rockets.splice(i, 1); }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.035 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        const alpha = p.sparkle ? p.life * (0.5 + Math.random() * 0.5) : p.life;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    // opening show: three bursts at once
    burst(w * 0.22, h * 0.2, "#ffb347"); burst(w * 0.78, h * 0.17, "#c084fc"); burst(w * 0.5, h * 0.1, "#f0437a");
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => { stop(); ctx.clearRect(0, 0, w, h); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, [intense, active]);
  return <canvas ref={ref} className={className} aria-hidden />;
}
