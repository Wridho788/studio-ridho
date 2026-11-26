import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "public/images/payung-negeri";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });

const targets = [
  { slug: "home-hero", path: "/", viewport: { width: 1440, height: 900 } },
  { slug: "layanan", path: "/layanan", viewport: { width: 1440, height: 900 } },
  { slug: "profil", path: "/profil", viewport: { width: 1440, height: 900 } },
  { slug: "fakultas", path: "/fakultas", viewport: { width: 1440, height: 900 } },
  { slug: "berita", path: "/berita", viewport: { width: 1440, height: 900 } },
  { slug: "kontak", path: "/kontak", viewport: { width: 1440, height: 900 } },
  { slug: "mobile-home", path: "/", viewport: { width: 390, height: 844 } },
  { slug: "mobile-layanan", path: "/layanan", viewport: { width: 390, height: 844 } },
];

for (const target of targets) {
  const context = await browser.newContext({ viewport: target.viewport });
  const page = await context.newPage();
  try {
    await page.goto(`https://payung-negeri.vercel.app${target.path}`, {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await page.waitForLoadState("load", { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/${target.slug}.png` });
    console.log("captured", target.slug);
  } catch (error) {
    console.log("failed", target.slug, error.message.split("\n")[0]);
  }
  await context.close();
}

await browser.close();
console.log("done");
