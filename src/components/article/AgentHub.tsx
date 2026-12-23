import "./AgentHub.css";

/** Wire paths in a 1000 x 700 box: the AI hub sits in the middle, each wire runs to one panel. */
const wires = [
  { d: "M260 262 V300 Q260 330 290 330 H410", rev: false, delay: 0 },
  { d: "M200 430 H230 Q260 430 260 400 V385 Q260 370 280 370 H405", rev: true, delay: -0.8 },
  { d: "M594 340 H690 Q720 340 720 310 Q720 290 750 290 H800", rev: true, delay: -1.2 },
  { d: "M590 385 H700 Q730 385 730 405 V427", rev: true, delay: -0.4 },
  { d: "M545 262 V215 Q545 200 560 200 V183", rev: true, delay: -1.6 },
  { d: "M455 440 V560 Q455 590 425 590", rev: false, delay: -2 },
];
const caps = [[253, 255], [403, 323], [193, 423], [398, 363], [587, 333], [793, 283], [583, 378], [723, 420]];

/**
 * Animated illustration for blog posts: an AI agent hub wired to a CRM, chat, helpdesk, ticket and workflow.
 * Pure CSS (no JavaScript). It is decorative, so the meaning is given in the caption below it.
 */
export function AgentHub({ request, result, trigger, caption }: { request: string; result: string; trigger: string; caption: string }) {
  return (
    <figure className={"nv-hub-wrap"}>
      <div className={"nv-hub-hub"} aria-hidden="true">
        <div className={"nv-hub-rays"} />
        <div className={"nv-hub-dots"} />
        <svg className={"nv-hub-wires"} viewBox="0 0 1000 700">
          {wires.map((w) => <path key={w.d} className={"nv-hub-base"} d={w.d} />)}
          {wires.map((w) => (
            <path key={`p${w.d}`} className={`${"nv-hub-pulse"} ${w.rev ? "nv-hub-rev" : ""}`} pathLength={100} style={{ animationDelay: `${w.delay}s` }} d={w.d} />
          ))}
          {caps.map(([x, y]) => <rect key={`${x}-${y}`} className={"nv-hub-cap"} x={x} y={y} width="14" height="14" rx="2" />)}
        </svg>

        <div className={`${"nv-hub-panel"} ${"nv-hub-crm"}`}>
          <div className={"nv-hub-panelTitle"}>CRM <span className={"nv-hub-badge"}>synced</span></div>
          <div className={"nv-hub-tiles"}>
            <div className={"nv-hub-tile"}>
              <div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} style={{ width: "50%" }} />
              <div className={"nv-hub-row"}>
                <div className={"nv-hub-avatar"} style={{ background: "#5b21b6" }}>NV</div>
                <div style={{ flex: 1 }}><div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} style={{ width: "70%" }} /><div className={"nv-hub-bar"} style={{ width: "45%", marginTop: ".5cqw" }} /></div>
              </div>
              <div className={"nv-hub-fill"}><i style={{ background: "#5b21b6" }} /></div>
            </div>
            <div className={"nv-hub-tile"}>
              <div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} style={{ width: "45%" }} /><div className={"nv-hub-bar"} style={{ width: "30%", marginTop: ".6cqw" }} />
              <svg className={"nv-hub-donut"} viewBox="0 0 40 40"><circle className={"nv-hub-donutTrack"} cx="20" cy="20" r="15.9" /><circle className={"nv-hub-donutValue"} cx="20" cy="20" r="15.9" pathLength={100} style={{ stroke: "#ff9a3c" }} /></svg>
            </div>
            <div className={"nv-hub-tile"}>
              <div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} style={{ width: "55%" }} />
              <div className={"nv-hub-row"}>
                <div className={"nv-hub-avatar"} style={{ background: "#c084fc" }}>AI</div>
                <div style={{ flex: 1 }}><div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} style={{ width: "60%" }} /></div>
              </div>
              <div className={"nv-hub-fill"}><i style={{ background: "#c084fc", animationDelay: "-2s" }} /></div>
            </div>
            <div className={"nv-hub-tile"}>
              <div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} style={{ width: "45%" }} /><div className={"nv-hub-bar"} style={{ width: "30%", marginTop: ".6cqw" }} />
              <svg className={"nv-hub-donut"} viewBox="0 0 40 40"><circle className={"nv-hub-donutTrack"} cx="20" cy="20" r="15.9" /><circle className={"nv-hub-donutValue"} cx="20" cy="20" r="15.9" pathLength={100} style={{ stroke: "#f0437a", animationDelay: "-2s" }} /></svg>
            </div>
          </div>
        </div>

        <div className={`${"nv-hub-panel"} ${"nv-hub-chat"}`}>
          <div className={"nv-hub-chatHead"}><i /><i /><i /><b>×</b></div>
          <div className={"nv-hub-msg"}>{request}</div>
          <div className={"nv-hub-status"}>
            <span className={"nv-hub-working"}><i className={"nv-hub-spinner"} />Agent is working…</span>
            <span className={"nv-hub-done"}>✓ {result}</span>
          </div>
        </div>

        <div className={`${"nv-hub-bubble"} ${"nv-hub-ticket"}`}>
          <svg viewBox="0 0 48 48" fill="none">
            <rect x="5" y="12" width="32" height="22" rx="4" fill="#1f0a4d" />
            <path d="M11 20h14M11 26h9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <g className={"nv-hub-gear"}>
              <circle cx="37" cy="33" r="7" fill="#f0437a" /><circle cx="37" cy="33" r="2.6" fill="#fff" />
              <path d="M37 23.5v3M37 39.5v3M27.5 33h3M43.5 33h3M30.3 26.3l2.1 2.1M41.6 37.6l2.1 2.1M30.3 39.7l2.1-2.1M41.6 28.4l2.1-2.1" stroke="#f0437a" strokeWidth="3" strokeLinecap="round" />
            </g>
          </svg>
        </div>
        <div className={`${"nv-hub-bubble"} ${"nv-hub-flow"}`}>
          <svg viewBox="0 0 48 48" fill="none">
            <path d="M14 12h18a6 6 0 0 1 0 12H16a6 6 0 0 0 0 12h18" stroke="#1f0a4d" strokeWidth="3" />
            <circle cx="14" cy="12" r="5" fill="#a21caf" /><path d="M11.8 12l1.6 1.6 3-3" stroke="#fff" strokeWidth="1.8" />
            <circle cx="25" cy="24" r="5" fill="#a21caf" /><path d="M22.8 24l1.6 1.6 3-3" stroke="#fff" strokeWidth="1.8" />
            <circle cx="35" cy="36" r="5" fill="#ff9a3c" /><path d="M33 34l4 4M37 34l-4 4" stroke="#fff" strokeWidth="1.8" />
          </svg>
        </div>

        <div className={`${"nv-hub-panel"} ${"nv-hub-board"}`}>
          <div className={"nv-hub-panelTitle"}>Helpdesk</div>
          <div className={"nv-hub-cols"}>
            {["#c084fc", "#f0437a", "#ff9a3c"].map((c, i) => (
              <div key={c} className={"nv-hub-col"}>
                <div className={"nv-hub-colHead"} style={{ background: c }} />
                <div className={"nv-hub-card"} style={{ borderColor: i === 2 ? "#ff9a3c" : "#c084fc" }}><div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} /><div className={"nv-hub-bar"} /></div>
              </div>
            ))}
            <div className={"nv-hub-mover"}><div className={"nv-hub-card"}><div className={`${"nv-hub-bar"} ${"nv-hub-barDark"}`} /><div className={"nv-hub-bar"} /></div></div>
          </div>
        </div>

        <div className={`${"nv-hub-panel"} ${"nv-hub-trigger"}`}>
          <b>⚡ Starts when</b>
          <div className={"nv-hub-select"}><span>{trigger} ×</span><i>⌄</i></div>
        </div>

        <div className={"nv-hub-core"}>
          <div className={"nv-hub-halo"} /><div className={`${"nv-hub-halo"} ${"nv-hub-haloLate"}`} /><div className={"nv-hub-ring"} /><div className={"nv-hub-disc"} />
          <div className={"nv-hub-coreIn"}>
            <svg className={"nv-hub-coreIcon"} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6">
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /><circle cx="12" cy="12" r="5" />
            </svg>
            <b className={"nv-hub-coreAi"}>AI</b><span className={"nv-hub-coreLabel"}>AGENT</span>
          </div>
        </div>
      </div>
      <figcaption className={"nv-hub-caption"}>{caption}</figcaption>
    </figure>
  );
}
