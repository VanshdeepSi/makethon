"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export const reduce = {
  get matches() {
    return prefersReducedMotion();
  },
};

let lenis: Lenis | undefined,
  locks = 0;

export function initScroll() {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tick = (t: number) => lenis?.raf(t * 1000);

  function reset() {
    lenis?.destroy();
    lenis = undefined;
    if (!media.matches) {
      lenis = new Lenis({ lerp: 0.115 });
      lenis.on("scroll", ScrollTrigger.update);
      if (locks) lenis.stop();
    }
  }

  reset();
  media.addEventListener("change", reset);
  gsap.ticker.add(tick);

  const main = document.getElementById("main");
  const scenes = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) =>
        entry.target.classList.toggle("in-view", entry.isIntersecting),
      );
    },
    { rootMargin: "80px 0px" },
  );

  function observeScenes() {
    scenes.disconnect();
    if (!main) return;
    main
      .querySelectorAll(".build-room, .hero, #tracks, .launch, .confetti-finale")
      .forEach((scene) => scenes.observe(scene));
  }
  observeScenes();

  let id = 0;
  function refresh() {
    cancelAnimationFrame(id);
    id = requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
    });
  }

  const layout = new ResizeObserver(refresh);
  if (main) layout.observe(main);

  const mutations = new MutationObserver(() => {
    observeScenes();
    refresh();
  });
  if (main) mutations.observe(main, { childList: true });

  window.addEventListener("resize", refresh);

  return () => {
    scenes.disconnect();
    mutations.disconnect();
    layout.disconnect();
    cancelAnimationFrame(id);
    window.removeEventListener("resize", refresh);
    gsap.ticker.remove(tick);
    media.removeEventListener("change", reset);
    lenis?.destroy();
    lenis = undefined;
  };
}

export function refreshScroll() {
  lenis?.resize();
  ScrollTrigger.refresh();
}

export function scrollToTopImmediate() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

export function lock() {
  if (++locks === 1) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }
  return () => {
    if (--locks === 0) {
      document.documentElement.style.overflow = "";
      lenis?.start();
    }
  };
}

export function scrubPage(fraction: number) {
  if (locks) return;
  const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const top = fraction * max;
  if (lenis) lenis.scrollTo(top, { immediate: true });
  else window.scrollTo(0, top);
}

export function goToElement(el: HTMLElement, done?: () => void) {
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 68);
  if (lenis && !lenis.isStopped && Math.abs(top - window.scrollY) > 1) {
    lenis.scrollTo(top, { duration: 0.95, onComplete: () => done?.() });
  } else {
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    done?.();
  }
}

export function go(id: string, done?: () => void) {
  const el = document.getElementById(id);
  if (!el) {
    done?.();
    return;
  }
  goToElement(el, done);
}

export function useMotion(
  ref: RefObject<HTMLElement | null>,
  setup: (compact: boolean) => void | (() => void),
) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        compact: "(max-width: 1023px)",
        phone: "(max-width: 639px)",
      },
      (ctx) => {
        if (ctx.conditions?.motion) return setup(!!ctx.conditions.compact);
      },
      ref,
    );
    return () => media.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

export function canvasLoop(
  canvas: HTMLCanvasElement,
  draw: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    time: number,
  ) => void,
  needsPaint: () => boolean = () => true,
) {
  const ctx = canvas.getContext("2d")!;
  let frame = 0,
    w = 0,
    h = 0,
    visible = false,
    resized = true;
  const resize = new ResizeObserver(() => {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    resized = true;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.round(w * d));
    canvas.height = Math.max(1, Math.round(h * d));
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h, performance.now());
      resized = false;
    }
  });
  function loop(t: number) {
    if (resized || needsPaint()) {
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h, t);
      resized = false;
    }
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(loop);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  resize.observe(canvas);
  observer.observe(canvas);
  document.addEventListener("visibilitychange", update);
  return () => {
    resize.disconnect();
    observer.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", update);
  };
}
