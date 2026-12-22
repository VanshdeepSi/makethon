import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { reduce } from "../../lib/scroll";
import { sfx } from "../../lib/audio";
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
}: {
  complete: () => void;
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
      skipButton = q(".skip");
    const hero = document.getElementById("hero-section")!;
    const header = document.querySelector("header")!;
    const main = hero.parentElement!;
    const nodes = [hero, header];
    let compact = false;
    let portrait = innerWidth < innerHeight,
      done = false,
      fallback = false,
      switching = false;
    let raf = 0,
      decoded = 0,
      timer = 0,
      t = 0,
      lastMedia = -1;
    let playing = false,
      clicked = false,
      suspended = false;
    let project = projection(innerWidth, innerHeight, portrait);
    const startup = new AbortController();
    glass.style.clipPath = glassMask;
    const grid = document.createElement("div");
    grid.className = "paper grid-extension";
    main.insertBefore(grid, hero);
    dialog.showModal();
    main.classList.add("in-flight");
    for (const node of nodes) node.classList.add("in-glass");
    const tl = gsap
      .timeline({ paused: true })
      .from(
        hero.querySelectorAll(".drop"),
        {
          yPercent: -80,
          opacity: 0,
          stagger: 0.034,
          duration: 0.31,
          ease: "back.out(1.65)",
        },
        0.85,
      )
      .from(
        hero.querySelector(".stamp"),
        { scale: 1.85, opacity: 0, duration: 0.23, ease: "back.out(2)" },
        1.18,
      )
      // A clipped button shadow forces a new mask during the camera zoom.
      .from(
        hero.querySelectorAll(".date,.location,.actions"),
        { y: 14, opacity: 0, stagger: 0.055, duration: 0.21 },
        1.27,
      );
    function killFrames() {
      startup.abort();
      cancelAnimationFrame(raf);
      if (decoded) video.cancelVideoFrameCallback?.(decoded);
      decoded = 0;
      clearTimeout(timer);
    }
    function finish() {
      if (done) return;
      done = true;
      killFrames();
      video.pause();
      tl.progress(1);
      complete();
    }
    skip.current = finish;
    function measure() {
      project = projection(dialog.clientWidth, dialog.clientHeight, portrait);
    }
    function paint(time = t) {
      const { x, y, g, s, px, py, open, expand } = project(time);
      const view = "translate3d(" + px + "px," + py + "px,0) scale(" + s + ")";
      for (const node of nodes) node.style.transform = view;
      grid.style.transform = view;
      plate.style.clipPath = open;
      // The glass is a single local layer. Its rim never needs re-rasterizing
      // at a different curve or scale while the camera moves.
      const fire = ease(time, 0.44, 0.59);
      glass.style.transform =
        "translate3d(" +
        (x - g / 2) +
        "px," +
        (y - g * 0.375) +
        "px,0) scale(" +
        g / 1000 +
        ")";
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
      // Use the refresh timestamp for sub-frame motion. Reading currentTime
      // directly at each callback also picks up variable JS scheduling delay.
      // Steer gently toward the media clock and re-lock immediately on stalls.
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
      // A late decoder should hold the reveal, not expose the glass border.
      const limit =
        lastMedia >= 0 && clock - lastMedia < 0.12
          ? lastMedia + 1.25 * frameDuration * (compact ? 2 : 1)
          : smooth;
      const next = Math.max(t, Math.min(smooth, limit));

      if (next !== t) {
        t = next;
        if (t >= 0.45 && !clicked) {
          clicked = true;
          sfx("boot");
        }
        paint();
      }
      if (t >= 3.57 || video.ended) finish();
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
      const start = performance.now();
      const show = (now: number) => {
        if (done) return;
        const v = ease(now - start, 30, reduce.matches ? 290 : 650);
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
        finish,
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
      play();
    }
    function source() {
      const base = "desk-" + (portrait ? "mobile" : "desktop");
      video.poster = "/loader/" + base + "-poster.webp";
      video.src = "/loader/" + (compact ? "compact/" : "") + base + ".mp4";
    }

    function resize() {
      if (fallback || done) return;
      const next = innerWidth < innerHeight;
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
        source();
        timer = window.setTimeout(quick, 4500);
      }
      measure();
      paint();
    }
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
    video.addEventListener("error", quick);
    video.addEventListener("loadedmetadata", ready);
    video.addEventListener("seeked", resume);
    video.addEventListener("ended", finish);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visibility);
    if (reduce.matches) quick();
    else {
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
      // Warm the first decoded frame and font metrics behind the poster. Give
      // the GPU a few regular paints to upload the layers before the beam fires.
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
        // Exercise the narrow opening as well as the fully open mask.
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
          // Rasterize the glass bloom, aperture and moving keys before play.
          // A decoded copy of the opening poster covers this rehearsal.
          if (warm.naturalWidth && warm.complete) {
            glass.after(warm);
            paint(1.32);
            beam.style.opacity = "0.8";
          }
          raf = requestAnimationFrame(settle);
        },
      );
    }

    return () => {
      done = true;
      killFrames();
      video.pause();
      video.removeEventListener("error", quick);
      video.removeEventListener("loadedmetadata", ready);
      video.removeEventListener("seeked", resume);
      video.removeEventListener("ended", finish);
      removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
      tl.revert();
      for (const node of nodes) {
        node.style.removeProperty("transform");
        node.classList.remove("in-glass");
      }
      grid.remove();
      main.classList.remove("in-flight");
      dialog.close();
    };
  }, [complete]);
  return (
    <dialog
      ref={root}
      className="portal fixed inset-0 z-[9990]"
      aria-label="Makeathon intro"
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
        <button className="power switch" onClick={() => power.current()}>
          PRESS TO POWER ON
        </button>
      )}
      <button className="skip" onClick={() => skip.current()}>
        Skip intro <span>Esc</span>
      </button>
    </dialog>
  );
}
