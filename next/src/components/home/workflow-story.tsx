"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * Scroll story: one file travelling through the AI Reporting Engine.
 * Every step matches the case study in lib/case-studies.ts; keep them in step.
 *
 * Scroll progress through the beats is published as --p (0..1) on the stage
 * and drives the trace drawing, node lighting and the travelling packet.
 */

const BEATS = [
  {
    label: "The job",
    title: "A recording lands in Google Drive. Someone has to turn it into a report.",
    copy: "Done by hand, that means watching it, typing it up, writing the summary and sending it round.",
  },
  {
    label: "Route",
    title: "The workflow sorts the file first.",
    copy: "A transcript and a video need different preparation, so each file type gets its own path.",
  },
  {
    label: "Process",
    title: "Video is transcribed. Then AI writes the report.",
    copy: "Whisper turns speech into text, both paths merge, and an AI model drafts the report with context pulled from a Google Sheet.",
  },
  {
    label: "Delivered",
    title: "The report lands where people already work.",
    copy: "Email, Telegram and Google Drive, all from one run.",
  },
];

const STATUS = [
  "drive: new file detected",
  "route: video → whisper",
  "ai: writing the report",
  "sent: email · telegram · drive",
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export default function WorkflowStory() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = stepsRef.current;
    const stage = stageRef.current;
    if (!steps || !stage) return;

    const q = <T extends Element>(sel: string) => stage.querySelector<T>(sel);
    const paths = {
      t1: q<SVGPathElement>("#ws-t1"),
      lanes: [q<SVGPathElement>("#ws-l1"), q<SVGPathElement>("#ws-l2")],
      outs: [q<SVGPathElement>("#ws-b1"), q<SVGPathElement>("#ws-b2"), q<SVGPathElement>("#ws-b3")],
    };
    const pkt = q<SVGCircleElement>("#ws-pkt");
    const status = q<HTMLSpanElement>("[data-status]");
    const node = (id: string) => q<SVGGElement>(`#ws-${id}`);
    const beats = Array.from(steps.querySelectorAll<HTMLElement>("[data-beat]"));
    const all = [paths.t1, ...paths.lanes, ...paths.outs];
    if (!pkt || !status || all.some((p) => !p)) return;

    const len = new Map<SVGPathElement, number>();
    all.forEach((p) => {
      const l = p!.getTotalLength();
      len.set(p!, l);
      p!.style.strokeDasharray = `${l}`;
      p!.style.strokeDashoffset = `${l}`;
    });
    const draw = (p: SVGPathElement, d: number) => {
      p.style.strokeDashoffset = `${len.get(p)! * (1 - d)}`;
    };

    let lastBeat = -1;
    const render = (p: number) => {
      stage.style.setProperty("--p", p.toFixed(3));
      const d1 = seg(p, 0.06, 0.22);
      const dl = seg(p, 0.3, 0.52);
      const db = seg(p, 0.62, 0.8);
      draw(paths.t1!, d1);
      paths.lanes.forEach((l) => draw(l!, dl));
      paths.outs.forEach((o) => draw(o!, db));

      node("n0")?.classList.toggle("lit", p > 0.02);
      node("n1")?.classList.toggle("lit", d1 >= 1);
      node("nl")?.classList.toggle("lit", dl >= 0.5);
      node("nr")?.classList.toggle("lit", dl >= 0.5);
      node("n2")?.classList.toggle("lit", dl >= 1);
      ["o1", "o2", "o3"].forEach((id) => node(id)?.classList.toggle("lit", db >= 1));

      // The packet rides the head of whichever trace is drawing.
      let pt: DOMPoint | null = null;
      if (d1 > 0 && d1 < 1) pt = paths.t1!.getPointAtLength(len.get(paths.t1!)! * d1);
      else if (dl > 0 && dl < 1) pt = paths.lanes[1]!.getPointAtLength(len.get(paths.lanes[1]!)! * dl);
      else if (db > 0 && db < 1) pt = paths.outs[1]!.getPointAtLength(len.get(paths.outs[1]!)! * db);
      pkt.style.opacity = pt ? "1" : "0";
      if (pt) {
        pkt.setAttribute("cx", `${pt.x}`);
        pkt.setAttribute("cy", `${pt.y}`);
      }

      const beat = Math.min(BEATS.length - 1, Math.floor(p * BEATS.length));
      if (beat !== lastBeat) {
        lastBeat = beat;
        beats.forEach((el, i) => el.classList.toggle("is-active", i === beat));
        status.textContent = STATUS[beat];
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(1);
      beats.forEach((el) => el.classList.add("is-active"));
      return;
    }

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = steps.getBoundingClientRect();
        render(clamp((window.innerHeight * 0.55 - r.top) / r.height));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="ct-story" id="story" aria-labelledby="story-title">
      <div className="site-container">
        <div className="ct-story-head" data-motion="section">
          <p className="ct-eyebrow">What automation actually looks like</p>
          <h2 id="story-title">Watch one workflow<br />do the <span>admin.</span></h2>
          <p>
            This is the AI Reporting Engine, a real n8n build. Scroll to follow one file through it, from Google Drive to a finished report.
          </p>
        </div>

        <div className="ct-story-grid">
          <div className="ct-story-steps" ref={stepsRef}>
            {BEATS.map((beat, i) => (
              <article
                key={beat.label}
                className={`ct-beat${i === BEATS.length - 1 ? " ct-beat-peak" : ""}${i === 0 ? " is-active" : ""}`}
                data-beat={i}
              >
                <p className="ct-beat-label">{beat.label}</p>
                <h3>{beat.title}</h3>
                <p>{beat.copy}</p>
              </article>
            ))}
          </div>

          <div className="ct-stage" aria-hidden="true">
            <div className="ct-stage-inner" ref={stageRef}>
              <svg viewBox="0 0 600 620">
                <defs>
                  <pattern id="ws-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="rgba(234,240,235,.1)" />
                  </pattern>
                </defs>
                <rect width="600" height="620" fill="url(#ws-dots)" />

                {/* dim base traces */}
                <path className="ws-trace" d="M300 88 V160" />
                <path className="ws-trace" d="M300 216 V246 H150 V356 H300 V384" />
                <path className="ws-trace" d="M300 216 V246 H450 V356 H300 V384" />
                <path className="ws-trace" d="M300 440 V484 H140 V534" />
                <path className="ws-trace" d="M300 440 V534" />
                <path className="ws-trace" d="M300 440 V484 H460 V534" />

                {/* live traces, drawn by scroll */}
                <path className="ws-live" id="ws-t1" d="M300 88 V160" />
                <path className="ws-live" id="ws-l1" d="M300 216 V246 H150 V356 H300 V384" />
                <path className="ws-live" id="ws-l2" d="M300 216 V246 H450 V356 H300 V384" />
                <path className="ws-live ws-out" id="ws-b1" d="M300 440 V484 H140 V534" />
                <path className="ws-live ws-out" id="ws-b2" d="M300 440 V534" />
                <path className="ws-live ws-out" id="ws-b3" d="M300 440 V484 H460 V534" />

                <g className="ws-node" id="ws-n0">
                  <rect x="190" y="32" width="220" height="56" />
                  <text className="ws-t" x="300" y="58" textAnchor="middle">new file</text>
                  <text className="ws-s" x="300" y="76" textAnchor="middle">GOOGLE DRIVE</text>
                </g>
                <g className="ws-node" id="ws-n1">
                  <rect x="190" y="160" width="220" height="56" />
                  <text className="ws-t" x="300" y="186" textAnchor="middle">route by type</text>
                  <text className="ws-s" x="300" y="204" textAnchor="middle">TRANSCRIPT · VIDEO</text>
                </g>
                <g className="ws-node" id="ws-nl">
                  <rect x="76" y="278" width="148" height="50" />
                  <text className="ws-t" x="150" y="301" textAnchor="middle">extract text</text>
                  <text className="ws-s" x="150" y="318" textAnchor="middle">TRANSCRIPT</text>
                </g>
                <g className="ws-node" id="ws-nr">
                  <rect x="376" y="278" width="148" height="50" />
                  <text className="ws-t" x="450" y="301" textAnchor="middle">whisper</text>
                  <text className="ws-s" x="450" y="318" textAnchor="middle">VIDEO</text>
                </g>
                <g className="ws-node" id="ws-n2">
                  <rect x="190" y="384" width="220" height="56" />
                  <text className="ws-t" x="300" y="410" textAnchor="middle">AI writes report</text>
                  <text className="ws-s" x="300" y="428" textAnchor="middle">OPENROUTER · SHEETS</text>
                </g>
                <g className="ws-node ws-node-out" id="ws-o1">
                  <rect x="66" y="534" width="148" height="52" />
                  <text className="ws-t" x="140" y="558" textAnchor="middle">email</text>
                  <text className="ws-s" x="140" y="575" textAnchor="middle">SENT</text>
                </g>
                <g className="ws-node ws-node-out" id="ws-o2">
                  <rect x="226" y="534" width="148" height="52" />
                  <text className="ws-t" x="300" y="558" textAnchor="middle">telegram</text>
                  <text className="ws-s" x="300" y="575" textAnchor="middle">POSTED</text>
                </g>
                <g className="ws-node ws-node-out" id="ws-o3">
                  <rect x="386" y="534" width="148" height="52" />
                  <text className="ws-t" x="460" y="558" textAnchor="middle">drive</text>
                  <text className="ws-s" x="460" y="575" textAnchor="middle">SAVED</text>
                </g>
                <circle className="ws-pkt" id="ws-pkt" r="6" cx="300" cy="88" />
              </svg>
              <div className="ct-stage-bar">
                <span><b>&gt;</b> <span data-status>{STATUS[0]}</span></span>
                <span className="ct-meter" />
              </div>
            </div>
          </div>
        </div>

        <div className="ct-story-end" data-motion="section">
          <p>That’s one workflow. <strong>What’s the one eating your team’s week?</strong></p>
          <div className="ct-story-end-links">
            <a className="ct-btn ct-btn-sun data-hover" href="#services" data-picker="automation">See automation pricing →</a>
            <Link className="ct-text-link data-hover" href="/work/ai-reporting-engine">Read the case study</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
