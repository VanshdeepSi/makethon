"use client";

import { useSyncExternalStore } from "react";

const UNITS = [
  { key: "days", label: "Days", ms: 86_400_000 },
  { key: "hours", label: "Hours", ms: 3_600_000 },
  { key: "minutes", label: "Minutes", ms: 60_000 },
  { key: "seconds", label: "Seconds", ms: 1_000 },
] as const;

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1_000);
  return () => clearInterval(id);
}
const nowSecond = () => Math.floor(Date.now() / 1_000) * 1_000;
// Server and first client render match: digits stay as dashes until hydration.
const serverNow = () => null;

/** A single digit that rolls up when it changes. The key remounts it, so the CSS
    animation replays only for digits whose value actually changed. */
function Digit({ value }: { value: string }) {
  return (
    <span className="cd-digit">
      <span key={value} className="cd-digit-roll">
        {value}
      </span>
    </span>
  );
}

/** Small inline countdown, for one-line contexts such as the pre-register band. */
export function Countdown({ targetISO }: { targetISO: string }) {
  const now = useSyncExternalStore(subscribe, nowSecond, serverNow);
  if (now === null) return <span className="countdown">&nbsp;</span>;
  const left = Math.max(0, new Date(targetISO).getTime() - now);
  const d = Math.floor(left / 86_400_000);
  const h = Math.floor((left % 86_400_000) / 3_600_000);
  const m = Math.floor((left % 3_600_000) / 60_000);
  return (
    <span className="countdown">
      {d}d {h}h {m}m
    </span>
  );
}

/** The large animated timer: "Registrations open in" days, hours, minutes, seconds. */
export function BigCountdown({
  targetISO,
  label,
  sub,
  doneLabel,
  className = "",
}: {
  targetISO: string;
  label: string;
  /** Small line under the label, such as the exact date. */
  sub?: string;
  doneLabel: string;
  className?: string;
}) {
  const now = useSyncExternalStore(subscribe, nowSecond, serverNow);
  const target = new Date(targetISO).getTime();
  const left = now === null ? null : Math.max(0, target - now);

  if (left === 0) {
    return (
      <div className={`bigcd bigcd-done ${className}`} role="status">
        <p className="bigcd-label">{doneLabel}</p>
      </div>
    );
  }

  const parts = UNITS.map((u, i) => {
    if (left === null) return { ...u, text: "--" };
    const bigger = i === 0 ? Infinity : UNITS[i - 1].ms;
    const n = Math.floor((left % bigger) / u.ms);
    return { ...u, text: String(n).padStart(2, "0") };
  });

  // Screen readers get one sentence that updates once a minute, not every second.
  const spoken =
    left === null
      ? label
      : `${label} ${parts[0].text} days, ${parts[1].text} hours and ${parts[2].text} minutes`;

  return (
    <div className={`bigcd ${className}`}>
      <p className="bigcd-label" aria-hidden="true">
        <span className="bigcd-pulse" />
        {label}
        {sub && <span className="bigcd-sub">{sub}</span>}
      </p>
      <p className="sr-only" aria-live="polite">
        {spoken}
      </p>
      <ol className="bigcd-units" aria-hidden="true">
        {parts.map((p) => (
          <li key={p.key} className={`bigcd-unit bigcd-${p.key}`}>
            <span className="bigcd-num">
              {p.text.split("").map((ch, i) => (
                <Digit key={i} value={ch} />
              ))}
            </span>
            <span className="bigcd-unit-label">{p.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
