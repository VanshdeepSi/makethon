"use client";

import { useEffect, useRef, useState } from "react";
import { origins, patialaPin } from "@/config/reach";

const mapped = origins.filter((o) => !o.hideOnMap);

function curve(x: number, y: number) {
  const mx = (x + patialaPin.x) / 2;
  const my = (y + patialaPin.y) / 2;
  const dx = patialaPin.x - x;
  const dy = patialaPin.y - y;
  const cx = mx - dy * 0.12;
  const cy = my + dx * 0.12;
  return `M${x} ${y} Q${cx} ${cy} ${patialaPin.x} ${patialaPin.y}`;
}

export function ReachMap() {
  const ref = useRef<HTMLElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className={`rmap tr-map ${drawn ? "is-drawn" : ""}`}>
      <svg viewBox="0 0 1000 560" role="img" aria-labelledby="rmap-title" className="rmap-svg">
        <title id="rmap-title">
          Routes to Patiala from New Delhi, Chandigarh, Ambala and Rajpura
        </title>
        <defs>
          <pattern id="rmap-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#2563eb22" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1000" height="560" fill="url(#rmap-grid)" />

        {mapped.map((o, i) => (
          <g
            key={o.id}
            className="tr-map-route"
            tabIndex={0}
            aria-label={`${o.name}, ${o.km} km to Patiala`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <path d={curve(o.x, o.y)} className="tr-map-road" pathLength={1} />
            <path d={curve(o.x, o.y)} className="tr-map-glow" pathLength={1} />
            {drawn && (
              <circle r="5" className="tr-map-runner">
                <animateMotion
                  dur={`${2.5 + i * 0.35}s`}
                  begin={`${0.9 + i * 0.22}s`}
                  repeatCount="indefinite"
                  path={curve(o.x, o.y)}
                />
              </circle>
            )}
            <circle cx={o.x} cy={o.y} r="9" className="tr-map-city" />
            <text x={o.x + 20} y={o.y} className="tr-map-label">
              <tspan className="tr-map-name" dy=".35em">
                {o.name}
              </tspan>
              <tspan className="tr-map-km" x={o.x + 20} dy="1.3em">
                {o.km} km
              </tspan>
            </text>
          </g>
        ))}

        <g className="tr-map-here">
          <circle cx={patialaPin.x} cy={patialaPin.y} r="44" className="tr-map-ring" />
          <circle cx={patialaPin.x} cy={patialaPin.y} r="44" className="tr-map-ring r2" />
          <circle cx={patialaPin.x} cy={patialaPin.y} r="15" className="tr-map-pin" />
          <text x={patialaPin.x} y={patialaPin.y + 62} textAnchor="middle" className="tr-map-label is-here">
            <tspan className="tr-map-here-name" dy=".9em">
              PATIALA
            </tspan>
            <tspan className="tr-map-km" x={patialaPin.x} dy="1.4em">
              Thapar campus
            </tspan>
          </text>
        </g>
      </svg>
      <figcaption>Road distance to Patiala. Schematic, not to scale. Hover a city to trace it.</figcaption>
    </figure>
  );
}
