import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

/**
 * Review capture.
 *
 * Produces the artefacts used to judge the design: full-page shots for
 * composition, and per-section shots for detail. Every route is scrolled
 * through first so scroll-linked reveals and parallax settle in their final
 * position before the shutter.
 *
 *   node scripts/capture.mjs                 # default: localhost:3100
 *   BASE_URL=http://localhost:3000 node scripts/capture.mjs
 */

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const OUT = path.resolve(".screenshots");
fs.mkdirSync(OUT, { recursive: true });

const pages = [
  { slug: "home", path: "/" },
  { slug: "work", path: "/work" },
  { slug: "project", path: "/work/lapakbenz" },
  { slug: "project-live", path: "/work/payung-negeri" },
  { slug: "concept", path: "/website-concepts/restaurant-cafe" },
  { slug: "privacy", path: "/privacy" },
];

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

async function settle(page) {
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(700);
}

/** Scroll the whole page so every reveal and parallax layer has fired. */
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
}

const browser = await chromium.launch({ channel: "chrome" });

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  for (const target of pages) {
    await page.goto(BASE + target.path, { waitUntil: "domcontentloaded", timeout: 45000 });
    await settle(page);
    await scrollThrough(page);
    await page.screenshot({
      path: path.join(OUT, `${target.slug}-${viewport.name}.png`),
      fullPage: true,
    });
    console.log("captured", target.slug, viewport.name);
  }

  await context.close();
}

await browser.close();
console.log("done ->", OUT);
