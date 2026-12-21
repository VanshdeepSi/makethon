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
    window.samples=[];
    let last = -1;
    function check(t) {
      const v = document.querySelector("video");

      const keys=document.querySelectorAll('.key')
      if(keys.length&&((v&&v.currentTime>2.97)||(!v&&window.samples.length))){
        window.samples.push([!!v,v?.currentTime,performance.now(),...[keys[0],keys[8],document.querySelector('.stamp'),document.querySelector('.actions .switch')].flatMap(el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})])
        if(!v)return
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
  assert.equal(await $("video").evaluate(v=>v.currentSrc.endsWith(innerWidth<innerHeight?"desk-mobile.mp4":"desk-desktop.mp4")),true);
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
  await wait(350)
 const samples=await page.evaluate(()=>window.samples)
 const last=samples.at(-2),next=samples.at(-1)
 assert(last[0]&&!next[0])
 const delta=Math.max(...last.slice(3).map((v,i)=>Math.abs(v-next[i+3])))
 log('handoff delta in CSS pixels',delta,'last composite time',last[1])
 assert(delta<2)
 await wait(400)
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
  assert.equal(await $(".rail").isVisible(), !mobile);
  assert.equal(await $(".dock").isVisible(), mobile);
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
  await shot("tracks");
  if (mobile) await $(".tabs button").nth(4).click();
  else await $(".rom").nth(4).hover();
  await wait(700);
  log("reader", await $(".reader h3").first().textContent());
  for (const name of ["About", "Prizes", "Schedule", "Sponsors", "FAQ"]) {
    await $('.maze:visible button[aria-label="' + name + '"]').click();
    await wait(2050);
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
  await wait(180);
  assert.equal(await $(".maze:visible output").textContent(), "GAME OVER");
  await shot("dead");
  await wait(650);
  assert.equal(await $(".maze:visible").getAttribute("data-state"), "dead");
  await page.evaluate(() => scrollBy(0, -innerHeight));
  await wait(150);
  assert.equal(await $(".maze:visible output").textContent(), "1UP! REVIVED");
  await shot("revive");
  await wait(1050);
  assert.equal(await $(".maze:visible").getAttribute("data-state"), "alive");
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
  for(const hard of [false,true]){
   if(hard){const c=await page.context().newCDPSession(page)
     await Promise.all([page.waitForEvent("domcontentloaded"),c.send("Page.reload",{ignoreCache:true})]);await c.detach()}
   else await page.reload()
   await $(".portal").waitFor()
   assert.equal(await page.evaluate(()=>scrollY),0)
   await $(".skip").click()
   await $(".portal").waitFor({state:"detached"})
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
  const results=[];for(const pair of [[1440,900],[390,844]])results.push(...await Promise.allSettled([test(...pair)]))
  console.log(results, errors);
  assert(results.every((r) => r.status === "fulfilled") && !errors.length);
} finally {
  await browser.close();
}
