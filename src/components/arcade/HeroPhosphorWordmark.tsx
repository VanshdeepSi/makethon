"use client";

// Exact official Makeathon 9.0 wordmark (/pixel/wordmark.svg, viewBox="0 0 458 76")
// split cleanly along its 12 disjoint letter X-columns so rest state is 100.0%
// pixel-for-pixel identical to makeathon9.mlsctiet.com (slim white pixel letters,
// #1f3df0 stepped 3D extrusion, #c9d2ff bevel, white-fill + cobalt-outline 9.0).
// Interactive zero-blur animations run directly on the official SVG letter slices:
// periodic stepped horizontal pixel-slice glitch, magnetic hover lift + micro glitch,
// and click/tap left-to-right electric-gold/cobalt wave pulse.
import { useCallback, useEffect, useRef, useState } from "react";
import { reduce } from "@/lib/scroll";
import {
  WORDMARK_LETTERS,
  WORDMARK_PATHS,
  WORDMARK_VIEWBOX,
} from "./officialWordmarkPaths";

export function HeroPhosphorWordmark() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [glitchSet, setGlitchSet] = useState<Set<number>>(() => new Set());
  const [waveTick, setWaveTick] = useState(0);
  const timersRef = useRef<number[]>([]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((x) => x !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const runGlitchBurst = useCallback(() => {
    if (reduce.matches || document.hidden) return;
    // Pick 2 or 3 random letters (skip tiny dot index 10)
    const pool = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11];
    const count = Math.random() > 0.45 ? 3 : 2;
    const picked = new Set<number>();
    while (picked.size < count) {
      picked.add(pool[Math.floor(Math.random() * pool.length)]);
    }
    setGlitchSet(picked);
    schedule(() => setGlitchSet(new Set()), 260);
  }, [schedule]);

  const fireWave = useCallback(() => {
    if (reduce.matches) return;
    setWaveTick((n) => n + 1);
  }, []);

  useEffect(() => {
    const first = window.setTimeout(runGlitchBurst, 2800);
    const loop = window.setInterval(runGlitchBurst, 5000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, [runGlitchBurst]);

  const handlePointerMove = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    if (reduce.matches || e.pointerType !== "mouse") return;
    const el = svgRef.current;
    if (!el || el.closest("[inert]")) return;
    const r = el.getBoundingClientRect();
    if (r.width <= 0) return;
    const vx = ((e.clientX - r.left) / r.width) * 458;
    const idx = WORDMARK_LETTERS.findIndex((l) => vx >= l.x0 && vx < l.x1);
    setHoverIdx(idx >= 0 ? idx : null);
  }, []);

  const handlePointerLeave = useCallback(() => {
    setHoverIdx(null);
  }, []);

  return (
    <span
      className="ow-wrap"
      onClick={fireWave}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fireWave();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Makeathon 9.0 — click or press Enter for arcade wave"
    >
      <span className="sr-only">Makeathon 9.0</span>
      <svg
        ref={svgRef}
        className="ow-svg event-wordmark"
        xmlns="http://www.w3.org/2000/svg"
        viewBox={WORDMARK_VIEWBOX}
        width={458}
        height={76}
        shapeRendering="crispEdges"
        aria-hidden="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <defs>
          <path id="ow-shadow" d={WORDMARK_PATHS.shadow} />
          <path id="ow-face" d={WORDMARK_PATHS.face} />
          <path id="ow-bevel" d={WORDMARK_PATHS.bevel} />
          {WORDMARK_LETTERS.map((l, i) => (
            <clipPath key={i} id={`ow-clip-${i}`}>
              <rect x={l.x0} y={-28} width={l.x1 - l.x0} height={124} />
            </clipPath>
          ))}
        </defs>

        {/* Continuous unclipped extrusion backplate — zero hairline seams at rest,
            grounds letters as they pop upward on hover or wave. */}
        <use href="#ow-shadow" fill="#1f3df0" className="ow-shadow-base" />

        {WORDMARK_LETTERS.map((l, i) => {
          const isGlitching = glitchSet.has(i);
          const dist = hoverIdx === null ? 99 : Math.abs(i - hoverIdx);
          const lift =
            dist === 0 ? -7 : dist === 1 ? -3.5 : dist === 2 ? -1.5 : 0;
          const isHovered = dist === 0;
          return (
            <g key={`${i}-${waveTick}`} clipPath={`url(#ow-clip-${i})`}>
              <g
                className={[
                  "ow-letter",
                  isGlitching ? "is-glitching" : "",
                  isHovered ? "is-hovered" : "",
                  waveTick > 0 ? "is-waving" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={
                  {
                    "--ow-i": i,
                    "--ow-lift": `${lift}px`,
                  } as React.CSSProperties
                }
              >
                <use href="#ow-shadow" fill="#1f3df0" className="ow-sh" />
                <use href="#ow-face" fill="#ffffff" className="ow-face" />
                <use href="#ow-bevel" fill="#c9d2ff" className="ow-bevel" />
                <g className="ow-slice ow-slice-cyan">
                  <use href="#ow-face" fill="#38bdf8" />
                </g>
                <g className="ow-slice ow-slice-gold">
                  <use href="#ow-face" fill="#facc15" />
                </g>
              </g>
            </g>
          );
        })}
      </svg>
    </span>
  );
}
