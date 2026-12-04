"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function BuildRoom({ children }: { children: ReactNode }) {
  const room = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    const element = room.current!;
    let inView = false;
    const syncVisibility = () => element.toggleAttribute("data-visible", inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      preference.removeEventListener("change", update);
    };
  }, []);
  return (
    <div ref={room} className="build-room" data-playing={playing}>
      <div className="room-art" aria-hidden="true" />
      <div className="room-projection">{children}</div>
      <div className="cart-lane" aria-hidden="true"><i /></div>
      <button type="button" className="room-motion" aria-label={playing ? "Pause room animation" : "Play room animation"}
        title={playing ? "Pause room animation" : "Play room animation"} onClick={() => setPlaying(!playing)}>
        {playing ? "Ⅱ" : "▶"}
      </button>
    </div>
  );
}
