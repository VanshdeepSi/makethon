"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";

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
    const syncVisibility = () =>
      element.toggleAttribute("data-visible", inView && !document.hidden);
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

  // Subtle pointer-driven depth parallax on desktop without disturbing alignment
  useMotion(room, (compact) => {
    if (compact) return;
    const scene = room.current!;
    const art = scene.querySelector<HTMLElement>(".room-art");
    const proj = scene.querySelector<HTMLElement>(".room-projection");
    if (!art || !proj) return;

    const params = { duration: 0.65, ease: "power3.out" };
    const artX = gsap.quickTo(art, "x", params);
    const artY = gsap.quickTo(art, "y", params);
    const projX = gsap.quickTo(proj, "x", params);
    const projY = gsap.quickTo(proj, "y", params);

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse" || scene.closest("[inert]")) return;
      const rect = scene.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      artX(x * -8);
      artY(y * -4);
      projX(x * 10);
      projY(y * 5);
    }

    function settle() {
      artX(0);
      artY(0);
      projX(0);
      projY(0);
    }

    scene.addEventListener("pointermove", follow);
    scene.addEventListener("pointerleave", settle);
    return () => {
      scene.removeEventListener("pointermove", follow);
      scene.removeEventListener("pointerleave", settle);
    };
  });

  return (
    <div ref={room} className="build-room" data-playing={playing}>
      <div className="room-art" aria-hidden="true">
        <span className="room-crt-scanlines" />
        <span className="room-mon-flicker m1" />
        <span className="room-mon-flicker m2" />
        <span className="room-mon-flicker m3" />
      </div>
      <div className="room-projection">{children}</div>
      <div className="cart-lane" aria-hidden="true"><i /></div>
      <button
        type="button"
        className="room-motion"
        aria-label={playing ? "Pause room animation" : "Play room animation"}
        title={playing ? "Pause room animation" : "Play room animation"}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? "Ⅱ" : "▶"}
      </button>
    </div>
  );
}
