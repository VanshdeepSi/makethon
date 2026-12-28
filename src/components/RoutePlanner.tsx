"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { origins, type Mode } from "@/config/reach";
import { TravelServices } from "@/components/TravelServices";
import { reduce } from "@/lib/scroll";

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

const MODE_NAME: Record<Mode, string> = {
  train: "Train",
  bus: "Bus",
  cab: "Cab",
  air: "Flight",
};

function handleChoiceKeys(event: React.KeyboardEvent<HTMLDivElement>) {
  const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
  if (!keys.includes(event.key)) return;
  const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
  const current = buttons.indexOf(event.target as HTMLButtonElement);
  if (current < 0) return;
  event.preventDefault();
  const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? buttons.length - 1
        : (current + step + buttons.length) % buttons.length;
  buttons[next].focus();
  buttons[next].click();
}

function Icon({ mode, className }: { mode: Mode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {ICONS[mode]}
    </svg>
  );
}

function AnimatedKm({ km }: { km: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce.matches) {
      el.textContent = `${km} km`;
      return;
    }
    const start = performance.now();
    const dur = 480;
    let raf = 0;
    const tick = (now: number) => {
      const u = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - u, 3);
      el.textContent = `${Math.round(km * eased)} km`;
      if (u < 1) raf = requestAnimationFrame(tick);
      else el.textContent = `${km} km`;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [km]);
  return (
    <span ref={ref} className="tr-km-num">
      {km} km
    </span>
  );
}

function PixelJourneyLine({ from, mode, km }: { from: string; mode: Mode; km: number }) {
  return (
    <div className="tr-journey">
      <div className="tr-journey-track" aria-hidden="true">
        <span className="tr-j-rail" />
        <span className="tr-j-fill" />
        <span className="tr-j-start" />
        <span className="tr-j-end" />
        <span className="tr-j-vehicle">
          <Icon mode={mode} className="tr-j-icon" />
        </span>
      </div>
      <div className="tr-journey-labels">
        <span>{from}</span>
        <AnimatedKm km={km} />
        <span className="tr-j-dest">Thapar</span>
      </div>
    </div>
  );
}

export function RoutePlanner() {
  const [originId, setOriginId] = useState<string>(origins[0].id);
  const origin = origins.find((o) => o.id === originId) ?? origins[0];
  const [modeIdx, setModeIdx] = useState(0);
  const option = origin.options[Math.min(modeIdx, origin.options.length - 1)];
  const id = useId();
  const modeBarRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [slider, setSlider] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const bar = modeBarRef.current;
    if (!bar) return;
    const measure = () => {
      const active = bar.querySelector<HTMLButtonElement>('[aria-selected="true"]');
      if (!active) return;
      setSlider({ left: active.offsetLeft, width: active.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(bar);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [originId, modeIdx]);

  function pickOrigin(next: string) {
    setOriginId(next);
    setModeIdx(0);
    if (window.innerWidth >= 1024 && bodyRef.current) {
      const top = bodyRef.current.getBoundingClientRect().top;
      if (top < 90) {
        bodyRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  return (
    <div className="tr-planner">
      <div className="tr-from">
        <p className="tr-col-label" id={`${id}-from`}>
          Coming from
        </p>
        <div
          className="tr-origins"
          role="radiogroup"
          aria-labelledby={`${id}-from`}
          onKeyDown={handleChoiceKeys}
        >
          {origins.map((o) => (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={o.id === originId}
              tabIndex={o.id === originId ? 0 : -1}
              className="tr-origin"
              onClick={() => pickOrigin(o.id)}
            >
              <span className="tr-origin-name">{o.name}</span>
              <span className="tr-origin-km">{o.km} km</span>
            </button>
          ))}
        </div>
      </div>

      <div ref={bodyRef} className="tr-body">
        <div
          ref={modeBarRef}
          className="tr-modes"
          role="tablist"
          aria-label={`Ways to travel from ${origin.name}`}
          onKeyDown={handleChoiceKeys}
        >
          <span
            className="tr-mode-slider"
            style={{
              transform: `translateX(${slider.left}px)`,
              width: `${slider.width}px`,
            }}
            aria-hidden="true"
          />
          {origin.options.map((opt, i) => (
            <button
              key={opt.mode}
              type="button"
              role="tab"
              id={`${id}-tab-${opt.mode}`}
              aria-selected={i === modeIdx}
              tabIndex={i === modeIdx ? 0 : -1}
              aria-controls={`${id}-panel`}
              className="tr-mode"
              onClick={() => setModeIdx(i)}
            >
              <Icon mode={opt.mode} className="tr-mode-icon" />
              <span className="tr-mode-copy">
                <span className="tr-mode-name">
                  {MODE_NAME[opt.mode]}
                  {opt.best && <em className="tr-best">Best</em>}
                </span>
                <span className="tr-mode-time">{opt.time}</span>
                <span className="tr-mode-cost">{opt.cost}</span>
              </span>
            </button>
          ))}
        </div>

        <div
          key={`${origin.id}-${option.mode}`}
          id={`${id}-panel`}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`${id}-tab-${option.mode}`}
          className={`tr-panel ${option.mode === "train" || option.mode === "bus" ? "has-services" : ""}`}
        >
          <div className="tr-summary">
            <div className="tr-summary-head">
              <Icon mode={option.mode} className="tr-summary-icon" />
              <div>
                <h3 className="tr-summary-title">
                  {origin.name} to Thapar by {MODE_NAME[option.mode].toLowerCase()}
                </h3>
                <div className="tr-meta-row">
                  <span>{option.time}</span>
                  <span>{option.cost}</span>
                </div>
              </div>
            </div>

            <PixelJourneyLine from={origin.name} mode={option.mode} km={origin.km} />

            <ol className="tr-steps">
              {option.steps.map((s, i) => (
                <li key={s} style={{ "--i": i } as React.CSSProperties}>
                  <span className="tr-step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
              <li
                style={{ "--i": option.steps.length } as React.CSSProperties}
                className="tr-arrive"
              >
                <span className="tr-step-num" aria-hidden="true">
                  ★
                </span>
                <span>
                  <b>Thapar Institute of Engineering and Technology</b>, Patiala
                </span>
              </li>
            </ol>

            {option.tip && <p className="tr-tip">{option.tip}</p>}
          </div>

          <TravelServices originId={origin.id} mode={option.mode} />
        </div>
      </div>
    </div>
  );
}
