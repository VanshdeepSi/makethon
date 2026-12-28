"use client";

// Ported verbatim from Makeathon prototype src/components/loader/DeskPortalLoader.tsx.
// Refactored only imports, dark navy grid extension, and official Makeathon hero targets.
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { reduce } from "@/lib/scroll";
import { projection, ease, glassMask, frameDuration } from "./projection";

// Sample real paint intervals. A single slow frame during bootstrap should
// never put a fast display on the lower decode budget.
function slowDisplay(): boolean | undefined {
  const times =
    (window as Window & { introFrames?: number[] }).introFrames ?? [];
  // Discard long pauses from script compilation and initial GPU setup.
  const gaps = times
    .slice(1)
    .map((v, i) => v - times[i])
    .filter((ms) => ms > 0 && ms <= 52)
    .sort((a, b) => a - b);
  if (gaps.length < 3) return;
  return gaps[Math.floor(gaps.length / 2)] > 26;
}

export default function DeskPortalLoader({
  complete,
  onPainted,
}: {
  complete: () => void;
  onPainted?: () => void;
}) {
  const root = useRef<HTMLDialogElement>(null);
  const [blocked, setBlocked] = useState(false);
  const power = useRef(() => {}),
    skip = useRef(() => {});

  useLayoutEffect(() => {
    const dialog = root.current!;
    const q = (s: string) => dialog.querySelector<HTMLElement>(s)!;
    const plate = q(".desk-plate"),
      video = dialog.querySelector("video")!,
      glass = q(".glass"),
      beam = q(".beam"),
      skipButton = q(".skip-intro");
    const hero = document.getElementById("hero-section");
    const header = document.querySelector<HTMLElement>("header.site-mast");
    if (!hero || !header) {
      complete();
      return;
    }
    const main = document.getElementById("main") ?? hero.parentElement!;
    const nodes = [hero, header];
    let compact = false;
    let portrait = window.innerWidth < window.innerHeight,
      done = false,
      fallback = false,
      switching = false;
    let raf = 0,
      decoded = 0,
      timer = 0,
      t = 0,
      lastMedia = -1;
    let playing = false,
      suspended = false;
    const initialW = dialog.clientWidth || window.innerWidth;
    const initialH = dialog.clientHeight || window.innerHeight;
    portrait = initialW < initialH;
    let project = projection(initialW, initialH, portrait);
    const startup = new AbortController();
    glass.style.clipPath = glassMask;
    const grid = document.createElement("div");
    grid.className = "crt-grid-ext grid-extension";
    main.insertBefore(grid, main.firstChild);
    if (!dialog.open) dialog.showModal();
    main.classList.add("in-flight");
    for (const node of nodes) node.classList.add("in-glass");

    // Helper: hide mismatched video frame during orientation switch (DevTools mobile inspect toggle)
    const posterMask = document.createElement("img");
    posterMask.alt = "";
    posterMask.className = "desk-warmup";
    posterMask.style.display = "none";
    plate.appendChild(posterMask);

    function syncOrientationPoster(show: boolean) {
      const targetPoster =
        "/loader/desk-" + (portrait ? "mobile" : "desktop") + "-poster.webp";
      if (posterMask.getAttribute("src") !== targetPoster) {
        posterMask.src = targetPoster;
      }
      posterMask.style.display = show ? "block" : "none";
      video.style.visibility = show ? "hidden" : "visible";
    }

    // Animate ONLY the official above-the-fold Makeathon 9.0 hero elements inside the CRT glass
    const wordmarkTarget = hero.querySelectorAll(".room-projection h1");
    const formatTarget = hero.querySelectorAll(".room-format");
    const metaTargets = hero.querySelectorAll(".room-where, .front-actions");
    const tl = gsap.timeline({ paused: true });
    if (wordmarkTarget.length) {
      tl.from(
        wordmarkTarget,
        {
          yPercent: -24,
          scale: 0.92,
          opacity: 0,
          duration: 0.36,
          ease: "back.out(1.65)",
        },
        0.85,
      );
    }
    if (formatTarget.length) {
      tl.from(
        formatTarget,
        { scale: 1.25, opacity: 0, duration: 0.24, ease: "back.out(2)" },
        1.14,
      );
    }
    if (metaTargets.length) {
      tl.from(
        metaTargets,
        { y: 14, opacity: 0, stagger: 0.055, duration: 0.22 },
        1.25,
      );
    }

    function killFrames() {
      startup.abort();
      cancelAnimationFrame(raf);
      if (decoded) video.cancelVideoFrameCallback?.(decoded);
      decoded = 0;
      clearTimeout(timer);
    }
    let finishing = false;
    let fadeTimer = 0;
    function finish(immediate = false) {
      if (done) return;
      if (immediate || reduce.matches) {
        done = true;
        clearTimeout(fadeTimer);
        killFrames();
        video.pause();
        tl.progress(1);
        complete();
        return;
      }
      if (finishing) return;
      finishing = true;
      killFrames();
      video.pause();
      tl.progress(1);
      // Lock live hero & header cleanly to 1:1 viewport parity before fading the portal out
      for (const node of nodes) {
        node.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
      }
      grid.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
      dialog.style.transition = "opacity 180ms ease-out";
      dialog.style.opacity = "0";
      fadeTimer = window.setTimeout(() => {
        if (done) return;
        done = true;
        complete();
      }, 190);
    }
    skip.current = () => finish(true);
    function measure() {
      const vw = dialog.clientWidth || window.innerWidth;
      const vh = dialog.clientHeight || window.innerHeight;
      project = projection(vw, vh, portrait);
    }
    function paint(time = t) {
      const vw = dialog.clientWidth || window.innerWidth;
      const vh = dialog.clientHeight || window.innerHeight;
      const { x, y, g, s, px, py, open, expand } = project(time);

      // Anchor glass aperture first, then derive the exact live-hero centering
      // from the measured CRT glass box so every viewport size (including DevTools
      // mobile inspect) zooms dead-center without sliding the monitor off-screen.
      const fire = ease(time, 0.44, 0.59);
      const glassScale = g / 1000;
      glass.style.transform =
        "translate3d(" +
        (x - g / 2) +
        "px," +
        (y - g * 0.375) +
        "px,0) scale(" +
        glassScale +
        ")";
      const gRect = glass.getBoundingClientRect();
      const glassCenterX = gRect.width > 0 ? gRect.left + gRect.width / 2 : x;
      const glassCenterY = gRect.height > 0 ? gRect.top + gRect.height / 2 : y;
      const targetScale =
        gRect.width > 0 && gRect.height > 0
          ? Math.max(vw / gRect.width, vh / gRect.height)
          : 1;
      const fitScale = Math.min(1, s);
      // Blend toward exact viewport fill (0, 0, vw, vh) as glass approaches full bleed
      const settle = targetScale <= 1.02 ? 1 : Math.max(0, Math.min(1, (1.12 - targetScale) / 0.12));
      const finalS = fitScale + (1 - fitScale) * settle;
      const cx = glassCenterX + (vw / 2 - glassCenterX) * settle;
      const cy = glassCenterY + (vh / 2 - glassCenterY) * settle;
      const tx = cx - (finalS * vw) / 2;
      const ty = cy - (finalS * vh) / 2;
      const view =
        "translate3d(" +
        (isFinite(tx) ? tx : px) +
        "px," +
        (isFinite(ty) ? ty : py) +
        "px,0) scale(" +
        finalS +
        ")";
      for (const node of nodes) node.style.transform = view;
      grid.style.transform = view;
      plate.style.clipPath = open;
      glass.style.opacity = String(
        ease(time, 0.42, 0.53) * (1 - ease(time, 2.7, 3.26)),
      );
      beam.style.opacity = String(fire * (1 - ease(time, 0.63, 0.8)));
      beam.style.transform = "scale(" + fire + "," + (1 + expand * 4) + ")";
      skipButton.style.opacity = String(1 - ease(time, 2.5, 2.92));
      if (time < 1.7 || tl.progress() !== 1) tl.time(time);
    }
    function onFrame(_: number, meta: VideoFrameCallbackMetadata) {
      if (done || switching || fallback || !playing) return;
      lastMedia = meta.mediaTime;
      decoded = video.requestVideoFrameCallback(onFrame);
    }
    let previousPaint = 0;
    function loop(now: number) {
      if (done || switching || fallback || !playing) return;
      const clock = video.currentTime;
      const dt = (now - previousPaint) / 1000;
      previousPaint = now;
      const prediction = t + dt;
      const tracking =
        dt > 0 &&
        dt < 0.05 &&
        Math.abs(clock - prediction) < 0.025 &&
        !video.paused &&
        video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
      const smooth = tracking
        ? clock + (prediction - clock) * Math.exp(-dt / 0.08)
        : clock;
      const limit =
        lastMedia >= 0 && clock - lastMedia < 0.12
          ? lastMedia + 1.25 * frameDuration * (compact ? 2 : 1)
          : smooth;
      const next = Math.max(t, Math.min(smooth, limit));

      if (next !== t) {
        t = next;
        paint();
      }
      if (t >= 3.57 || video.ended) finish(false);
      else raf = requestAnimationFrame(loop);
    }

    function quick() {
      if (done || fallback) return;
      killFrames();
      fallback = true;
      setBlocked(false);
      video.pause();
      dialog.dataset.fallback = "true";
      for (const node of nodes) node.style.removeProperty("transform");
      tl.progress(1);
      const startTime = performance.now();
      const show = (now: number) => {
        if (done) return;
        const v = ease(now - startTime, 30, reduce.matches ? 290 : 650);
        q(".crt").style.transform = "scaleY(" + (1 - v) + ")";
        if (v >= 1) finish();
        else raf = requestAnimationFrame(show);
      };
      raf = requestAnimationFrame(show);
    }
    function start() {
      if (done || fallback || switching || playing) return;
      playing = true;
      setBlocked(false);
      clearTimeout(timer);
      timer = window.setTimeout(
        () => finish(false),
        Math.max(0, 3600 - video.currentTime * 1000) + 1550,
      );
      lastMedia = -1;
      decoded = video.requestVideoFrameCallback?.(onFrame) ?? 0;
      previousPaint = 0;
      loop(performance.now());
    }
    function play() {
      if (done || fallback || switching || playing) return;
      if (document.hidden) {
        suspended = true;
        return;
      }
      clearTimeout(timer);
      timer = window.setTimeout(quick, 5500);
      video
        .play()
        .then(start)
        .catch((err) => {
          if (done || switching || fallback || err.name === "AbortError")
            return;
          if (err.name === "NotAllowedError") {
            clearTimeout(timer);
            setBlocked(true);
          } else quick();
        });
    }
    power.current = play;
    function ready() {
      if (!switching) return;
      if (t > 0) video.currentTime = t;
      else resume();
    }
    function resume() {
      if (!switching) return;
      switching = false;
      playing = false;
      syncOrientationPoster(false);
      play();
    }
    function source() {
      const base = "desk-" + (portrait ? "mobile" : "desktop");
      video.poster = "/loader/" + base + "-poster.webp";
      video.src = "/loader/" + (compact ? "compact/" : "") + base + ".mp4";
    }

    function resize() {
      if (fallback || done) return;
      const vw = dialog.clientWidth || window.innerWidth;
      const vh = dialog.clientHeight || window.innerHeight;
      const next = vw < vh;
      if (!video.src) {
        portrait = next;
        video.poster =
          "/loader/desk-" + (portrait ? "mobile" : "desktop") + "-poster.webp";
      } else if (next !== portrait) {
        t = Math.max(t, video.currentTime);
        portrait = next;
        switching = true;
        playing = false;
        killFrames();
        video.pause();
        syncOrientationPoster(true);
        source();
        timer = window.setTimeout(quick, 4500);
      } else if (
        video.videoWidth > 0 &&
        (video.videoWidth < video.videoHeight) !== portrait
      ) {
        syncOrientationPoster(true);
      }
      measure();
      paint();
    }
    const ro = new ResizeObserver(resize);
    ro.observe(dialog);
    window.visualViewport?.addEventListener("resize", resize);
    function visibility() {
      if (done || fallback) return;
      if (document.hidden && playing) {
        suspended = true;
        killFrames();
        playing = false;
        video.pause();
      } else if (!document.hidden && suspended) {
        suspended = false;
        play();
      }
    }
    const onEnded = () => finish(false);
    video.addEventListener("error", quick);
    video.addEventListener("loadedmetadata", ready);
    video.addEventListener("seeked", resume);
    video.addEventListener("ended", onEnded);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visibility);

    if (reduce.matches) {
      quick();
      onPainted?.();
    } else {
      video.poster =
        "/loader/desk-" + (portrait ? "mobile" : "desktop") + "-poster.webp";
      function selectSource(timeout = false) {
        if (startup.signal.aborted || video.src) return;
        const slow = slowDisplay();
        if (slow === undefined && !timeout) {
          requestAnimationFrame(() => selectSource());
          return;
        }
        compact = slow ?? false;
        source();
      }
      const delay = window.setTimeout(() => selectSource(true), 155);
      startup.signal.addEventListener("abort", () => clearTimeout(delay), {
        once: true,
      });
      selectSource();
      measure();
      paint();
      onPainted?.();

      const warm = new Image();
      warm.src = video.poster;
      warm.alt = "";
      warm.className = "desk-warmup";
      startup.signal.addEventListener(
        "abort",
        () => {
          warm.remove();
          if (!done && !switching && !fallback) paint();
        },
        { once: true },
      );
      const buffered = new Promise<void>((resolve) => {
        if (video.readyState >= HTMLMediaElement.HAVE_ENOUGH_DATA) resolve();
        else
          video.addEventListener("canplaythrough", () => resolve(), {
            once: true,
            signal: startup.signal,
          });
      });
      let last = performance.now(),
        stable = 0;
      function settle(now: number) {
        if (done || switching || playing || fallback || startup.signal.aborted)
          return;
        stable = now - last < 52 ? stable + 1 : 0;
        last = now;
        if (warm.isConnected && stable > 0 && stable < 4) {
          paint(0.64 + stable * 0.02);
        }
        if (stable >= (compact ? 4 : 6)) {
          startup.abort();
          play();
        } else raf = requestAnimationFrame(settle);
      }
      timer = window.setTimeout(() => {
        if (done || switching || playing || fallback) return;
        startup.abort();
        if (!video.src) source();
        cancelAnimationFrame(raf);
        play();
      }, 1700);
      Promise.allSettled([document.fonts.ready, warm.decode(), buffered]).then(
        () => {
          if (startup.signal.aborted) return;
          if (warm.naturalWidth && warm.complete) {
            glass.parentElement?.insertBefore(warm, glass.nextSibling);
            paint(1.32);
            beam.style.opacity = "0.8";
          }
          raf = requestAnimationFrame(settle);
        },
      );
    }

    return () => {
      done = true;
      clearTimeout(fadeTimer);
      killFrames();
      video.pause();
      dialog.style.removeProperty("opacity");
      dialog.style.removeProperty("transition");
      video.removeEventListener("error", quick);
      video.removeEventListener("loadedmetadata", ready);
      video.removeEventListener("seeked", resume);
      video.removeEventListener("ended", onEnded);
      ro.disconnect();
      window.visualViewport?.removeEventListener("resize", resize);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
      posterMask.remove();
      tl.revert();
      for (const node of nodes) {
        node.style.removeProperty("transform");
        node.classList.remove("in-glass");
      }
      grid.remove();
      main.classList.remove("in-flight");
      if (dialog.open) dialog.close();
    };
  }, [complete, onPainted]);

  return (
    <dialog
      ref={root}
      className="portal"
      aria-label="Makeathon 9.0 intro"
      onCancel={(e) => {
        e.preventDefault();
        skip.current();
      }}
    >
      <div className="desk-plate">
        <video muted playsInline preload="auto" />
      </div>
      <div className="glass">
        <div className="shine" />
        <div className="beam" />
      </div>
      <div className="crt" />
      {blocked && (
        <button className="power" onClick={() => power.current()}>
          PRESS TO POWER ON
        </button>
      )}
      <button className="skip-intro" onClick={() => skip.current()}>
        Skip intro <span>Esc</span>
      </button>
    </dialog>
  );
}
