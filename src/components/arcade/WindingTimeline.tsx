"use client";

// Shared precision PCB circuit-trace timeline + scroll-animated pixel Hourglass ("Sandwatch"),
// ported verbatim from Makeathon prototype ScheduleSection.tsx geometry and motion.
// Measures every checkpoint square's exact DOM center via ResizeObserver + document.fonts.ready
// so the alternating 45-degree PCB circuit trace hits every node dead-center on "/" and "/timeline",
// desktop (1440×900) and mobile (390×852).
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { timeline } from "@/config/timeline";
import { reduce } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export function Hourglass({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={`sandwatch-wrap ${className}`}>
      <svg
        className="hourglass"
        viewBox="0 0 32 38"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path
          d="M1 0h28v2h2v5h-4v6h-3v3h-3v3h-2v2h2v2h3v3h3v6h2v2h2v4H1v-8h3v-6h3v-3h3v-2h2v-2h-2v-2H7v-3H4V6H1Z"
          fill="#090d21"
        />
        <path fill="#2563eb" d="M3 2h24v2H3zm0 30h24v2H3z" />
        <path
          fill="#f6e8c6"
          d="M6 6h18v5h-3v3h-3v2h-2v4h2v2h3v3h3v5H6v-5h3v-3h3v-2h2v-4h-2v-2H9v-3H6Z"
        />
        <path
          className="sand-top"
          fill="#FACC15"
          d="M7 9h16v2h-3v2h-3v2h-4v-2h-3v-2H7Z"
        />
        <path className="sand-fall" fill="#ff9900" d="M14 16h2v9h-2Z" />
        <rect className="sand-grain g1" x="14" y="16" width="2" height="2" fill="#FEF08A" />
        <rect className="sand-grain g2" x="14" y="20" width="2" height="2" fill="#FACC15" />
        <path
          className="sand-bottom"
          fill="#FACC15"
          d="M7 29v-2h4v-2h3v-2h2v2h3v2h4v2Z"
        />
      </svg>
      {label && <span className="sandwatch-pct">{label}</span>}
    </div>
  );
}

type FlatMilestone = {
  stageId: string;
  stageDay: string;
  stageName: string;
  showDay: boolean;
  time: string;
  title: string;
  note?: string;
  key?: boolean;
};

const RAIL_W = 56;
const RAIL_X = 28;
const JOG = 14;

/**
 * Exact alternating 45° PCB circuit trace from Makeathon prototype ScheduleSection.tsx:
 * Starts dead-center on node[0], jogs right (+14px) / left (-14px) with crisp 45° diagonals
 * strictly in the gap between consecutive nodes, passes dead-center through every node[i],
 * and ends dead-center on node[n-1].
 */
function buildPcbPath(ys: number[]) {
  if (ys.length === 0) return "";
  if (ys.length === 1) return `M${RAIL_X} ${ys[0].toFixed(1)}`;
  let d = `M${RAIL_X} ${ys[0].toFixed(1)}`;
  for (let i = 1; i < ys.length; i++) {
    const y0 = ys[i - 1];
    const y1 = ys[i];
    const gap = y1 - y0;
    const mid = (y0 + y1) / 2;
    const side = i % 2 === 1 ? 1 : -1;
    const diag = Math.min(JOG, Math.max(5, gap * 0.16));
    const flatHalf = Math.max(4, Math.min(14, (gap - diag * 2 - 26) / 2));

    if (gap < 40) {
      d += ` L${RAIL_X} ${y1.toFixed(1)}`;
      continue;
    }
    const jx = RAIL_X + side * diag;
    const p1 = mid - flatHalf - diag;
    const p2 = mid - flatHalf;
    const p3 = mid + flatHalf;
    const p4 = mid + flatHalf + diag;

    d += ` L${RAIL_X} ${p1.toFixed(1)}`;
    d += ` L${jx.toFixed(1)} ${p2.toFixed(1)}`;
    d += ` L${jx.toFixed(1)} ${p3.toFixed(1)}`;
    d += ` L${RAIL_X} ${p4.toFixed(1)}`;
    d += ` L${RAIL_X} ${y1.toFixed(1)}`;
  }
  return d;
}

export function WindingTimeline({ compact = false }: { compact?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const circuitRef = useRef<HTMLDivElement>(null);
  const basePathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const pulsePathRef = useRef<SVGPathElement>(null);
  const orbRef = useRef<SVGCircleElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const nodeFractionsRef = useRef<number[]>([]);
  const [svgHeight, setSvgHeight] = useState(600);
  const [sandPct, setSandPct] = useState("0%");

  const allItems: FlatMilestone[] = timeline.flatMap((stage) =>
    stage.entries.map((entry, idx) => ({
      stageId: stage.id,
      stageDay: stage.day,
      stageName: stage.name,
      showDay: idx === 0,
      time: entry.time,
      title: entry.title,
      note: entry.note,
      key: entry.key,
    })),
  );

  const items = compact
    ? allItems.filter(
        (m) =>
          m.key ||
          m.title === "Opening ceremony" ||
          m.title === "Google AI Studio Workshop" ||
          m.title === "Mini event" ||
          m.title === "Final judging",
      )
    : allItems;

  const paintSand = useCallback((p: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const clamped = Math.max(0, Math.min(1, p));
    const glass = sec.querySelector<SVGElement>(".hourglass");
    const topSand = sec.querySelector<SVGElement>(".sand-top");
    const botSand = sec.querySelector<SVGElement>(".sand-bottom");
    const fallSand = sec.querySelector<SVGElement>(".sand-fall");
    const g1 = sec.querySelector<SVGRectElement>(".sand-grain.g1");
    const g2 = sec.querySelector<SVGRectElement>(".sand-grain.g2");

    if (glass) {
      // Initial flip & pop during the first 16% of scroll entry, then upright while draining
      const flipP = Math.min(1, clamped / 0.16);
      const easeFlip = 1 - (1 - flipP) * (1 - flipP);
      const rot = -180 + easeFlip * 180;
      const sc = 0.56 + easeFlip * 0.44;
      glass.style.transform = `rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    }

    const drainP = Math.max(0, Math.min(1, (clamped - 0.06) / 0.9));
    if (topSand) {
      topSand.style.transformOrigin = "50% 100%";
      topSand.style.transformBox = "fill-box";
      topSand.style.transform = `scaleY(${(1 - drainP * 0.95).toFixed(3)})`;
    }
    if (botSand) {
      botSand.style.transformOrigin = "50% 100%";
      botSand.style.transformBox = "fill-box";
      botSand.style.transform = `scaleY(${(0.05 + drainP * 0.95).toFixed(3)})`;
    }
    const streaming = drainP > 0.01 && drainP < 0.99;
    if (fallSand) {
      fallSand.style.opacity = streaming ? "1" : "0";
      fallSand.style.transformOrigin = "50% 0%";
      fallSand.style.transformBox = "fill-box";
      fallSand.style.transform = `scaleY(${streaming ? "1" : "0"})`;
    }
    if (g1 && g2) {
      const cycle = (clamped * 18) % 1;
      g1.setAttribute("y", (16 + cycle * 9).toFixed(1));
      g2.setAttribute("y", (16 + ((cycle + 0.5) % 1) * 9).toFixed(1));
      g1.style.opacity = streaming ? "1" : "0";
      g2.style.opacity = streaming ? "1" : "0";
    }
    setSandPct(`${Math.round(drainP * 100)}%`);
  }, []);

  const paintProgress = useCallback(
    (p: number) => {
      const active = activePathRef.current;
      const pulse = pulsePathRef.current;
      const orb = orbRef.current;
      if (!active) return;
      const total = active.getTotalLength();
      if (total <= 0) return;
      const clamped = Math.max(0, Math.min(1, p));
      active.style.strokeDasharray = `${total}`;
      active.style.strokeDashoffset = `${total * (1 - clamped)}`;

      if (pulse) {
        const seg = Math.max(18, total * 0.04);
        pulse.style.strokeDasharray = `${seg} ${total}`;
        pulse.style.strokeDashoffset = `${seg - total * clamped}`;
        pulse.style.opacity = clamped > 0.005 && clamped < 0.995 ? "1" : "0";
      }

      if (orb) {
        const pt = active.getPointAtLength(total * clamped);
        orb.setAttribute("cx", pt.x.toFixed(1));
        orb.setAttribute("cy", pt.y.toFixed(1));
        orb.style.opacity = "1";
      }

      nodeFractionsRef.current.forEach((frac, i) => {
        const node = markerRefs.current[i];
        if (!node) return;
        node.toggleAttribute("data-active", clamped + 0.012 >= frac);
      });

      paintSand(clamped);
    },
    [paintSand],
  );

  const measureAndBuild = useCallback(() => {
    const circuit = circuitRef.current;
    const base = basePathRef.current;
    const active = activePathRef.current;
    const pulse = pulsePathRef.current;
    if (!circuit || !base || !active) return;

    const cRect = circuit.getBoundingClientRect();
    const h = Math.max(200, Math.round(cRect.height));
    setSvgHeight(h);

    const ys: number[] = [];
    markerRefs.current.slice(0, items.length).forEach((m) => {
      if (!m) return;
      const r = m.getBoundingClientRect();
      ys.push(r.top + r.height / 2 - cRect.top);
    });

    if (ys.length === 0) return;
    const d = buildPcbPath(ys);
    base.setAttribute("d", d);
    active.setAttribute("d", d);
    pulse?.setAttribute("d", d);

    // Map each real checkpoint center y to its exact normalized arc length along the path
    const total = active.getTotalLength();
    const fractions: number[] = [];
    if (total > 0) {
      let searchStart = 0;
      const steps = Math.max(120, Math.round(total / 2.5));
      ys.forEach((targetY, idx) => {
        if (idx === 0) {
          fractions.push(0);
          return;
        }
        if (idx === ys.length - 1) {
          fractions.push(1);
          return;
        }
        let bestL = searchStart;
        let bestDist = Infinity;
        for (let s = searchStart; s <= steps; s++) {
          const l = (s / steps) * total;
          const pt = active.getPointAtLength(l);
          const dist = Math.abs(pt.y - targetY);
          if (dist < bestDist) {
            bestDist = dist;
            bestL = s;
          }
          if (pt.y > targetY + 18) break;
        }
        searchStart = bestL;
        fractions.push(bestL / steps);
      });
    }
    nodeFractionsRef.current = fractions;
  }, [items.length]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const circuit = circuitRef.current;
    if (!section || !circuit) return;

    measureAndBuild();
    let st: ScrollTrigger | undefined;
    const sync = () => {
      measureAndBuild();
      paintProgress(reduce.matches ? 1 : st?.progress ?? 0);
    };

    if (!reduce.matches) {
      st = ScrollTrigger.create({
        trigger: circuit,
        start: "top 78%",
        end: "bottom 56%",
        scrub: true,
        onUpdate: (self) => paintProgress(self.progress),
        onRefresh: () => {
          measureAndBuild();
          paintProgress(st?.progress ?? 0);
        },
      });
      paintProgress(st.progress);
    } else {
      paintProgress(1);
    }

    const ro = new ResizeObserver(sync);
    ro.observe(circuit);
    window.addEventListener("resize", sync);
    void document.fonts?.ready.then(sync);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", sync);
      st?.kill();
    };
  }, [measureAndBuild, paintProgress]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      measureAndBuild();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [measureAndBuild]);

  return (
    <section
      ref={sectionRef}
      id={compact ? "schedule" : "schedule-rail"}
      className={`circuit-section ${compact ? "circuit-compact" : "circuit-full"}`}
      aria-labelledby="schedule-title"
    >
      <div className="wrap">
        <div className="circuit-head">
          <div>
            <p className="prize-kicker">24-HOUR RUN // 30–31 JAN 2027</p>
            <h2 id="schedule-title">
              {compact ? "Schedule highlights" : "Full schedule rail"}
            </h2>
            <p className="circuit-sub">
              Official timings in IST from check-in to closing ceremony.
            </p>
          </div>
          <div className="circuit-head-right">
            {compact && (
              <Link
                href="/timeline"
                className="prize-all-link"
              >
                Full timeline →
              </Link>
            )}
          </div>
        </div>

        <div className="circuit-layout">
          <aside className="sandwatch-rail" aria-hidden="true">
            <div className="sandwatch-sticky">
              <Hourglass label={sandPct} />
            </div>
          </aside>

          <div className="circuit-v2" ref={circuitRef}>
            <svg
              className="circuit-svg"
              width={RAIL_W}
              height={svgHeight}
              viewBox={`0 0 ${RAIL_W} ${svgHeight}`}
              fill="none"
              aria-hidden="true"
            >
              <path
                ref={basePathRef}
                stroke="#33487d"
                strokeWidth="4"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                ref={activePathRef}
                stroke="#2563EB"
                strokeWidth="4"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="circuit-active-line"
              />
              <path
                ref={pulsePathRef}
                stroke="#FACC15"
                strokeWidth="6"
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="circuit-pulse-line"
                style={{ opacity: 0 }}
              />
              <circle
                ref={orbRef}
                r="6.5"
                fill="#FACC15"
                stroke="#090d21"
                strokeWidth="2.5"
                className="circuit-orb"
                style={{ opacity: 0 }}
              />
            </svg>

            <ol className="circuit-list">
              {items.map((item, i) => {
                const showHeader = compact
                  ? i === 0 ||
                    item.title === "Mini event" ||
                    item.title === "Submission deadline"
                  : item.showDay;
                return (
                  <li
                    key={`${item.stageId}-${item.time}-${item.title}`}
                    id={!compact && item.showDay ? `stage-${item.stageId}` : undefined}
                    className={`circuit-row ${item.key ? "is-key" : ""} ${showHeader ? "has-stage-head" : ""}`}
                  >
                    <span
                      className="circuit-node"
                      ref={(el) => {
                        markerRefs.current[i] = el;
                      }}
                      aria-hidden="true"
                    />
                    <div className="circuit-row-body">
                      {showHeader && (
                        <small className="circuit-stage-label">
                          {`${item.stageDay} // ${item.stageName}`}
                        </small>
                      )}
                      <time>{item.time}</time>
                      <div className="mile-copy">
                        <h3>{item.title}</h3>
                        {item.note && <span>{item.note}</span>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
