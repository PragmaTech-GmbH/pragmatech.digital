// Renders variant-10 in several pixel sizes. The 1280x720 design is scaled to fit and centered; the dark background fills the rest.
import { chromium } from "/Users/rieckpil/Development/git/pragmatech.digital/node_modules/playwright/index.mjs";
import path from "node:path";
import fs from "node:fs";
const dir = path.resolve(".");
const outDir = dir + "/variant-10-sizes";
fs.mkdirSync(outDir, { recursive: true });
const sizes = [
  ["youtube-1280x720", 1280, 720],
  ["hd-1920x1080", 1920, 1080],
  ["qhd-2560x1440", 2560, 1440],
  ["og-linkedin-1200x630", 1200, 630],
  ["square-1080x1080", 1080, 1080],
  ["portrait-4x5-1080x1350", 1080, 1350],
];
const browser = await chromium.launch();
for (const [name, width, height] of sizes) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto("file://" + dir + "/variant-10-agents-in.html");
  const scale = Math.min(width / 1280, height / 720);
  const left = (width - 1280 * scale) / 2, top = (height - 720 * scale) / 2;
  await page.addStyleTag({ content: `html{background:#0b1120;width:${width}px;height:${height}px;overflow:hidden}
    body{position:absolute;left:${left}px;top:${top}px;transform:scale(${scale});transform-origin:0 0}` });
  await page.screenshot({ path: `${outDir}/variant-10-${name}.png` });
  await page.close();
}
await browser.close();
