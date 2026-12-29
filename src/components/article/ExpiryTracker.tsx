"use client";

import { useEffect, useRef, useState } from "react";
import { BellRing, Check, FileBadge, ShieldCheck } from "lucide-react";
import type { ExpiryRow } from "@/types/content";
import "./ExpiryTracker.css";

type Props = { title: string; rows: ExpiryRow[]; result: string; caption: string };

/** Which reminder a document gets, from the days left before it expires (alerts at 60, 30 and 7 days) */
const status = (days: number) =>
  days <= 7 ? { cls: "nv-exp-red", label: "7-day alert sent" }
  : days <= 30 ? { cls: "nv-exp-amber", label: "30-day alert sent" }
  : days <= 60 ? { cls: "nv-exp-lilac", label: "60-day alert sent" }
  : { cls: "nv-exp-green", label: "Valid" };

/**
 * Animated compliance check for blog posts: the system reads each employee document, works out the days left
 * and sends the 60, 30 or 7-day alert. Loops only while on screen. The server HTML shows the finished state,
 * and visitors who prefer reduced motion keep that still version.
 */
export function ExpiryTracker({ title, rows, result, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(rows.length); // rows already checked
  const [scanning, setScanning] = useState(false); // row `done` is being read
  const [finished, setFinished] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false, visible = false, looping = false;
    const timers: number[] = [];
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

    const loop = async () => {
      looping = true;
      while (!cancelled && visible) {
        setDone(0); setScanning(false); setFinished(false);
        await sleep(700);
        for (let k = 0; k < rows.length && !cancelled; k++) {
          setScanning(true);
          await sleep(900);
          setScanning(false);
          setDone(k + 1);
          await sleep(rows[k].days <= 60 ? 900 : 450);
        }
        if (cancelled) break;
        setFinished(true);
        await sleep(4000);
      }
      looping = false;
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !looping) loop(); }, { threshold: 0.35 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); timers.forEach(clearTimeout); };
  }, [rows]);

  const alerts = rows.slice(0, done).filter((r) => r.days <= 60).length;
  const current = rows[done];

  return (
    <figure className="nv-exp-wrap">
      <div ref={ref} className="nv-exp-panel">
        <div className="nv-exp-head">
          <b>{title}</b>
          <span className="nv-exp-live"><i />Live demo</span>
        </div>

        <ul className="nv-exp-list" aria-label={title}>
          {rows.map((r, k) => {
            const isDone = k < done;
            const isScan = k === done && scanning && !finished;
            const s = status(r.days);
            const fill = Math.max(4, Math.min(100, (r.days / 90) * 100));
            return (
              <li key={`${r.doc}-${r.person}`} className={`nv-exp-row ${isDone ? `nv-exp-done ${s.cls}` : ""} ${isScan ? "nv-exp-scan" : ""}`}>
                <span className="nv-exp-icon" aria-hidden>{isDone ? (r.days <= 60 ? <BellRing /> : <Check strokeWidth={3} />) : <FileBadge />}</span>
                <span className="nv-exp-doc">
                  <b>{r.doc}</b>
                  <small>{r.person}</small>
                </span>
                <span className="nv-exp-meter" aria-hidden>
                  <span className="nv-exp-bar"><i style={{ width: isDone ? `${fill}%` : "0%" }} /></span>
                </span>
                <span className="nv-exp-days">{isDone ? `${r.days} days left` : isScan ? "Reading…" : "—"}</span>
                <span className="nv-exp-badge">{isDone ? s.label : ""}</span>
              </li>
            );
          })}
        </ul>

        <div className={`nv-exp-note ${finished || done >= rows.length ? "nv-exp-win" : ""}`} aria-live="off">
          {finished || done >= rows.length ? (
            <><span className="nv-exp-stamp"><ShieldCheck className="size-4" aria-hidden /></span><span><b>{result}</b></span></>
          ) : (
            <><span className="nv-exp-stamp"><FileBadge className="size-4" aria-hidden /></span>
              <span>Checking <b>{current?.doc ?? "documents"}</b>… <span className="nv-exp-count">{alerts} {alerts === 1 ? "alert" : "alerts"} sent</span></span></>
          )}
        </div>
      </div>
      <figcaption className="nv-exp-caption">{caption}</figcaption>
    </figure>
  );
}
