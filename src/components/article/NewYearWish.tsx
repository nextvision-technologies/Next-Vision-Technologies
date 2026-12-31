"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { team } from "@/content/team";
import { Fireworks } from "@/components/ui/Fireworks";
import "./NewYearWish.css";

type Props = { year: string; title: string; message: string; team: string[]; caption: string };

/**
 * New Year greeting card for blog posts: canvas fireworks, a glowing year, the team's message typed out
 * and the team signing it one by one. Animates only while on screen (replays each time it comes back into view).
 * The server HTML shows the finished card, and reduced-motion visitors keep that still version.
 */
export function NewYearWish({ year, title, message, team: names, caption }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [typed, setTyped] = useState(message.length);
  const [run, setRun] = useState(0); // bumps on each entry so the CSS animations replay

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) { setTyped(0); setRun((r) => r + 1); }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Typewriter for the message, restarted each time the card comes into view
  useEffect(() => {
    if (!run) return;
    let n = 0, t = 0;
    const step = () => {
      n += 2; setTyped(Math.min(n, message.length));
      if (n < message.length) t = window.setTimeout(step, 22);
    };
    t = window.setTimeout(step, 900);
    return () => window.clearTimeout(t);
  }, [run, message]);

  const people = names.map((n) => team.find((m) => m.name === n)).filter((m): m is NonNullable<typeof m> => !!m);

  return (
    <figure ref={ref} className="nv-nyw not-prose">
      <div className="nv-nyw-card">
        <Fireworks active={visible} className="nv-nyw-canvas" />
        <div className="nv-nyw-glow" aria-hidden />
        <div className="nv-nyw-inner" key={run}>
          <span className="nv-nyw-kicker"><Sparkles className="size-3.5" aria-hidden /> {title}</span>
          <p className="nv-nyw-year" aria-label={year}>
            {year.split("").map((d, i) => <span key={i} style={{ "--i": i } as CSSProperties} aria-hidden>{d}</span>)}
          </p>
          <p className="nv-nyw-message">
            <span className="nv-nyw-space" aria-hidden>{message}</span>
            <span className="nv-nyw-typed">{message.slice(0, typed)}{typed < message.length && <i className="nv-nyw-caret" aria-hidden />}</span>
          </p>
          <ul className="nv-nyw-team">
            {people.map((m, i) => (
              <li key={m.name} style={{ "--i": i } as CSSProperties}>
                <Image src={m.photo} alt={`${m.name}, ${m.role} at Next Vision Technologies`} width={96} height={96} />
                <b>{m.name}</b>
                <small>{m.role}</small>
              </li>
            ))}
          </ul>
          <p className="nv-nyw-sign">With love, the Next Vision Technologies team</p>
        </div>
      </div>
      <figcaption className="nv-nyw-caption">{caption}</figcaption>
    </figure>
  );
}
