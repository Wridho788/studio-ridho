import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

/**
 * Section capture - close-ups for judging craft, not composition.
 *
 * Each section is screenshotted at its own height so type, spacing and detail
 * can be reviewed at a readable scale.
 */

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const OUT = path.resolve(".screenshots/sections");
fs.mkdirSync(OUT, { recursive: true });

const route = process.env.ROUTE ?? "/";
const name = process.env.NAME ?? "home";
const width = Number(process.env.WIDTH ?? 1440);

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({
  viewport: { width, height: 900 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 45000 });
await page.evaluate(() => document.fonts.ready).catch(() => {});
await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
await page.waitForTimeout(700);

await page.evaluate(async () => {
  const step = window.innerHeight * 0.7;
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 110));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 400));
});

const sections = await page.evaluate(() => {
  const nodes = Array.from(document.querySelectorAll("main > section, main > div"));
  return nodes.map((node, index) => {
    const rect = node.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    return {
      index,
      top: Math.round(top),
      height: Math.round(rect.height),
      label:
        node.querySelector("h1, h2")?.textContent?.trim().slice(0, 40) ??
        node.getAttribute("id") ??
        `section-${index}`,
    };
  });
});

for (const section of sections) {
  if (section.height < 200) continue;
  await page.screenshot({
    path: path.join(OUT, `${name}-${String(section.index).padStart(2, "0")}.png`),
    fullPage: true,
    clip: {
      x: 0,
      y: section.top,
      width,
      height: Math.min(section.height, 3200),
    },
  });
  console.log(`captured ${name}-${String(section.index).padStart(2, "0")}`, section.label);
}

await browser.close();
console.log("done ->", OUT);
