"use client";

import { useEffect, useRef, useState } from "react";
import { Check, GitBranch, MessageSquare, Wrench } from "lucide-react";
import type { RelayAgent } from "@/types/content";
import "./AgentRelay.css";

const icons = [MessageSquare, GitBranch, Wrench];

type Props = {
  agents: RelayAgent[];
  contextLabel: string;
  contextTitle: string;
  chips: string[];
  outcomeTitle: string;
  outcomeText: string;
  caption: string;
};

/**
 * Three agents hand a job along: each card ticks its steps, its dashed line lights up into the shared record,
 * and the outcome turns "Resolved". Loops only while on screen. The server HTML shows the finished state;
 * visitors who prefer reduced motion keep that still version.
 */
export function AgentRelay({ agents, contextLabel, contextTitle, chips, outcomeTitle, outcomeText, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const offsets = agents.map((_, i) => agents.slice(0, i).reduce((n, a) => n + a.steps.length, 0));
  const total = agents.reduce((n, a) => n + a.steps.length, 0);
  const [done, setDone] = useState(total); // steps finished so far, across all agents
  const [running, setRunning] = useState(false); // the step at index `done` is in progress
  const [win, setWin] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false, visible = false, looping = false;
    const timers: number[] = [];
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    const steps = agents.flatMap((a, i) => a.steps.map((st, j) => ({ approval: !!st.approval, lastOfAgent: j === a.steps.length - 1, agent: i })));

    const loop = async () => {
      looping = true;
      while (!cancelled && visible) {
        setDone(0); setRunning(false); setWin(false);
        await sleep(600);
        for (let k = 0; k < steps.length && !cancelled; k++) {
          setDone(k); setRunning(true);
          await sleep(steps[k].approval ? 1300 : 750);
          setRunning(false); setDone(k + 1);
          if (steps[k].lastOfAgent) await sleep(450);
        }
        if (cancelled) break;
        setWin(true);
        await sleep(3500);
      }
      looping = false;
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !looping) loop(); }, { threshold: 0.3 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); timers.forEach(clearTimeout); };
  }, [agents]);

  const completeCount = agents.filter((a, i) => done >= offsets[i] + a.steps.length).length;

  return (
    <figure className={"nv-relay-wrap"}>
      <div ref={ref}>
        <div className={"nv-relay-cards"}>
          {agents.map((a, i) => {
            const Icon = icons[i % icons.length];
            const complete = done >= offsets[i] + a.steps.length;
            const active = running && done >= offsets[i] && done < offsets[i] + a.steps.length;
            return (
              <div key={a.title} className={`${"nv-relay-dark"} ${"nv-relay-card"} ${active ? "nv-relay-active" : ""} ${complete ? "nv-relay-complete" : ""}`}>
                <span className={"nv-relay-time"}>{a.time}</span>
                <div className={"nv-relay-top"}>
                  <div className={"nv-relay-icon"}><Icon className="size-[18px]" aria-hidden /></div>
                  <div><span className={"nv-relay-role"}>{a.role}</span><p className={"nv-relay-title"}>{a.title}</p></div>
                </div>
                <p className={"nv-relay-text"}>{a.text}</p>
                <ul className={"nv-relay-steps"}>
                  {a.steps.map((st, j) => {
                    const k = offsets[i] + j;
                    const state = k < done ? "nv-relay-ok" : running && k === done ? "nv-relay-run" : "";
                    return (
                      <li key={st.label} className={`${"nv-relay-step"} ${state}`}>
                        <span className={"nv-relay-dot"}>{k < done && <Check className="size-3" strokeWidth={3.5} aria-hidden />}</span>
                        {st.label}
                        {st.approval && <span className={"nv-relay-approval"}>{st.approval}</span>}
                      </li>
                    );
                  })}
                </ul>
                <div className={"nv-relay-foot"}><b>{a.value}</b><span>{a.valueLabel}</span></div>
              </div>
            );
          })}
        </div>

        <svg className={"nv-relay-lines"} viewBox="0 0 700 110" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="nv-relay-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#c084fc" /><stop offset=".55" stopColor="#f0437a" /><stop offset="1" stopColor="#ff9a3c" />
            </linearGradient>
          </defs>
          {["M117 0 C117 70, 350 40, 350 108", "M350 0 V108", "M583 0 C583 70, 350 40, 350 108"].map((d, i) => (
            <path key={d} d={d} className={i < completeCount ? "nv-relay-live" : ""} />
          ))}
        </svg>

        <div className={"nv-relay-bottom"}>
          <div className={"nv-relay-dark"}>
            <div className={"nv-relay-ctxTop"}>
              <div className={"nv-relay-target"} aria-hidden />
              <div><span className={"nv-relay-kicker"}>{contextLabel}</span><p className={"nv-relay-boxTitle"}>{contextTitle}</p></div>
              <span className={"nv-relay-count"}>{completeCount} of {agents.length} agents done</span>
            </div>
            <div className={"nv-relay-chips"}>
              {chips.map((c, i) => <span key={c} className={`${"nv-relay-chip"} ${i < completeCount ? "nv-relay-chipOn" : ""}`}>{c}</span>)}
            </div>
          </div>
          <div className={"nv-relay-arrow"} aria-hidden><svg width="36" height="20" viewBox="0 0 36 20"><path d="M2 10H30M24 4l7 6-7 6" /></svg></div>
          <div className={`${"nv-relay-dark"} ${"nv-relay-out"} ${win ? "nv-relay-win" : ""}`}>
            <div className={"nv-relay-tick"}><Check className="size-5" strokeWidth={3} aria-hidden /></div>
            <div><span className={"nv-relay-kicker"}>Outcome</span><p className={"nv-relay-boxTitle"}>{outcomeTitle}</p><p className={"nv-relay-outText"}>{outcomeText}</p></div>
            <span className={"nv-relay-pill"}>{win ? "Resolved" : "Waiting"}</span>
          </div>
        </div>
      </div>
      <figcaption className={"nv-relay-caption"}>{caption}</figcaption>
    </figure>
  );
}
