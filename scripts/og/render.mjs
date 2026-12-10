// Renders scripts/og/og.html to public/og.png (1200x630).
// Requires a Chromium-based browser and playwright-core, e.g.:
//   npx --yes -p playwright-core node scripts/og/render.mjs
// Set CHROME_PATH if Chrome is not at /usr/bin/google-chrome.
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const root = process.cwd();
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(path.join(root, "scripts/og/og.html")).href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, "public/og.png") });
await browser.close();
console.log("wrote public/og.png");
