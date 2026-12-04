"use client";

import type { PointerEvent, ReactNode } from "react";

function tiltPrint(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  const position = (event.clientX - bounds.left) / bounds.width - 0.5;
  stage.style.setProperty("--print-turn", `${position * 8}deg`);
}

export function PosterStage({ children }: { children: ReactNode }) {
  return (
    <div className="poster-stage" onPointerMove={tiltPrint}
      onPointerLeave={event => event.currentTarget.style.removeProperty("--print-turn")}>
      {children}
    </div>
  );
}
