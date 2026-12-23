"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";

type Step = { label: string; tool: string; approval?: string };

/**
 * Animated "AI agent at work" panel for blog posts: a customer message types in, then the agent runs each step,
 * pausing for a person's approval where a step has `approval`. Loops while on screen.
 * The server HTML shows the finished state (readable without JS and for search engines);
 * visitors who prefer reduced motion keep that still version.
 */
export function AgentDemo({ title, channel, message, steps }: { title: string; channel: string; message: string; steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(message.length);
  const [active, setActive] = useState(steps.length); // steps before `active` are done, `active` is running
  const [waiting, setWaiting] = useState(false);
  const [elapsed, setElapsed] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false, visible = false, running = false, clock = 0;
    const timers: number[] = [];
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

    const run = async () => {
      running = true;
      while (!cancelled && visible) {
        setTyped(0); setActive(-1); setWaiting(false); setElapsed(0);
        await sleep(700);
        for (let c = 1; c <= message.length && !cancelled; c++) { setTyped(c); await sleep(28); }
        const t0 = performance.now();
        clock = window.setInterval(() => setElapsed((performance.now() - t0) / 1000), 100);
        for (let i = 0; i < steps.length && !cancelled; i++) {
          setActive(i);
          await sleep(1000);
          if (steps[i].approval) { setWaiting(true); await sleep(1400); setWaiting(false); }
        }
        setActive(steps.length);
        window.clearInterval(clock);
        await sleep(4500);
      }
      running = false;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !running) run();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); timers.forEach(clearTimeout); window.clearInterval(clock); };
  }, [message, steps]);

  const done = Math.max(0, Math.min(active, steps.length));
  const approvals = steps.slice(0, done).filter((s) => s.approval).length;

  return (
    <figure ref={ref} className="section-dark relative my-10 overflow-hidden rounded-[1.5rem] p-6 text-white shadow-[0_30px_80px_-30px_rgb(31_10_77/0.6)] sm:p-8">
      {/* Grid backdrop and glow, same motif as the home hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#f0437a]/20 blur-3xl" />

      <figcaption className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
        <span className="font-display text-lg font-bold">{title}</span>
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-600">
          <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-success" /></span>
          Live demo
        </span>
      </figcaption>

      <div className="relative grid items-center gap-6 md:grid-cols-[1fr_7rem_1.3fr]">
        {/* Incoming message */}
        <div className="rounded-2xl rounded-bl-sm border border-white/15 bg-white/[0.07] p-4 text-sm leading-relaxed">
          <p className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-bold tracking-wider text-success uppercase"><MessageCircle className="size-3.5" aria-hidden />{channel}</p>
          <p className="min-h-[3.2em]">
            {message.slice(0, typed)}
            {typed < message.length && <span aria-hidden className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-0.5 animate-[nv-blink_1s_steps(1)_infinite] bg-white" />}
          </p>
        </div>

        {/* Agent core */}
        <div aria-hidden className="relative mx-auto grid size-28 place-items-center">
          <span className="absolute inset-3 animate-soft-pulse rounded-full bg-[radial-gradient(circle,rgb(240_67_122/0.5),transparent_70%)]" />
          <span className="absolute inset-0 animate-[spin_4s_linear_infinite] rounded-full bg-[conic-gradient(#c084fc,#f0437a,#ff9a3c,#c084fc)] [mask:radial-gradient(farthest-side,transparent_calc(100%-5px),#000_calc(100%-4px))]" />
          <span className="text-gradient relative font-display text-3xl font-extrabold">AI</span>
          <span className="absolute -bottom-6 text-[0.65rem] font-bold tracking-[0.2em] text-white/80">AGENT</span>
        </div>

        {/* Steps */}
        <ol className="flex flex-col gap-2">
          {steps.map((s, i) => {
            const state = i < active ? "done" : i === active ? (waiting && s.approval ? "wait" : "run") : "todo";
            return (
              <li key={s.label} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition duration-500 ${
                state === "todo" ? "translate-x-1.5 border-white/10 bg-white/[0.04] opacity-40"
                : state === "run" ? "border-[#ff9a3c]/70 bg-white/[0.07]"
                : state === "wait" ? "border-brand-600 bg-brand-600/15"
                : "border-white/15 bg-white/[0.07]"}`}>
                <span className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${
                  state === "done" ? "border-success bg-success text-night-950"
                  : state === "run" ? "animate-spin border-[#ff9a3c] border-t-transparent"
                  : state === "wait" ? "border-brand-600" : "border-white/35"}`}>
                  {state === "done" && <Check className="size-3" strokeWidth={4} aria-hidden />}
                </span>
                <span className="flex-1">
                  {s.label}
                  {s.approval && (state === "wait" || state === "done") && (
                    <span className="ml-2 inline-block animate-rise rounded-full bg-success px-2 py-0.5 text-[0.65rem] font-bold text-night-950">{s.approval} ✓</span>
                  )}
                </span>
                <span className="hidden shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] font-semibold text-brand-600 sm:inline">{s.tool}</span>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="relative mt-6 flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/70">
        <span>Steps done: <b className="text-white tabular-nums">{done}/{steps.length}</b></span>
        <span>Human approvals: <b className="text-white tabular-nums">{approvals}</b></span>
        {elapsed !== null && <span>Time: <b className="text-white tabular-nums">{elapsed.toFixed(1)}s</b></span>}
      </p>
    </figure>
  );
}
