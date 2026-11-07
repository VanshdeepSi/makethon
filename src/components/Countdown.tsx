"use client";

import { useSyncExternalStore } from "react";

const DAY = 86_400_000;
const HOUR = 3_600_000;
const MIN = 60_000;

// A one-minute clock is enough for "83 days, 15 hours, 57 minutes".
function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 15_000);
  return () => clearInterval(id);
}
const nowMinute = () => Math.floor(Date.now() / MIN) * MIN;
const serverNow = () => null; // server and first client render match

export function Countdown({ targetISO }: { targetISO: string }) {
  const now = useSyncExternalStore(subscribe, nowMinute, serverNow);
  if (now === null) return <span className="countdown">&nbsp;</span>;

  const left = Math.max(0, new Date(targetISO).getTime() - now);
  const d = Math.floor(left / DAY);
  const h = Math.floor((left % DAY) / HOUR);
  const m = Math.floor((left % HOUR) / MIN);

  return (
    <span className="countdown">
      {d}d {h}h {m}m
    </span>
  );
}
