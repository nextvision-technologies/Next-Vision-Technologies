"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { sendGTMEvent } from "@next/third-parties/google";
import { ArrowRight, CalendarCheck, X } from "lucide-react";
import { holidaySeasons, type HolidaySeason } from "@/content/holiday";
import { team } from "@/content/team";
import { NewYearPoster } from "./NewYearPoster";
import "./HolidayGreeting.css";

// Fixed (not random) positions so the snow and fireworks look the same on every render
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
const bursts = [
  { left: "18%", top: "22%", color: "#f0437a", delay: "0s" },
  { left: "80%", top: "18%", color: "#ff9a3c", delay: "-.8s" },
  { left: "30%", top: "62%", color: "#c084fc", delay: "-1.5s" },
  { left: "74%", top: "58%", color: "#fde68a", delay: "-.4s" },
  { left: "52%", top: "10%", color: "#4ade80", delay: "-1.1s" },
];
const stars = [{ l: "16%", t: "30%" }, { l: "84%", t: "34%" }, { l: "8%", t: "70%" }, { l: "92%", t: "78%" }, { l: "50%", t: "6%" }];

const pad = (n: number) => String(n).padStart(2, "0");
const track = (event: string, season: string) => { try { sendGTMEvent({ event, holiday_season: season }); } catch { /* GTM not loaded */ } };

/** Typewriter: types the text, holds it, deletes it and types it again. Reduced-motion users get the full text. */
function useTypewriter(text: string) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!text) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => setCount(text.length), 0);
      return () => window.clearTimeout(t);
    }
    let n = 0, deleting = false, t = 0;
    const step = () => {
      if (!deleting) {
        n += 1; setCount(n);
        if (n >= text.length) { deleting = true; t = window.setTimeout(step, 3500); return; }
        t = window.setTimeout(step, 110);
      } else {
        n -= 1; setCount(n);
        if (n <= 0) { deleting = false; t = window.setTimeout(step, 500); return; }
        t = window.setTimeout(step, 50);
      }
    };
    t = window.setTimeout(step, 400);
    return () => window.clearTimeout(t);
  }, [text]);
  return Math.min(count, text.length);
}

/** Seconds left until the new year; ticks every second while mounted */
function useCountdown(target: string | undefined) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!target) return;
    const end = new Date(target).getTime();
    const tick = () => setLeft(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(id); };
  }, [target]);
  return left;
}
const split = (s: number) => ({ d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 });

/** Santa on his sleigh with two reindeer (original drawing); flies across the top of the card */
function SantaSleigh() {
  const deer = (x: number, nose: string) => (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="14" cy="24" rx="11" ry="5.5" fill="#92400e" />
      <path d="M6 28 L2 37 M10 29 L9 38 M18 29 L21 37 M22 27 L27 35" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M23 21 Q26 14 29 13" stroke="#92400e" strokeWidth="4" strokeLinecap="round" fill="none" />
      <ellipse cx="31" cy="12" rx="4.8" ry="3.4" fill="#92400e" />
      <circle cx="36" cy="12.5" r="1.9" fill={nose} />
      <circle cx="31.5" cy="10.8" r=".8" fill="#fff" />
      <path d="M28 9 L25 3 M26.5 6 L23 5 M30 9 L31 2 M30.6 5 L34 3" stroke="#fde68a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </g>
  );
  return (
    <svg className="nv-xmas-santa" viewBox="0 0 170 44" aria-hidden>
      {/* reins */}
      <path d="M40 16 Q70 26 96 22 Q114 19 128 22" fill="none" stroke="#fbbf24" strokeWidth=".9" />
      {/* sleigh */}
      <path d="M8 38 H58 Q66 38 64 32" fill="none" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 34 V38 M50 34 V38" stroke="#fbbf24" strokeWidth="1.6" />
      <path d="M4 18 Q4 34 16 34 H52 Q60 34 60 24 L48 24 Q44 24 42 18 Z" fill="#dc2626" />
      <path d="M8 22 H40" stroke="#fde68a" strokeWidth="1.4" />
      {/* gift sack */}
      <circle cx="13" cy="14" r="7" fill="#7c3aed" />
      <path d="M10 8 L13 5 L16 8" stroke="#fde68a" strokeWidth="1.4" fill="none" />
      {/* Santa */}
      <path d="M24 24 Q24 12 32 11 Q40 12 40 24 Z" fill="#dc2626" />
      <rect x="24" y="19" width="16" height="2.4" fill="#1f2937" />
      <circle cx="32" cy="8" r="4.2" fill="#fcd9b8" />
      <path d="M27.6 8.5 Q32 17 36.4 8.5 Q32 11 27.6 8.5 Z" fill="#fff" />
      <path d="M27.5 6.5 Q31 -1 38 3.5 L41 7 L36 5 Q32 4.5 36.5 6.5 Z" fill="#dc2626" />
      <rect x="27.2" y="5.4" width="9.6" height="2.2" rx="1.1" fill="#fff" />
      <circle cx="41.5" cy="7.5" r="1.8" fill="#fff" />
      {deer(92, "#3f2a1a")}
      {deer(128, "#ef4444")}
    </svg>
  );
}

/**
 * Seasonal greeting (dates and wording in src/content/holiday.ts):
 * - the full card opens on every site open / refresh, with a live New Year countdown, a free-consultation button and team photos;
 *   from midnight on New Year it switches to New Year wording and fireworks;
 * - once the card closes, a small banner stays at the bottom (closable for that visit);
 * - views and clicks go to Google Tag Manager as holiday_* events.
 */
export function HolidayGreeting() {
  const [g, setSeason] = useState<HolidaySeason | null>(null);
  const [mode, setMode] = useState<"card" | "banner" | null>(null);
  const [closing, setClosing] = useState(false);
  const [held, setHeld] = useState(false); // visitor is reading: stop the auto-close
  const [nyActive, setNyActive] = useState(false); // New Year poster instead of the Christmas one
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const left = useCountdown(g?.newYearAt);
  const isNewYear = left === 0;
  const title = g ? (isNewYear ? g.newYearTitle : g.title) : "";
  const typed = useTypewriter(mode === "card" && !nyActive ? title : "");

  const close = useCallback((how: string) => {
    if (g) track(`holiday_card_${how}`, g.id);
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      let barClosed = false;
      try { barClosed = !!(g && sessionStorage.getItem(`nv-holiday-${g.id}-bar-closed`)); } catch { /* ignore */ }
      setMode(barClosed ? null : "banner");
      if (g && !barClosed) track("holiday_banner_view", g.id);
    }, 350);
  }, [g]);

  // Decide on the client only (the date depends on the visitor), after the page has painted
  useEffect(() => {
    const now = Date.now();
    const season = holidaySeasons.find((s) => now >= new Date(s.from).getTime() && now <= new Date(s.until + ":59").getTime());
    if (!season) return;
    const t = window.setTimeout(() => {
      setSeason(season); setMode("card");
      setNyActive(!!season.newYear && Date.now() >= new Date(season.newYear.from).getTime());
      track("holiday_card_view", season.id);
    }, 700);
    return () => window.clearTimeout(t);
  }, []);

  // Card: lock scroll, Esc closes, auto-close unless the visitor is reading it
  useEffect(() => {
    if (mode !== "card" || !g) return;
    buttonRef.current?.focus({ preventScroll: true }); // keep the poster scrolled to the top
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close("close"); };
    window.addEventListener("keydown", onKey);
    const auto = held ? 0 : window.setTimeout(() => close("auto_close"), g.autoCloseSeconds * 1000);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); window.clearTimeout(auto); };
  }, [mode, close, g, held]);

  if (!mode || !g) return null;
  const c = left != null && left > 0 ? split(left) : null;

  if (mode === "banner") {
    const hideBar = () => {
      track("holiday_banner_close", g.id);
      try { sessionStorage.setItem(`nv-holiday-${g.id}-bar-closed`, "1"); } catch { /* ignore */ }
      setMode(null);
    };
    return (
      <div className="nv-xmas-bar" role="region" aria-label="Season's greetings">
        <span className="nv-xmas-bar-icon" aria-hidden>{isNewYear || nyActive ? "🎆" : "🎄"}</span>
        <p className="nv-xmas-bar-text">
          {isNewYear || nyActive ? g.banner.newYearText : g.banner.text}
          {c && <span className="nv-xmas-bar-count"> · New Year in {c.d > 0 ? `${c.d}d ` : ""}{pad(c.h)}h {pad(c.m)}m</span>}
        </p>
        <Link href={g.cta.href} className="nv-xmas-bar-cta" onClick={() => { track("holiday_banner_cta_click", g.id); hideBar(); }}>
          {g.banner.cta} <ArrowRight className="size-3.5" aria-hidden />
        </Link>
        <button type="button" className="nv-xmas-bar-close" onClick={hideBar} aria-label="Close banner"><X className="size-3.5" /></button>
      </div>
    );
  }

  const signers = g.signers.map((s) => { const m = team.find((t) => t.name === s.name); return { ...s, photo: m?.photo, role: m?.role }; }).filter((s) => s.photo);
  const names = signers.map((s) => s.short);
  const nameList = names.length > 1 ? `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}` : names[0];

  const ctaClick = () => { track("holiday_card_cta_click", g.id); setClosing(true); window.setTimeout(() => setMode(null), 350); };

  if (nyActive && g.newYear) {
    return (
      <div className={`nv-xmas-backdrop ${closing ? "nv-xmas-closing" : ""}`} onClick={() => close("close")}>
        <div role="dialog" aria-modal="true" aria-labelledby="holiday-title" className="nv-xmas-poster nv-ny-poster"
          onClick={(e) => e.stopPropagation()} onMouseEnter={() => setHeld(true)} onFocus={() => setHeld(true)} onTouchStart={() => setHeld(true)}>
          <button type="button" className="nv-xmas-close" onClick={() => close("close")} aria-label="Close greeting"><X className="size-4" /></button>
          <NewYearPoster g={g} ny={g.newYear} isNewYear={isNewYear} countdown={c} signers={signers}
            buttonRef={buttonRef} onCta={ctaClick} onEnter={() => close("enter_click")} />
          {!held && <span className="nv-xmas-timer" style={{ "--t": `${g.autoCloseSeconds}s` } as CSSProperties} aria-hidden />}
        </div>
      </div>
    );
  }

  return (
    <div className={`nv-xmas-backdrop ${closing ? "nv-xmas-closing" : ""}`} onClick={() => close("close")}>
      <div role="dialog" aria-modal="true" aria-labelledby="holiday-title" className="nv-xmas-poster"
        onClick={(e) => e.stopPropagation()} onMouseEnter={() => setHeld(true)} onFocus={() => setHeld(true)} onTouchStart={() => setHeld(true)}>
        {isNewYear ? (
          <div className="nv-xmas-fireworks" aria-hidden>
            {bursts.map((b) => (
              <span key={b.left} className="nv-xmas-burst" style={{ left: b.left, top: b.top, "--c": b.color, animationDelay: b.delay } as CSSProperties}>
                {Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--a": `${i * 30}deg`, animationDelay: b.delay } as CSSProperties} />)}
              </span>
            ))}
          </div>
        ) : (
          <div className="nv-xmas-snow" aria-hidden>
            {flakes.map((f, i) => (
              <span key={i} className="nv-xmas-flake"
                style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s`, "--drift": `${f.drift}px` } as CSSProperties} />
            ))}
          </div>
        )}
        <div className="nv-xmas-stars" aria-hidden>
          {stars.map((st, i) => <span key={i} className="nv-xmas-star" style={{ left: st.l, top: st.t, animationDelay: `${-i * 0.5}s` }}>✦</span>)}
        </div>
        {!isNewYear && (
          <div className="nv-xmas-ornaments" aria-hidden>
            {ornaments.map((o) => (
              <span key={o.left} className="nv-xmas-ornament" style={{ left: o.left, animationDelay: o.delay, "--s": `${o.size}px`, "--c": o.color } as CSSProperties}>
                <i style={{ height: o.line }} /><b />
              </span>
            ))}
          </div>
        )}

        {!isNewYear && <SantaSleigh />}

        <button type="button" className="nv-xmas-close" onClick={() => close("close")} aria-label="Close greeting"><X className="size-4" /></button>

        <div className="nv-xmas-content">
          <Image src="/brand/logo-header-white.webp" alt="Next Vision Technologies" width={211} height={44} className="nv-xmas-logo" />
          <span className="nv-xmas-kicker">{g.kicker}</span>
          <h2 id="holiday-title" className="nv-xmas-title" aria-label={title}>
            <span className="nv-xmas-title-space" aria-hidden>{title}</span>
            <span className="nv-xmas-typed" aria-hidden><span className="nv-xmas-gradient">{title.slice(0, typed)}</span><span className="nv-xmas-caret" /></span>
          </h2>
          <p className="nv-xmas-subtitle">{isNewYear ? g.newYearSubtitle : g.subtitle}</p>

          {c && (
            <div className="nv-xmas-count" aria-label={`${g.countdownLabel} ${c.d} days ${c.h} hours ${c.m} minutes`}>
              <span className="nv-xmas-count-label">{g.countdownLabel}</span>
              <div className="nv-xmas-count-row" aria-hidden>
                {([["d", "Days"], ["h", "Hours"], ["m", "Mins"], ["s", "Secs"]] as const).map(([k, label]) => (
                  <span key={k} className="nv-xmas-count-box"><b>{k === "d" ? c[k] : pad(c[k])}</b><small>{label}</small></span>
                ))}
              </div>
            </div>
          )}

          <p className="nv-xmas-message">{g.message}</p>
          <div className="nv-xmas-actions">
            <Link ref={buttonRef} href={g.cta.href} className="nv-xmas-button"
              onClick={ctaClick}>
              <CalendarCheck className="size-4" aria-hidden /> {g.cta.label}
            </Link>
            <button type="button" className="nv-xmas-ghost" onClick={() => close("enter_click")}>
              {g.button} <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>

          {signers.length > 0 && (
            <div className="nv-xmas-sign">
              <span className="nv-xmas-faces" aria-hidden>
                {signers.map((s) => <Image key={s.name} src={s.photo!} alt="" width={64} height={64} />)}
              </span>
              <span>{g.signOff} <b>{nameList}</b></span>
            </div>
          )}
        </div>
        {!held && <span className="nv-xmas-timer" style={{ "--t": `${g.autoCloseSeconds}s` } as CSSProperties} aria-hidden />}
      </div>
    </div>
  );
}
