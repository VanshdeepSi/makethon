"use client";

// Optimized 3D CRT desk portal loader (~3.1s total at 1.15× synced playback)
// featuring a diegetic 90s TIET + MLSC BIOS POST splash with the real official
// Thapar Institute (TIET) logo, full readable POST pause, zero mid-line cutoff,
// uniform portrait framing with zero black bottom bar, and seamless crossfade.
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { reduce } from "@/lib/scroll";
import { projection, ease, glassMask, frameDuration } from "./projection";

const PLAYBACK_RATE = 1.15;

// Sample real paint intervals so low-refresh / busy GPUs pick compact video cleanly.
function slowDisplay(): boolean | undefined {
  const times =
    (window as Window & { introFrames?: number[] }).introFrames ?? [];
  const gaps = times
    .slice(1)
    .map((v, i) => v - times[i])
    .filter((ms) => ms > 0 && ms <= 52)
    .sort((a, b) => a - b);
  if (gaps.length < 3) return;
  return gaps[Math.floor(gaps.length / 2)] > 26;
}

const BIOS_LINES = [
  "TIET-BIOS v9.0 // THAPAR INSTITUTE, PATIALA",
  "ORG    : MICROSOFT LEARN STUDENT CHAPTER",
  "EVENT  : MAKEATHON 9.0 [24H // ₹1,20,000] ... OK",
  "STATUS : BOOTING MAKEATHON_9.SYS ...",
];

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
      bios = q(".bios-screen"),
      biosFlash = q(".bios-flash"),
      skipButton = q(".skip-intro");
    const biosLineEls = Array.from(
      bios.querySelectorAll<HTMLElement>(".bios-line"),
    );
    const hero = document.getElementById("hero-section");
    const header = document.querySelector<HTMLElement>("header.site-mast");
    if (!hero || !header) {
      complete();
      return;
    }
    // Pin scroll to y=0 before locking hero inside CRT glass so refreshing mid-page
    // never renders the fixed navbar over MAKEATHON 9.0.
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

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
    let vw = dialog.clientWidth || window.innerWidth;
    let vh = dialog.clientHeight || window.innerHeight;
    portrait = vw < vh;
    let project = projection(vw, vh, portrait);
    const startup = new AbortController();
    glass.style.clipPath = glassMask;
    const grid = document.createElement("div");
    grid.className = "crt-grid-ext grid-extension";
    main.insertBefore(grid, main.firstChild);
    if (!dialog.open) dialog.showModal();
    main.classList.add("in-flight");
    for (const node of nodes) node.classList.add("in-glass");

    // Hide mismatched video frame during orientation switch (DevTools mobile inspect toggle)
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

    // Hero powers up inside CRT glass right after complete BIOS POST pause (t = 1.48s -> 2.02s).
    // Rise gently from y: 10 (never negative yPercent) so wordmark never crowds the navbar.
    const wordmarkTarget = hero.querySelectorAll(".room-projection h1");
    const formatTarget = hero.querySelectorAll(".room-format");
    const metaTargets = hero.querySelectorAll(".room-where, .front-actions");
    const tl = gsap.timeline({ paused: true });
    if (wordmarkTarget.length) {
      tl.from(
        wordmarkTarget,
        {
          y: 12,
          scale: 0.94,
          opacity: 0,
          duration: 0.34,
          ease: "back.out(1.5)",
        },
        1.46,
      );
    }
    if (formatTarget.length) {
      tl.from(
        formatTarget,
        { scale: 1.14, opacity: 0, duration: 0.22, ease: "back.out(2)" },
        1.58,
      );
    }
    if (metaTargets.length) {
      tl.from(
        metaTargets,
        { y: 10, opacity: 0, stagger: 0.05, duration: 0.2 },
        1.66,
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
        bios.style.opacity = "0";
        complete();
        return;
      }
      if (finishing) return;
      finishing = true;
      killFrames();
      video.pause();
      tl.progress(1);
      bios.style.opacity = "0";
      for (const node of nodes) {
        node.style.transform = "translate3d(0px, 0px, 0px) scale(1)";
        node.style.willChange = "auto";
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
      vw = dialog.clientWidth || window.innerWidth;
      vh = dialog.clientHeight || window.innerHeight;
      project = projection(vw, vh, portrait);
    }

    function paintBios(time: number) {
      // Video time 0.24 -> 1.48s: brisk full typing (0.32 -> 1.00), then ~330ms readable
      // pause with all 4 lines 100% complete (1.00 -> 1.38) before phosphor flash!
      const showIn = ease(time, 0.24, 0.34);
      const fadeOut = 1 - ease(time, 1.38, 1.48);
      const vis = showIn * fadeOut;
      bios.style.opacity = vis > 0.002 ? vis.toFixed(3) : "0";

      const lineWindows: [number, number][] = [
        [0.32, 0.5],
        [0.48, 0.66],
        [0.62, 0.86],
        [0.82, 1.0],
      ];
      for (let i = 0; i < biosLineEls.length; i++) {
        const [a, b] = lineWindows[i];
        const p = Math.max(0, Math.min(1, (time - a) / (b - a)));
        const full = BIOS_LINES[i];
        const chars = Math.ceil(p * full.length);
        const el = biosLineEls[i];
        const cursor =
          i === biosLineEls.length - 1 && p >= 1 && Math.floor(time * 8) % 2 === 0
            ? " _"
            : "";
        el.textContent = p <= 0 ? "" : full.slice(0, chars) + cursor;
        el.style.opacity = p > 0 ? "1" : "0";
      }

      // Crisp ~140ms white/cyan phosphor flash transitioning BIOS -> live hero (t = 1.38..1.54)
      const flash =
        time >= 1.38 && time <= 1.54
          ? Math.sin(((time - 1.38) / 0.16) * Math.PI) * 0.88
          : 0;
      biosFlash.style.opacity = flash > 0.005 ? flash.toFixed(3) : "0";
    }

    function paint(time = t) {
      const { x, y, g, s, z, px, py, open, expand } = project(time);

      // Apply uniform crop zoom to .desk-plate (eliminates mobile under-desk black void)
      plate.style.transform = z !== 1 ? `scale(${z})` : "";

      const fire = ease(time, 0.2, 0.34);
      const glassScale = g / 1000;
      glass.style.transform =
        "translate3d(" +
        (x - g / 2) +
        "px," +
        (y - g * 0.375) +
        "px,0) scale(" +
        glassScale +
        ")";
      const gw = g;
      const gh = g * 0.75;
      const targetScale =
        gw > 0 && gh > 0 ? Math.max(vw / gw, vh / gh) : 1;
      const fitScale = Math.min(1, s);
      // Butter-smooth dead-center settle into exact (0, 0, vw, vh) parity
      const settle =
        targetScale <= 1.02
          ? 1
          : Math.max(0, Math.min(1, (1.14 - targetScale) / 0.14));
      const finalS = fitScale + (1 - fitScale) * settle;
      const cx = x + (vw / 2 - x) * settle;
      const cy = y + (vh / 2 - y) * settle;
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

      // Glass stays crisp through BIOS + hero power-up, then dissolves smoothly during zoom
      glass.style.opacity = String(
        ease(time, 0.2, 0.32) * (1 - ease(time, 2.75, 3.28)),
      );
      beam.style.opacity = String(fire * (1 - ease(time, 0.36, 0.5)));
      beam.style.transform = "scale(" + fire + "," + (1 + expand * 4) + ")";
      skipButton.style.opacity = String(1 - ease(time, 2.6, 2.95));

      paintBios(time);

      if (time < 2.15 || tl.progress() !== 1) tl.time(time);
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
      const prediction = t + dt * PLAYBACK_RATE;
      const tracking =
        dt > 0 &&
        dt < 0.05 &&
        Math.abs(clock - prediction) < 0.035 &&
        !video.paused &&
        video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
      const smooth = tracking
        ? clock + (prediction - clock) * Math.exp(-dt / 0.08)
        : clock;
      const limit =
        lastMedia >= 0 && clock - lastMedia < 0.14
          ? lastMedia + 1.35 * frameDuration * PLAYBACK_RATE * (compact ? 2 : 1)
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
        const v = ease(now - startTime, 25, reduce.matches ? 260 : 540);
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
      video.playbackRate = PLAYBACK_RATE;
      clearTimeout(timer);
      timer = window.setTimeout(
        () => finish(false),
        Math.max(0, (3600 - video.currentTime * 1000) / PLAYBACK_RATE) + 1200,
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
      timer = window.setTimeout(quick, 4200);
      video.playbackRate = PLAYBACK_RATE;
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
      video.playbackRate = PLAYBACK_RATE;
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
      video.playbackRate = PLAYBACK_RATE;
    }

    function resize() {
      if (fallback || done) return;
      const nextW = dialog.clientWidth || window.innerWidth;
      const nextH = dialog.clientHeight || window.innerHeight;
      const next = nextW < nextH;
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
        timer = window.setTimeout(quick, 4000);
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
      const delay = window.setTimeout(() => selectSource(true), 100);
      startup.signal.addEventListener("abort", () => clearTimeout(delay), {
        once: true,
      });
      selectSource();
      measure();
      paint(0.38);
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
        if (stable >= 3) {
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
      }, 900);
      Promise.allSettled([document.fonts.ready, warm.decode(), buffered]).then(
        () => {
          if (startup.signal.aborted) return;
          if (warm.naturalWidth && warm.complete) {
            plate.appendChild(warm);
            paint(0.45);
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
      plate.style.removeProperty("transform");
      tl.revert();
      for (const node of nodes) {
        node.style.removeProperty("transform");
        node.style.removeProperty("will-change");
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
        <div className="bios-screen" aria-hidden="true">
          <div className="bios-header">
            <div className="bios-emblems">
              <span className="bios-tiet-badge">
                {/* eslint-disable-next-line @next/next/no-img-element -- Official local TIET logo */}
                <img
                  src="/images/tiet-logo.png"
                  alt="Thapar Institute of Engineering and Technology"
                  width={429}
                  height={588}
                  className="bios-tiet-img"
                />
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element -- Official local MLSC logo */}
              <img
                src="/brand/mlsc-logo.png"
                alt=""
                width={44}
                height={40}
                className="bios-mlsc-crest"
              />
            </div>
            <div className="bios-title-col">
              <strong>THAPAR INSTITUTE OF ENGINEERING &amp; TECHNOLOGY</strong>
              <span>PATIALA, PUNJAB · MLSC</span>
            </div>
          </div>
          <div className="bios-rule" />
          <div className="bios-log">
            {BIOS_LINES.map((line, i) => (
              <p key={i} className={`bios-line ${i === 3 ? "is-boot" : ""}`}>
                {line}
              </p>
            ))}
          </div>
          <div className="bios-foot">
            <span>MEM TEST: 1024KB OK</span>
            <span>PRESS [ESC] TO SKIP</span>
          </div>
        </div>
        <div className="bios-flash" aria-hidden="true" />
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
