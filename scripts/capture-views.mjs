import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "C:/Users/Hp/Documents/freelance/studio-ridho/.screenshots/views2";
const BASE = "http://localhost:3000";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

async function view(name, path, selector, offset = 0) {
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await page.evaluate(() => document.fonts.ready);
  if (selector) {
    await page.locator(selector).first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    if (offset) {
      await page.evaluate((y) => window.scrollBy(0, y), offset);
      await page.waitForTimeout(600);
    }
  }
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("captured", name);
}

await view("contact", "/", "#contact");
await view("contact-scrolled", "/", "#contact", -120);
await view("about", "/", "#about");
await view("hero", "/");
await view("work-plate", "/", "#work");
await view("footer", "/", "footer");
await view("hero-hover-cta", "/", "section:first-of-type");
await page.hover("text=Konsultasi via WhatsApp");
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/hero-hover-cta.png` });

await browser.close();
console.log("done");
