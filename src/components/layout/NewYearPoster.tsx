"use client";

// New Year poster content, shown inside the HolidayGreeting dialog when the season has `newYear` set.
// Real canvas fireworks (rockets that rise, burst and fall with trails), a glowing year that drops in digit by digit,
// a gold ribbon and tagline, service chips, a countdown to midnight and the team sign-off.
// Reduced-motion users get a still version without the canvas.
import type { CSSProperties, Ref } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Bot, CalendarCheck, Cloud, MonitorSmartphone, PartyPopper } from "lucide-react";
import type { HolidaySeason } from "@/content/holiday";
import { Fireworks } from "@/components/ui/Fireworks";
import "./NewYearPoster.css";

const icons = { ai: Bot, saas: Cloud, web: MonitorSmartphone, marketing: BarChart3 };
const pad = (n: number) => String(n).padStart(2, "0");

type Props = {
  g: HolidaySeason;
  ny: NonNullable<HolidaySeason["newYear"]>;
  isNewYear: boolean;
  countdown: { d: number; h: number; m: number; s: number } | null;
  signers: { name: string; short: string; photo?: string; role?: string }[];
  buttonRef: Ref<HTMLAnchorElement>;
  onCta: () => void;
  onEnter: () => void;
};

export function NewYearPoster({ g, ny, isNewYear, countdown: c, signers, buttonRef, onCta, onEnter }: Props) {
  const boxes = c ? ([...(c.d > 0 ? [["d", "Days"]] : []), ["h", "Hours"], ["m", "Mins"], ["s", "Secs"]] as ["d" | "h" | "m" | "s", string][]) : [];
  return (
    <>
      <div className="nv-ny-glow" aria-hidden />
      <div className="nv-ny-circuit" aria-hidden />
      <Fireworks intense={isNewYear} className="nv-ny-canvas" />

      <div className="nv-ny-content">
        <div className="nv-ny-col">
        <div className="nv-ny-logo">
          <Image src="/brand/logo-header-white.webp" alt="Next Vision Technologies" width={211} height={44} />
        </div>

        <svg className="nv-ny-ribbon" viewBox="0 0 320 62" role="img" aria-label={ny.ribbon}>
          <defs>
            <linearGradient id="nv-ny-rib" x1="0" x2="1"><stop offset="0" stopColor="#3b1d0c" /><stop offset=".5" stopColor="#5a2a10" /><stop offset="1" stopColor="#3b1d0c" /></linearGradient>
            <linearGradient id="nv-ny-gold" x1="0" x2="1"><stop offset="0" stopColor="#ffb347" /><stop offset=".5" stopColor="#ffe3a3" /><stop offset="1" stopColor="#ff9a3c" /></linearGradient>
          </defs>
          <path d="M4 18 H40 V50 H4 L16 34 Z M316 18 H280 V50 H316 L304 34 Z" fill="#2a1408" stroke="url(#nv-ny-gold)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M34 8 Q160 -2 286 8 V44 Q160 34 34 44 Z" fill="url(#nv-ny-rib)" stroke="url(#nv-ny-gold)" strokeWidth="2" strokeLinejoin="round" />
          <text x="160" y="33" textAnchor="middle" fill="url(#nv-ny-gold)">{ny.ribbon.toUpperCase()}</text>
        </svg>

        <h2 id="holiday-title" className="nv-ny-year" aria-label={`${ny.ribbon} ${ny.year}`}>
          {ny.year.split("").map((d, i) => (
            <span key={i} className="nv-ny-digit" style={{ "--i": i } as CSSProperties} aria-hidden>{d}</span>
          ))}
        </h2>

        <p className="nv-ny-tagline">{ny.tagline}</p>
        <p className="nv-ny-line">{ny.line}</p>
        <p className="nv-ny-points">{ny.points.map((p, i) => <span key={p}>{i > 0 && <i aria-hidden>•</i>}{p}</span>)}</p>

        {c ? (
          <div className="nv-ny-count" aria-label={`${ny.countdownLabel} ${c.d} days ${c.h} hours ${c.m} minutes`}>
            <span className="nv-ny-count-label">{ny.countdownLabel}</span>
            <div className="nv-ny-count-row" aria-hidden>
              {boxes.map(([k, label]) => (
                <span key={k} className="nv-ny-count-box"><b>{k === "d" ? c[k] : pad(c[k])}</b><small>{label}</small></span>
              ))}
            </div>
          </div>
        ) : isNewYear ? (
          <p className="nv-ny-welcome"><PartyPopper className="size-4" aria-hidden /> {ny.welcome}</p>
        ) : null}
        </div>
        <div className="nv-ny-col">

        {signers.length > 0 && (
          <div className="nv-ny-team">
            <span className="nv-ny-team-label">{g.signOff} our team</span>
            <ul>
              {signers.map((s, i) => (
                <li key={s.name} style={{ "--i": i } as CSSProperties}>
                  <span className="nv-ny-photo"><Image src={s.photo!} alt={`${s.name}, ${s.role ?? ""}`} width={128} height={128} /></span>
                  <b>{s.name}</b>
                  {s.role && <small>{s.role}</small>}
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul className="nv-ny-services">
          {ny.services.map((s, i) => {
            const Icon = icons[s.icon];
            return <li key={s.label} style={{ "--i": i } as CSSProperties}><Icon className="size-4" aria-hidden />{s.label}</li>;
          })}
        </ul>

        <p className="nv-ny-message">{ny.message}</p>

        <div className="nv-ny-actions">
          <Link ref={buttonRef} href={g.cta.href} className="nv-ny-button" onClick={onCta}>
            <CalendarCheck className="size-4" aria-hidden /> {g.cta.label}
          </Link>
          <button type="button" className="nv-ny-ghost" onClick={onEnter}>
            {g.button} <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>

        </div>
      </div>
    </>
  );
}
