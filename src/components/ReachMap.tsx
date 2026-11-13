"use client";

import { origins, patialaPin } from "@/config/reach";

const mapped = origins.filter((o) => !o.hideOnMap);

// Gentle curve from a city to Patiala, so routes read as roads rather than rays.
function curve(x: number, y: number) {
  const mx = (x + patialaPin.x) / 2;
  const my = (y + patialaPin.y) / 2;
  const dx = patialaPin.x - x;
  const dy = patialaPin.y - y;
  // Bend perpendicular to the line by 12% of its length.
  const cx = mx - dy * 0.12;
  const cy = my + dx * 0.12;
  return `M${x} ${y} Q${cx} ${cy} ${patialaPin.x} ${patialaPin.y}`;
}

// Schematic route map. Hover or focus a city to light up its route.
export function ReachMap() {
  return (
    <figure className="rmap">
      <svg viewBox="0 0 1000 560" role="img" aria-labelledby="rmap-title" className="rmap-svg">
        <title id="rmap-title">
          Routes to Patiala from New Delhi, Chandigarh, Ambala and Rajpura
        </title>
        <defs>
          <pattern id="rmap-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.2" className="rmap-grid-dot" />
          </pattern>
        </defs>
        <rect width="1000" height="560" fill="url(#rmap-grid)" />

        {mapped.map((o, i) => (
          <g
            key={o.id}
            className="rmap-route"
            tabIndex={0}
            aria-label={`${o.name}, ${o.km} km to Patiala`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <path d={curve(o.x, o.y)} className="rmap-road" pathLength={1} />
            <path d={curve(o.x, o.y)} className="rmap-road-glow" pathLength={1} />
            {/* A dot travels each road toward Patiala, on a loop. */}
            <circle r="5" className="rmap-runner">
              <animateMotion
                dur={`${2.4 + i * 0.35}s`}
                begin={`${1.2 + i * 0.25}s`}
                repeatCount="indefinite"
                path={curve(o.x, o.y)}
              />
            </circle>
            <circle cx={o.x} cy={o.y} r="9" className="rmap-city" />
            <text x={o.x + 20} y={o.y} className="rmap-label">
              <tspan className="rmap-name" dy=".35em">
                {o.name}
              </tspan>
              <tspan className="rmap-km" x={o.x + 20} dy="1.3em">
                {o.km} km
              </tspan>
            </text>
          </g>
        ))}

        <g className="rmap-here">
          <circle cx={patialaPin.x} cy={patialaPin.y} r="44" className="rmap-here-ring" />
          <circle cx={patialaPin.x} cy={patialaPin.y} r="44" className="rmap-here-ring rmap-here-ring-2" />
          <circle cx={patialaPin.x} cy={patialaPin.y} r="16" className="rmap-here-dot" />
          <text x={patialaPin.x} y={patialaPin.y + 62} textAnchor="middle" className="rmap-label">
            <tspan className="rmap-here-name" dy=".9em">
              PATIALA
            </tspan>
            <tspan className="rmap-km" x={patialaPin.x} dy="1.4em">
              Thapar campus
            </tspan>
          </text>
        </g>
      </svg>
      <figcaption>Road distance to Patiala. Schematic, not to scale. Hover a city to trace it.</figcaption>
    </figure>
  );
}
