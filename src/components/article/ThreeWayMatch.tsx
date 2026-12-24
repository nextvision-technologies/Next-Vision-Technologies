"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AlertTriangle, Check, ClipboardList, FileText, PackageCheck } from "lucide-react";
import type { MatchRow } from "@/types/content";
import "./ThreeWayMatch.css";

const docIcons = [ClipboardList, PackageCheck, FileText];

type Props = { title: string; docs: { label: string; ref: string }[]; rows: MatchRow[]; approval: string; result: string; caption: string };

/**
 * Animated three-way match for blog posts: the purchase order, goods receipt and invoice are checked line by line,
 * a price difference is flagged and approved, then the invoice is cleared for payment. Loops only while on screen.
 * The server HTML shows the finished state; visitors who prefer reduced motion keep that still version.
 */
export function ThreeWayMatch({ title, docs, rows, approval, result, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(rows.length); // rows fully checked
  const [scanning, setScanning] = useState(false); // row `done` is being read
  const [flagStage, setFlagStage] = useState<"flag" | "approved" | null>(null); // row `done` has a difference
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
        setDone(0); setScanning(false); setFlagStage(null); setFinished(false);
        await sleep(700);
        for (let k = 0; k < rows.length && !cancelled; k++) {
          setScanning(true);
          await sleep(800);
          setScanning(false);
          if (rows[k].flag) {
            setFlagStage("flag"); await sleep(1700);
            setFlagStage("approved"); await sleep(1100);
            setFlagStage(null);
          }
          setDone(k + 1);
          await sleep(150);
        }
        if (cancelled) break;
        setFinished(true);
        await sleep(3800);
      }
      looping = false;
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !looping) loop(); }, { threshold: 0.35 });
    io.observe(el);
    return () => { cancelled = true; io.disconnect(); timers.forEach(clearTimeout); };
  }, [rows]);

  const flagged = rows.find((r) => r.flag);
  const current = rows[done];
  let note: ReactNode;
  let noteClass = "";
  if (finished || done >= rows.length) {
    noteClass = "nv-match-win";
    note = <><span className="nv-match-stamp"><Check className="size-4" strokeWidth={3} aria-hidden /></span><span><b>{result}</b></span></>;
  } else if (flagStage && current?.flag) {
    noteClass = "nv-match-warn";
    note = (
      <>
        <span className="nv-match-stamp"><AlertTriangle className="size-4 text-[#ffb26b]" aria-hidden /></span>
        <span>{current.flag}</span>
        <span className={`nv-match-pill ${flagStage === "flag" ? "nv-match-wait" : "nv-match-yes"}`}>{flagStage === "flag" ? "Waiting for approval" : approval}</span>
      </>
    );
  } else {
    note = <><span className="nv-match-stamp"><FileText className="size-4" aria-hidden /></span><span>AI is reading <b>{current?.field ?? "the documents"}</b> on all three documents…</span></>;
  }

  return (
    <figure className="nv-match-wrap">
      <div ref={ref} className="nv-match-panel">
        <div className="nv-match-head">
          <b>{title}</b>
          <span className="nv-match-live"><i />Live demo</span>
        </div>

        <div className="nv-match-grid" role="table" aria-label={title}>
          <div className="nv-match-row" role="row">
            <div className="nv-match-corner" role="columnheader">Check</div>
            {docs.map((d, i) => {
              const Icon = docIcons[i % docIcons.length];
              return (
                <div key={d.ref} className="nv-match-doc" role="columnheader">
                  <Icon aria-hidden />
                  <div><span>{d.label}</span><small>{d.ref}</small></div>
                </div>
              );
            })}
          </div>
          {rows.map((r, k) => {
            const isDone = k < done;
            const isCurrent = k === done && !finished;
            const state = isDone
              ? r.flag ? "nv-match-approved" : "nv-match-ok"
              : isCurrent && scanning ? "nv-match-scan"
              : isCurrent && flagStage ? (flagStage === "flag" ? "nv-match-flag" : "nv-match-approved") : "";
            const showIcon = isDone || (isCurrent && flagStage);
            return (
              <div key={r.field} className={`nv-match-row ${state}`} role="row">
                <div className="nv-match-cell nv-match-field" role="rowheader">
                  <span className="nv-match-dot">
                    {showIcon && (r.flag ? (flagStage === "flag" && isCurrent ? <AlertTriangle aria-hidden /> : <Check strokeWidth={3.5} aria-hidden />) : <Check strokeWidth={3.5} aria-hidden />)}
                  </span>
                  {r.field}
                </div>
                {r.values.map((v, i) => (
                  <div key={i} className={`nv-match-cell ${r.flag && i === r.values.length - 1 ? "nv-match-bad" : ""}`} role="cell">{v}</div>
                ))}
              </div>
            );
          })}
        </div>

        <div className={`nv-match-note ${noteClass}`} aria-live="off">{note}</div>
        {flagged && finished && <span className="sr-only">{flagged.flag} {approval}.</span>}
      </div>
      <figcaption className="nv-match-caption">{caption}</figcaption>
    </figure>
  );
}
