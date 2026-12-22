import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, type RefObject } from "react";
gsap.registerPlugin(ScrollTrigger);
export const reduce = matchMedia("(prefers-reduced-motion: reduce)");
export const sections = [
  "Hero",
  "About",
  "Tracks",
  "Prizes",
  "Schedule",
  "Sponsors",
  "FAQ",
];
export const anchor = (name: string) =>
  name === "Hero" ? "hero-section" : name.toLowerCase();
let lenis: Lenis | undefined,
  locks = 0;
export function initScroll() {
  const tick = (t: number) => lenis?.raf(t * 1000);
  function reset() {
    lenis?.destroy();
    lenis = undefined;
    if (!reduce.matches) {
      lenis = new Lenis({ lerp: 0.115 });
      lenis.on("scroll", ScrollTrigger.update);
      if (locks) lenis.stop();
    }
  }
  reset();
  reduce.addEventListener("change", reset);
  gsap.ticker.add(tick);
  const main = document.getElementById("smooth-content")!;
  const regions = Array.from(
    main.querySelectorAll<HTMLElement>(":scope > [data-surface]"),
  );
  const scenes = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) =>
        entry.target.classList.toggle("in-view", entry.isIntersecting),
      );
    },
    { rootMargin: "60px 0px" },
  );
  main
    .querySelectorAll(".hero,#tracks,.launch")
    .forEach((scene) => scenes.observe(scene));
  function snapshot() {
    return regions.map((el) => el.offsetTop);
  }
  let starts = snapshot(),
    width = innerWidth,
    height = innerHeight,
    id = 0,
    oldY = scrollY;
  // Retain the last geometry from before the viewport changed. Use layout
  // offsets so temporary entrance transforms never influence this anchor.
  function remember() {
    if (width === innerWidth && height === innerHeight) oldY = scrollY;
  }
  function refresh() {
    cancelAnimationFrame(id);
    id = requestAnimationFrame(() => {
      const next = snapshot();
      const moved =
        width !== innerWidth || Math.abs(height - innerHeight) > 125;
      if (moved && !main.classList.contains("in-flight")) {
        const i = Math.max(
          0,
          starts.findLastIndex((v) => v <= oldY + 1),
        );
        const ratio =
          (oldY - starts[i]) /
          Math.max(
            1,
            (starts[i + 1] ?? starts[i] + regions[i].clientHeight) - starts[i],
          );
        const top =
          next[i] +
          ratio *
            ((next[i + 1] ?? next[i] + regions[i].clientHeight) - next[i]);
        lenis?.resize();
        if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
        else window.scrollTo(0, top);
      }
      width = innerWidth;
      height = innerHeight;
      starts = next;
      oldY = scrollY;
      lenis?.resize();
      ScrollTrigger.refresh();
    });
  }
  const auditing = new URLSearchParams(location.search).has("motion-audit");
  function report() {
    main.dataset.triggers = String(ScrollTrigger.getAll().length);
  }
  if (auditing) ScrollTrigger.addEventListener("refresh", report);
  const layout = new ResizeObserver(refresh);
  layout.observe(main);
  addEventListener("resize", refresh);
  addEventListener("scroll", remember, { passive: true });
  return () => {
    scenes.disconnect();
    if (auditing) ScrollTrigger.removeEventListener("refresh", report);
    layout.disconnect();
    cancelAnimationFrame(id);
    removeEventListener("resize", refresh);
    removeEventListener("scroll", remember);
    gsap.ticker.remove(tick);
    reduce.removeEventListener("change", reset);
    lenis?.destroy();
    lenis = undefined;
  };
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
  const top = fraction * (document.documentElement.scrollHeight - innerHeight);
  if (lenis) lenis.scrollTo(top, { immediate: true });
  else window.scrollTo(0, top);
}
export function go(name: string, done?: () => void) {
  const el = document.getElementById(anchor(name))!;
  // Closing a modal can restore native scroll before Lenis sees that position.
  const top = el.getBoundingClientRect().top + scrollY;
  if (lenis && !lenis.isStopped && Math.abs(top - scrollY) > 1)
    lenis.scrollTo(top, { duration: 0.95, onComplete: () => done?.() });
  else {
    window.scrollTo(0, top);
    done?.();
  }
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
    const d = Math.min(devicePixelRatio || 1, 1.5);
    resized = true;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * d;
    canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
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
