"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Search, Send, ShieldCheck, Sparkles } from "lucide-react";
import type { BuyingItem } from "@/types/content";
import "./GuidedBuying.css";

type Props = { title: string; query: string; items: BuyingItem[]; checks: string[]; result: string; caption: string };

/**
 * Animated guided buying portal for blog posts: an employee types what they need, approved items from preferred
 * suppliers appear, AI recommends one, the company rules are checked and the request goes for approval.
 * Loops only while on screen. The server HTML shows the finished state; reduced-motion visitors keep it still.
 */
export function GuidedBuying({ title, query, items, checks, result, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(query.length);
  const [shown, setShown] = useState(items.length); // result rows visible
  const [picked, setPicked] = useState(true); // AI recommendation highlighted
  const [passed, setPassed] = useState(checks.length); // policy checks ticked
  const [sent, setSent] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false, visible = false, looping = false;
    const timers: number[] = [];
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

    const loop = async () => {
      looping = true;
      while (!cancelled && visible) {
        setTyped(0); setShown(0); setPicked(false); setPassed(0); setSent(false);
        await sleep(600);
        for (let i = 1; i <= query.length && !cancelled; i++) { setTyped(i); await sleep(75); }
        await sleep(400);
        for (let i = 1; i <= items.length && !cancelled; i++) { setShown(i); await sleep(380); }
        await sleep(500); setPicked(true); await sleep(900);
        for (let i = 1; i <= checks.length && !cancelled; i++) { setPassed(i); await sleep(550); }
        await sleep(300); setSent(true);
        await sleep(4200);
      }
      looping = false;
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !looping) loop(); }, { threshold: 0.35 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); timers.forEach(clearTimeout); };
  }, [query, items, checks]);

  return (
    <figure className="nv-gb-wrap">
      <div ref={ref} className="nv-gb-panel">
        <div className="nv-gb-head">
          <b>{title}</b>
          <span className="nv-gb-live"><i />Live demo</span>
        </div>

        <div className="nv-gb-search" aria-label={`Search: ${query}`}>
          <Search aria-hidden />
          <span>{query.slice(0, typed)}<span className={`nv-gb-caret ${typed >= query.length ? "nv-gb-caret-done" : ""}`} aria-hidden /></span>
        </div>

        <ul className="nv-gb-items" aria-label="Approved items">
          {items.map((it, k) => (
            <li key={it.name} className={`nv-gb-item ${k < shown ? "nv-gb-in" : ""} ${picked && it.pick ? "nv-gb-pick" : ""}`}>
              <span className="nv-gb-thumb" aria-hidden>{it.name.charAt(0)}</span>
              <span className="nv-gb-name"><b>{it.name}</b><small>{it.supplier}</small></span>
              <span className="nv-gb-tags">
                {picked && it.pick && <span className="nv-gb-ai"><Sparkles aria-hidden />AI pick</span>}
                {it.note && <span className="nv-gb-note">{it.note}</span>}
              </span>
              <span className="nv-gb-price">{it.price}</span>
            </li>
          ))}
        </ul>

        <ul className="nv-gb-checks" aria-label="Company rules">
          {checks.map((c, k) => (
            <li key={c} className={k < passed ? "nv-gb-ok" : ""}>
              <span className="nv-gb-dot" aria-hidden>{k < passed && <Check strokeWidth={3.5} />}</span>{c}
            </li>
          ))}
        </ul>

        <div className={`nv-gb-result ${sent ? "nv-gb-sent" : ""}`} aria-live="off">
          <span className="nv-gb-stamp">{sent ? <ShieldCheck className="size-4" aria-hidden /> : <Send className="size-4" aria-hidden />}</span>
          <span>{sent ? <b>{result}</b> : "Building the purchase request…"}</span>
        </div>
      </div>
      <figcaption className="nv-gb-caption">{caption}</figcaption>
    </figure>
  );
}
