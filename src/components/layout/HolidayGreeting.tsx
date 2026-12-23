"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import { holidaySeasons, type HolidaySeason } from "@/content/holiday";
import "./HolidayGreeting.css";


// Fixed (not random) positions so the snow looks the same on every render
const flakes = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 4),
  duration: 6 + ((i * 7) % 6),
  delay: -((i * 13) % 10),
  drift: ((i % 5) - 2) * 14,
}));
const ornaments = [
  { left: "9%", line: 34, size: 18, color: "#f0437a", delay: "0s" },
  { left: "22%", line: 58, size: 13, color: "#ff9a3c", delay: "-.8s" },
  { left: "71%", line: 20, size: 15, color: "#c084fc", delay: "-1.6s" },
  { left: "79%", line: 26, size: 20, color: "#f0437a", delay: "-2.2s" },
];
const stars = [{ l: "16%", t: "30%" }, { l: "84%", t: "34%" }, { l: "8%", t: "70%" }, { l: "92%", t: "78%" }, { l: "50%", t: "6%" }];

/**
 * Seasonal greeting poster: opens once per visitor during the dates in `src/content/holiday.ts`,
 * closes by itself after a few seconds (or with the button, the X, Esc or a click outside), then the site carries on.
 */
export function HolidayGreeting() {
  const [g, setSeason] = useState<HolidaySeason | null>(null);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => setOpen(false), 350);
  }, []);

  // Decide on the client only (dates and "already seen" depend on the visitor), after the page has painted
  useEffect(() => {
    // Dates without a time zone are read in the visitor's local time
    const now = Date.now();
    const season = holidaySeasons.find((s) => now >= new Date(s.from).getTime() && now <= new Date(s.until + ":59").getTime());
    if (!season) return;
    const storageKey = `nv-holiday-${season.id}`;
    try {
      if (localStorage.getItem(storageKey)) return;
      localStorage.setItem(storageKey, "1");
    } catch {
      return; // storage blocked: skip the poster rather than show it on every page
    }
    const t = window.setTimeout(() => { setSeason(season); setOpen(true); }, 700);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open || !g) return;
    buttonRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    const auto = window.setTimeout(close, g.autoCloseSeconds * 1000);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); window.clearTimeout(auto); };
  }, [open, close, g]);

  if (!open || !g) return null;

  return (
    <div className={`${"nv-xmas-backdrop"} ${closing ? "nv-xmas-closing" : ""}`} onClick={close}>
      <div role="dialog" aria-modal="true" aria-labelledby="holiday-title" className={"nv-xmas-poster"} onClick={(e) => e.stopPropagation()}>
        <div className={"nv-xmas-snow"} aria-hidden>
          {flakes.map((f, i) => (
            <span key={i} className={"nv-xmas-flake"}
              style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s`, "--drift": `${f.drift}px` } as CSSProperties} />
          ))}
        </div>
        <div className={"nv-xmas-stars"} aria-hidden>
          {stars.map((st, i) => <span key={i} className={"nv-xmas-star"} style={{ left: st.l, top: st.t, animationDelay: `${-i * 0.5}s` }}>✦</span>)}
        </div>
        <div className={"nv-xmas-ornaments"} aria-hidden>
          {ornaments.map((o) => (
            <span key={o.left} className={"nv-xmas-ornament"} style={{ left: o.left, animationDelay: o.delay, "--s": `${o.size}px`, "--c": o.color } as CSSProperties}>
              <i style={{ height: o.line }} /><b />
            </span>
          ))}
        </div>

        <button type="button" className={"nv-xmas-close"} onClick={close} aria-label="Close greeting"><X className="size-4" /></button>

        <div className={"nv-xmas-content"}>
          <Image src="/brand/logo-header-white.webp" alt="Next Vision Technologies" width={211} height={44} className={"nv-xmas-logo"} />
          <span className={"nv-xmas-kicker"}>{g.kicker}</span>
          <h2 id="holiday-title" className={"nv-xmas-title"}>{g.title}</h2>
          <p className={"nv-xmas-subtitle"}>{g.subtitle}</p>
          <p className={"nv-xmas-message"}>{g.message}</p>
          <button ref={buttonRef} type="button" className={"nv-xmas-button"} onClick={close}>
            {g.button} <ArrowRight className="size-4" />
          </button>
        </div>
        <span className={"nv-xmas-timer"} style={{ "--t": `${g.autoCloseSeconds}s` } as CSSProperties} aria-hidden />
      </div>
    </div>
  );
}
