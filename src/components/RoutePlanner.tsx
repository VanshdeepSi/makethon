"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { origins, type Mode } from "@/config/reach";
import { TravelServices } from "@/components/TravelServices";

const ICONS: Record<Mode, React.ReactNode> = {
  train: (
    <path d="M7 3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 8h16M8 21l2-4m6 4-2-4M8.5 14h.01M15.5 14h.01" />
  ),
  bus: (
    <path d="M5 17h14M6 17V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9M6 11h12M8 20v-3m8 3v-3M9 14h.01M15 14h.01" />
  ),
  cab: (
    <path d="M5 16h14M6 16l1.4-5a2 2 0 0 1 1.9-1.5h5.4a2 2 0 0 1 1.9 1.5L18 16M6 16v3m12-3v3M8.5 13h.01M15.5 13h.01M10 6h4" />
  ),
  air: (
    <path d="M10.5 21 12 16l7.5 2.5a1.5 1.5 0 0 0 1.5-2.6L13 10V5a1.5 1.5 0 0 0-3 0v5l-8 5.9A1.5 1.5 0 0 0 3.5 18.5L11 16" />
  ),
};

const MODE_NAME: Record<Mode, string> = { train: "Train", bus: "Bus", cab: "Cab", air: "Flight" };

// Radio groups and tabs expose one tab stop and support arrow-key selection.
function handleChoiceKeys(event: React.KeyboardEvent<HTMLDivElement>) {
  const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
  if (!keys.includes(event.key)) return;
  const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
  const current = buttons.indexOf(event.target as HTMLButtonElement);
  if (current < 0) return;
  event.preventDefault();
  const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
  const next = event.key === "Home" ? 0
    : event.key === "End" ? buttons.length - 1
    : (current + step + buttons.length) % buttons.length;
  buttons[next].focus();
  buttons[next].click();
}

// A horizontal journey line: the origin, a vehicle that travels the line, and
// the campus. Replays on every selection because the panel is keyed.
// A horizontal journey line: the origin, a vehicle that travels the line, and
// the campus. Built from HTML so the end dots stay round at any width. Replays
// on every selection because the panel is keyed.
function JourneyLine({ from, mode, km }: { from: string; mode: Mode; km: number }) {
  return (
    <div className="journey">
      <div className="journey-track" aria-hidden="true">
        <span className="journey-rail" />
        <span className="journey-fill" />
        <span className="journey-start" />
        <span className="journey-end" />
        <span className="journey-vehicle">
          <Icon mode={mode} className="journey-vehicle-icon" />
        </span>
      </div>
      <div className="journey-labels">
        <span>{from}</span>
        <span className="journey-km">{km} km</span>
        <span className="journey-to">Thapar</span>
      </div>
    </div>
  );
}

function Icon({ mode, className }: { mode: Mode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {ICONS[mode]}
    </svg>
  );
}

// Pick where you are coming from, then compare the ways to travel side by side.
// One choice at a time instead of scrolling past every mode.
export function RoutePlanner() {
  const [originId, setOriginId] = useState<string>(origins[0].id);
  const origin = origins.find((o) => o.id === originId) ?? origins[0];
  const [modeIdx, setModeIdx] = useState(0);
  const option = origin.options[Math.min(modeIdx, origin.options.length - 1)];
  const id = useId();

  function pickOrigin(next: string) {
    setOriginId(next);
    setModeIdx(0);
  }

  return (
    <div className="planner">
      <div className="planner-from">
        <p className="planner-label" id={`${id}-from`}>
          Coming from
        </p>
        <div className="planner-origins" role="radiogroup" aria-labelledby={`${id}-from`} onKeyDown={handleChoiceKeys}>
          {origins.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={o.id === originId}
              tabIndex={o.id === originId ? 0 : -1}
              className="planner-origin"
              onClick={() => pickOrigin(o.id)}
            >
              <span className="planner-origin-name">{o.name}</span>
              <span className="planner-origin-km">{o.km} km</span>
            </button>
          ))}
        </div>
      </div>

      <div className="planner-body">
        <div className="planner-modes" role="tablist" aria-label={`Ways to travel from ${origin.name}`} onKeyDown={handleChoiceKeys}>
          {origin.options.map((opt, i) => (
            <button
              key={opt.mode}
              type="button"
              role="tab"
              id={`${id}-tab-${opt.mode}`}
              aria-selected={i === modeIdx}
              tabIndex={i === modeIdx ? 0 : -1}
              aria-controls={`${id}-panel`}
              className="planner-mode"
              onClick={() => setModeIdx(i)}
            >
              <Icon mode={opt.mode} className="planner-mode-icon" />
              <span className="planner-mode-name">{MODE_NAME[opt.mode]}</span>
              <span className="planner-mode-time">{opt.time}</span>
              <span className="planner-mode-cost">{opt.cost}</span>
              {opt.best && <span className="planner-best">Best</span>}
            </button>
          ))}
        </div>

        {/* Keyed on the selection so the panel replays its entrance animation. */}
        <div
          key={`${origin.id}-${option.mode}`}
          id={`${id}-panel`}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`${id}-tab-${option.mode}`}
          className="planner-panel"
        >
          <Image
            src="/brand/mlsc-logo.png"
            alt=""
            width={36}
            height={31}
            className="planner-mark"
            aria-hidden="true"
          />
          <div className="planner-route-col">
          <div className="planner-route">
          <div className="planner-panel-head">
            <Icon mode={option.mode} className="planner-panel-icon" />
            <div>
              <p className="planner-panel-title">
                {origin.name} to Thapar by {MODE_NAME[option.mode].toLowerCase()}
              </p>
              <p className="planner-panel-meta">
                {option.time} · {option.cost}
              </p>
            </div>
          </div>
          <JourneyLine from={origin.name} mode={option.mode} km={origin.km} />
          <ol className="planner-steps">
            {option.steps.map((s, i) => (
              <li key={s} style={{ "--i": i } as React.CSSProperties}>
                <span className="planner-step-dot" aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
            <li style={{ "--i": option.steps.length } as React.CSSProperties} className="planner-arrive">
              <span className="planner-step-dot" aria-hidden="true" />
              <span>
                <b>Thapar Institute of Engineering and Technology</b>, Patiala
              </span>
            </li>
          </ol>
          {option.tip && <p className="planner-tip">{option.tip}</p>}
          </div>
          </div>
          <TravelServices originId={origin.id} mode={option.mode} />
        </div>
      </div>
    </div>
  );
}
