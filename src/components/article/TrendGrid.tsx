"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Boxes, FileCheck2, Globe, Megaphone, MessageCircle, Search, ShieldCheck, Smartphone, Sparkles, Workflow } from "lucide-react";
import type { TrendItem } from "@/types/content";
import "./TrendGrid.css";

const icons = { agent: Bot, automation: Workflow, chat: MessageCircle, saas: Boxes, search: Search, web: Globe, app: Smartphone, marketing: Megaphone, invoice: FileCheck2, security: ShieldCheck };

type Props = { title: string; items: TrendItem[]; caption: string };

/**
 * Animated grid of trends for blog posts: a scanning header, then numbered cards that rise in one by one,
 * each linking to the matching service. Replays each time it comes back into view.
 * The server HTML shows every card, and reduced-motion visitors keep that still version.
 */
export function TrendGrid({ title, items, caption }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"still" | "wait" | "on">("still");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setState(e.isIntersecting ? "on" : "wait"), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="nv-tg not-prose" data-state={state}>
      <div className="nv-tg-card">
        <div className="nv-tg-head">
          <span className="nv-tg-kicker"><Sparkles className="size-3.5" aria-hidden /> {title}</span>
          <span className="nv-tg-scan" aria-hidden />
        </div>
        <ol className="nv-tg-list">
          {items.map((t, i) => {
            const Icon = icons[t.icon];
            return (
              <li key={t.title} style={{ "--i": i } as CSSProperties}>
                <Link href={t.href} className="nv-tg-item">
                  <span className="nv-tg-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <span className="nv-tg-icon" aria-hidden><Icon className="size-5" /></span>
                  <b>{t.title}</b>
                  <span className="nv-tg-text">{t.text}</span>
                  <span className="nv-tg-chip">{t.label} <ArrowUpRight className="size-3.5" aria-hidden /></span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="nv-tg-caption">{caption}</figcaption>
    </figure>
  );
}
