"use client";

import { useEffect, useRef } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { RichText } from "@/components/ui/RichText";

type Stat = { value: number; suffix?: string; when: string; label: string };

/**
 * Research numbers for blog posts. Cards rise in one after another and the numbers count up when scrolled into view;
 * a logo-gradient bar fills under each card. Everything is visible in the server HTML and for reduced-motion visitors.
 */
export function StatsRow({ items, source }: { items: Stat[]; source?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "";
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      delete el.dataset.armed; // cards and bars transition back to their normal state
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="my-10">
      <div ref={ref} className="group grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((s, i) => (
          <div key={s.label} style={{ transitionDelay: `${i * 120}ms` }}
            className="relative overflow-hidden rounded-2xl border border-line bg-card p-5 shadow-card transition duration-700 ease-out hover:-translate-y-1 hover:shadow-lift group-data-[armed]:translate-y-4 group-data-[armed]:opacity-0">
            <CountUp value={s.value} suffix={s.suffix} delay={i * 120} className="text-gradient font-display text-4xl leading-none font-extrabold" />
            <span className="mt-3 block w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-[0.7rem] font-bold text-brand-700">{s.when}</span>
            <p className="!mt-2.5 !mb-0 text-sm leading-snug !text-muted">{s.label}</p>
            <span aria-hidden className="bg-logo-gradient absolute inset-x-0 bottom-0 h-1 origin-left transition-transform delay-300 duration-[1400ms] ease-out group-data-[armed]:scale-x-0" />
          </div>
        ))}
      </div>
      {source && <figcaption className="mt-3 text-sm text-muted"><RichText text={source} /></figcaption>}
    </figure>
  );
}
