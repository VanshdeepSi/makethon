import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const url = process.env.PREVIEW_URL || "http://localhost:4173/";
const label = process.argv[2] || "current";
const output = new URL("../.qa/", import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
function monitor() {
  const sample = (window.playbackStats = {
    paints: [],
    decoded: [],
    events: [],
    tasks: [],
    positions: [],
  });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries())
      sample.tasks.push([entry.startTime, entry.duration]);
  }).observe({ type: "longtask", buffered: true });
  let target;
  for (const type of [
    "loadstart",
    "loadeddata",
    "canplay",
    "playing",
    "waiting",
    "stalled",
    "pause",
    "ended",
    "error",
  ]) {
    document.addEventListener(
      type,
      (event) => {
        const video = event.target;
        if (!(video instanceof HTMLVideoElement)) return;
        sample.events.push([type, performance.now(), video.currentTime]);
        if (target || type !== "loadstart") return;
        target = video;
        sample.source = video.currentSrc;
        const track = (time, meta) => {
          const quality = video.getVideoPlaybackQuality();
          sample.decoded.push([
            time,
            meta.mediaTime,
            meta.presentedFrames,
            quality.droppedVideoFrames,
            meta.expectedDisplayTime,
          ]);
          video.requestVideoFrameCallback(track);
        };
        video.requestVideoFrameCallback(track);
      },
      true,
    );
  }
  function paint(time) {
    sample.paints.push(time);
    if (target && target.isConnected) {
      const m = new DOMMatrixReadOnly(getComputedStyle(target).transform);
      const beam = target.closest(".portal").querySelector(".beam");
      const hero = document.querySelector(".in-glass.hero");
      sample.positions.push([
        time,
        target.currentTime,
        m.a,
        m.e,
        m.f,
        Number(beam.style.opacity),
        hero ? new DOMMatrixReadOnly(getComputedStyle(hero).transform).a : null,
      ]);
    }
    if (time < 10000) requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}
function stats(values) {
  if (!values.length) return {};
  const sorted = values.slice().sort((a, b) => a - b);
  const at = (p) =>
    Number(sorted[Math.floor((sorted.length - 1) * p)].toFixed(2));
  return {
    median: at(0.5),
    p95: at(0.95),
    max: at(1),
    over50: values.filter((v) => v > 50).length,
  };
}
function diffs(times) {
  return times.slice(1).map((t, i) => t - times[i]);
}
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width === 390,
      hasTouch: width === 390,
      deviceScaleFactor: width === 390 ? 2 : 1,
    });
    await page.addInitScript(monitor);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const mode of ["cold", "warm"]) {
      if (mode === "cold") await page.goto(url);
      else await page.reload();
      await page
        .locator(".portal")
        .waitFor({ state: "detached", timeout: 7500 });
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const result = await page.evaluate(() => window.playbackStats);
      await writeFile(
        new URL(
          "cadence-" + label + "-" + width + "-" + mode + ".json",
          output,
        ),
        JSON.stringify(result),
      );
      const { decoded, paints, events, tasks, positions } = result;
      if (!decoded.length)
        throw new Error("No frames were presented on " + width);
      const first = events.find((e) => e[0] === "playing")?.[1],
        last = decoded.at(-1)[0];
      const moving = decoded.filter((f) => f[1] > 0);
      const visible = positions.filter((f) => f[1] > 0);
      const hero = visible.map((f) => f[6]).filter((s) => s !== null);
      const reversals = diffs(hero).filter((d) => d < -0.0001).length;
      const ignition = visible.filter((f) => f[5] > 0.8);
      const finished = await page.evaluate(
        () =>
          !document.querySelector(".portal") &&
          !document.querySelector(".in-glass"),
      );
      if (
        !first ||
        !finished ||
        !ignition.length ||
        hero.at(-1) !== 1 ||
        reversals ||
        errors.length
      )
        throw Error(
          JSON.stringify({
            width,
            mode,
            first,
            finished,
            ignition: ignition.length,
            scale: hero.at(-1),
            reversals,
            errors,
          }),
        );
      console.log(
        JSON.stringify({
          width,
          mode,
          source: result.source,
          events,
          first,
          last,
          posterToPlayMs: first - decoded[0][0],
          reversals,
          frames: decoded.length,
          dropped: decoded.at(-1)[3],
          missedCallbacks:
            decoded.at(-1)[2] - decoded[0][2] + 1 - decoded.length,
          frameIntervals: stats(diffs([first, ...moving.map((f) => f[0])])),
          mediaIntervals: stats(diffs(decoded.map((f) => 1000 * f[1]))),
          paintIntervals: stats(
            diffs(paints.filter((t) => t >= first && t <= last)),
          ),
          scalePeak: Math.max(...positions.map((f) => f[2])),
          lastScale: positions.at(-1)?.[2],
          beamSamples: ignition.length,
          beamRange: [ignition[0][1], ignition.at(-1)[1]],
          tasks: tasks.filter(([t, d]) => t + d >= first && t <= last),
          errors,
        }),
      );
    }
    await page.close();
  }
} finally {
  await browser.close();
}
