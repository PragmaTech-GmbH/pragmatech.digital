import { chromium } from "/Users/rieckpil/Development/git/pragmatech.digital/node_modules/playwright/index.mjs";
import path from "node:path";
const dir = path.resolve(".");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
for (const name of process.argv.slice(2)) {
  await page.goto("file://" + dir + "/" + name + ".html");
  await page.screenshot({ path: dir + "/" + name + ".png" });
}
await browser.close();
