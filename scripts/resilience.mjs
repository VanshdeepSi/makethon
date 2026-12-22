import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync(".qa", { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const url = "http://localhost:4173/";
try {
  const p = await browser.newPage({
    viewport: { width: 375, height: 812 },
    reducedMotion: "no-preference",
  });

  await p.goto(url + "?motion-audit");
  const triggerCounts = new Map();
  p.setDefaultTimeout(6500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.waitForFunction(
    () => document.querySelector("video")?.currentTime > 0,
  );
  const sizes = [
    [1440, 900],
    [390, 844],
    [844, 390],
    [1440, 900],
  ];
  async function cycle(phase, delay = 380) {
    let prev = 0;
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      if (phase === "intro")
        await p.waitForFunction(
          (m) => {
            const v = document.querySelector("video");
            return v?.currentSrc.includes(m) && !v.paused && !v.seeking;
          },
          height > width ? "mobile" : "desktop",
        );
      await p.waitForTimeout(delay);
      const data = await p.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        source: document.querySelector("video")?.currentSrc,
        t: document.querySelector("video")?.currentTime,
        region: document.elementFromPoint(140, 150)?.closest("[data-surface]")
          ?.id,
        locked: document.documentElement.style.overflow === "hidden",
        menu: getComputedStyle(document.querySelector(".menu")).display,
        nav: getComputedStyle(document.querySelector("header > nav")).display,
        triggerCount: Number(document.querySelector("main").dataset.triggers),
        slots: [...document.querySelectorAll(".key")].map((key) => {
          const r = key.getBoundingClientRect();
          return [r.top, r.bottom];
        }),
      }));
      console.log(phase, width, data.t ?? data.region, data.triggerCount);
      assert.equal(data.width, width);
      assert.equal(data.menu === "none", width >= 1024);
      assert.equal(data.nav === "none", width < 1024);
      if (phase === "intro") {
        assert(data.source?.includes(height > width ? "mobile" : "desktop"));
        assert(data.t >= prev - 0.025);
        prev = data.t;
      } else {
        assert(data.triggerCount > 8);
        if (triggerCounts.has(width))
          assert.equal(data.triggerCount, triggerCounts.get(width));
        triggerCounts.set(width, data.triggerCount);
        assert(!data.source && !data.locked);
        assert.equal(data.region, phase);
        if (width === 390 && phase === "hero-section")
          assert(
            Math.max(...data.slots.slice(0, 4).map((r) => r[1])) <
              Math.min(...data.slots.slice(4).map((r) => r[0])),
          );
      }
    }
  }
  await cycle("intro", 118);
  await cycle("intro", 105);
  await p.waitForSelector(".portal", { state: "detached" });
  await cycle("hero-section");
  await p.locator(".actions .outline-btn").click();
  await p.waitForTimeout(1350);
  await cycle("tracks");
  await cycle("tracks");
  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator(".menu").click();
  await p.locator(".drawer").waitFor();
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.locator(".drawer").waitFor({ state: "hidden" });
  assert.equal(await p.locator("html").evaluate((e) => e.style.overflow), "");
  await p.locator(".brand").click();
  await p.waitForTimeout(1450);
  assert.deepEqual(errors, []);
  for (const width of [320, 375, 640, 768, 1024, 1100, 1280, 1536]) {
    await p.setViewportSize({ width, height: 812 });
    await p.waitForTimeout(300);
    const info = await p.evaluate(() => [
      innerWidth,
      document.documentElement.scrollWidth,
      document.querySelector(".ribbon").getBoundingClientRect().left -
        document.querySelector(".toolbar").getBoundingClientRect().right,
      document.querySelector(".key").getBoundingClientRect().left,
      document.querySelector(".hero .stamp").getBoundingClientRect().right,
    ]);
    console.log(info);
    assert(
      info[0] === info[1] && info[2] > 0 && info[3] > 0 && info[4] < info[0],
    );
    if (width === 375 || width === 1024)
      await p.screenshot({ path: ".qa/" + width + "sample.jpg" });
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.reload();
  await p.waitForSelector(".portal", { state: "detached", timeout: 1400 });
  await p.locator(".key").first().waitFor();
  await p.locator(".actions .outline-btn").click();
  await p.locator(".drive-tab").nth(2).click();
  assert.equal(
    await p.locator(".drive-tab[aria-selected=true]").getAttribute("id"),
    "disk-2",
  );
  assert(await p.locator(".window").isVisible());
  assert(await p.locator(".ship").isVisible());
  assert(await p.locator(".launch-pointer").isHidden());
  assert.equal(
    await p
      .locator(".track-art")
      .evaluate((el) => getComputedStyle(el).animationName),
    "none",
  );
  await p.close();
  for (const mode of ["blocked", "failed", "stalled"]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
    });
    await page.addInitScript((mode) => {
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        if (mode === "blocked" && !window.once) {
          window.once = true;
          this.autoplay = false;
          this.pause();
          return Promise.reject(new DOMException("Blocked", "NotAllowedError"));
        }
        if (mode === "failed")
          return Promise.reject(
            new DOMException("Missing", "NotSupportedError"),
          );
        if (mode === "stalled")
          this.addEventListener("playing", () => this.pause(), { once: true });
        return play.call(this);
      };
    }, mode);
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".portal");
    if (mode === "blocked")
      await page.locator(".power").click({ timeout: 3000 });
    if (mode === "failed")
      await page.waitForSelector(".crt", { timeout: 2000 });
    await page.waitForSelector(".portal", { state: "detached", timeout: 7200 });
    assert.equal(
      await page.locator("html").evaluate((e) => e.style.overflow),
      "",
    );
    console.log(mode, "recovered");
    await page.close();
  }
} finally {
  await browser.close();
}
