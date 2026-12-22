import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
mkdirSync(".qa", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const url = "http://localhost:4173/";
const errors = [];
async function test(width, height) {
  const mobile = width < 1024;
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
  });
  page.setDefaultTimeout(6500);
  const $ = (s) => page.locator(s);
  const wait = (ms) => page.waitForTimeout(ms);
  const shot = (name) =>
    page.screenshot({ path: ".qa/" + width + name + ".jpg", quality: 88 });
  const log = (...v) => console.log(width, ...v);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (["error", "warning"].includes(e.type())) errors.push(e.text());
  });
  await page.addInitScript(() => {
    window.introLog = [];
    window.samples = [];
    let last = -1;
    function check(t) {
      const v = document.querySelector("video");

      const keys = document.querySelectorAll(".key");
      if (
        keys.length &&
        ((v && v.currentTime > 2.97) || (!v && window.samples.length))
      ) {
        window.samples.push([
          !!v,
          v?.currentTime,
          performance.now(),
          ...[
            keys[0],
            keys[8],
            document.querySelector(".stamp"),
            document.querySelector(".actions .switch"),
          ].flatMap((el) => {
            const r = el.getBoundingClientRect();
            return [r.x, r.y, r.width, r.height];
          }),
        ]);
        if (!v) return;
      }
      if (v && v.currentTime > 0 && v.currentTime - last > 0.08) {
        last = v.currentTime;
        const el = v.parentElement;
        window.introLog.push([
          last.toFixed(3),
          getComputedStyle(v).transform,
          getComputedStyle(el).opacity,
          getComputedStyle(document.querySelector(".hero-content")).visibility,
        ]);
      }
      requestAnimationFrame(check);
    }
    requestAnimationFrame(check);
  });
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await $("video").waitFor();
  await wait(710);
  await shot("desk");
  assert.equal(
    await $("video").evaluate((v) =>
      v.currentSrc.endsWith(
        innerWidth < innerHeight ? "desk-mobile.mp4" : "desk-desktop.mp4",
      ),
    ),
    true,
  );
  await page.waitForFunction(
    () =>
      document.querySelector("video")?.currentTime > 2.38 ||
      !document.querySelector("video"),
  );
  await shot("handoff");
  await $(".portal").waitFor({ state: "detached" });
  log(
    "intro",
    await page.evaluate(() => window.introLog.filter((a) => Number(a[0]) > 2)),
  );
  await wait(350);
  const samples = await page.evaluate(() => window.samples);
  const last = samples.at(-2),
    next = samples.at(-1);
  assert(last[0] && !next[0]);
  const delta = Math.max(
    ...last.slice(3).map((v, i) => Math.abs(v - next[i + 3])),
  );
  log("handoff delta in CSS pixels", delta, "last composite time", last[1]);
  assert(delta < 2);
  await wait(400);
  await shot("hero");
  const check = async () => {
    const r = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      innerWidth,
      document.querySelector("header").getBoundingClientRect().top,
      document.querySelector(".toolbar").getBoundingClientRect().right,
      document.querySelector(".ribbon").getBoundingClientRect().left,
    ]);
    log("layout", r);
    assert(r[1] === width && r[0] <= r[1] && r[2] === 0 && r[3] < r[4]);
  };
  await check();
  assert.equal(await $("header > nav").isVisible(), !mobile);
  assert.equal(await $(".menu").isVisible(), mobile);
  assert.equal(await $(".hero .key").count(), 9);
  assert(await $(".hero .stamp").isVisible());
  assert(await $(".banners").locator("span").first().isVisible());
  await page.keyboard.type("makeathon9");
  await $(".toolbar .switch").click();
  await $(".studio input").nth(0).fill("Alex Quinn");
  await $(".studio input").nth(1).fill("TIET");
  await $(".studio select").selectOption({ index: 2 });
  await $(".studio input").nth(2).fill("alexq");
  await shot("pass");
  const file = page.waitForEvent("download");
  await $(".studio .switch").click();
  const dl = await file;
  await dl.saveAs(".qa/" + width + ".png");
  const png = readFileSync(".qa/" + width + ".png");
  assert(
    png[0] === 137 &&
      png.toString("ascii", 1, 4) === "PNG" &&
      png.readUInt32BE(16) === 1600 &&
      png.readUInt32BE(20) === 960,
  );
  log("download", dl.suggestedFilename(), png.length);
  await page.keyboard.press("Escape");
  await $(".actions .outline-btn").click();
  await wait(1850);
  const tracksTop = await $("#tracks").evaluate(
    (el) => el.getBoundingClientRect().top,
  );
  assert(Math.abs(tracksTop) < 2, "Tracks landed at " + tracksTop);
  await shot("tracks");
  const title = () =>
    $('.track-pages article[aria-hidden="false"] h3').textContent();
  assert.equal(await $(".drive-tab").count(), 6);
  const panelHeight = (await $("#track-detail").boundingBox()).height;
  for (const tab of await $(".drive-tab").all()) {
    await tab.click();
    assert.equal(await title(), await tab.getAttribute("aria-label"));
    assert.equal(await tab.getAttribute("aria-selected"), "true");
    assert.equal((await $("#track-detail").boundingBox()).height, panelHeight);
  }
  await $(".drive-tab").last().press("ArrowRight");
  assert.equal(await title(), "AI & Autonomous Agents");
  await $(".drive-controls button").first().click();
  assert.equal(await title(), "Open Innovation");
  if (mobile) {
    const client = await page.context().newCDPSession(page);
    const { x, y, width, height } = await $(".crt-art").boundingBox();
    const touch = (type, f) =>
      client.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: f ? [{ x: x + f * width, y: y + height / 2 }] : [],
      });
    await touch("touchStart", 0.25);
    await touch("touchMove", 0.7);
    await touch("touchEnd");
    await client.detach();
  } else await $(".drive-tab").nth(4).click();
  await wait(520);
  assert.equal(await title(), "Climate & Civic Tech");
  await $(".track-cta button").click();
  assert.equal(await $(".studio select").inputValue(), await title());
  await page.keyboard.press("Escape");
  await $(".studio").waitFor({ state: "detached" });
  const slider = $(".disk-track input");
  const thumb = await $(".disk-thumb").boundingBox();
  const rail = await slider.boundingBox();
  const center = [rail.x + rail.width / 2, rail.y + rail.height / 2];
  if (mobile) {
    const client = await page.context().newCDPSession(page);
    const touch = (type, x) =>
      client.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: x ? [{ x, y: center[1] }] : [],
      });
    const start = thumb.x + thumb.width / 2;
    await touch("touchStart", start);
    for (let i = 1; i <= 8; i++)
      await touch("touchMove", start + ((center[0] - start) * i) / 8);
    await touch("touchEnd");
    await client.detach();
  } else {
    await page.mouse.move(
      thumb.x + thumb.width / 2,
      thumb.y + thumb.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(...center, { steps: 8 });
    await page.mouse.up();
  }
  await wait(300);
  log("scroller", await slider.getAttribute("aria-valuetext"));
  assert(Math.abs(Number(await slider.inputValue()) - 5000) < 80);
  await slider.press("Home");
  await wait(250);
  assert.equal(await page.evaluate(() => scrollY), 0);
  await $(".scroll-disk button").last().click();
  await wait(1350);
  assert(
    Math.abs(
      await $("#about").evaluate((el) => el.getBoundingClientRect().top),
    ) < 2,
  );
  await slider.press("PageDown");
  await wait(1350);
  assert(
    Math.abs(
      await $("#tracks").evaluate((el) => el.getBoundingClientRect().top),
    ) < 2,
  );
  for (const name of ["About", "Prizes", "Schedule", "Sponsors", "FAQ"]) {
    if (mobile) await $(".menu").click();
    await $('header nav:visible a[href="#' + name.toLowerCase() + '"]').click();
    await wait(2050);
    assert.equal(await $("header > nav a[aria-current]").textContent(), name);
    log(
      name,
      await page.evaluate(() => [
        scrollY,
        document.querySelector("header").dataset.theme,
      ]),
    );
    await check();
    if (name === "Schedule") {
      const offset = await $(".trace").evaluate((e) =>
        parseFloat(getComputedStyle(e).strokeDashoffset),
      );
      log("trace", offset);
      assert(offset > 0 && offset < 1);
    }
    await shot(name);
  }
  await $(".sheet button").first().click();
  await wait(650);
  assert(await $(".sheet p").first().isVisible());
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await wait(700);
  const progress = () => $("header > i").evaluate((el) => el.style.clipPath);
  assert.equal(await progress(), "inset(0px 0% 0px 0px)");
  await shot("footer");
  await page.evaluate(() => scrollBy(0, -innerHeight));
  await wait(350);
  assert.notEqual(await progress(), "inset(0px 0% 0px 0px)");
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await wait(700);
  await $(".footlinks button").click();
  await $(".portal").waitFor();
  await page.keyboard.press("Escape");
  await wait(400);
  assert.equal(await $(".portal").count(), 0);
  log("replay", await page.evaluate(() => scrollY));
  if (mobile) await $(".menu").click();
  await $(".replay:visible").click();
  await $(".skip").click();
  await wait(200);
  assert.equal(await $(".portal").count(), 0);
  for (const hard of [false, true]) {
    if (hard) {
      const c = await page.context().newCDPSession(page);
      await Promise.all([
        page.waitForEvent("domcontentloaded"),
        c.send("Page.reload", { ignoreCache: true }),
      ]);
      await c.detach();
    } else await page.reload();
    await $(".portal").waitFor();
    assert.equal(await page.evaluate(() => scrollY), 0);
    await $(".skip").click();
    await $(".portal").waitFor({ state: "detached" });
  }
  await page.close();
}
try {
  for (const name of ["desktop", "mobile"])
    for (const ext of [".mp4", "-poster.webp"]) {
      const res = await fetch(url + "loader/desk-" + name + ext);
      const data = await res.arrayBuffer();
      console.log(name + ext, res.status, data.byteLength);
      assert(
        res.status === 200 && data.byteLength > 0 && data.byteLength < 1500000,
      );
    }
  const results = [];
  for (const pair of [
    [1440, 900],
    [390, 844],
  ])
    results.push(...(await Promise.allSettled([test(...pair)])));
  console.log(results, errors);
  assert(results.every((r) => r.status === "fulfilled") && !errors.length);
} finally {
  await browser.close();
}
