#!/usr/bin/env node
/* Runs probe.js on pages at two widths and saves a picture of each.
     node audit.mjs [--out DIR] [--widths 1440,390] URL_OR_FILE [URL_OR_FILE…]
     node audit.mjs --list urls.txt
   Needs Playwright in the project it is run from (or PLAYWRIGHT=/path/to/node_modules/playwright).
   Writes DIR/findings.json after every page, so a stopped run keeps what it has. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const PHONE_BELOW = 600;
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? fallback : args.splice(at, 2)[1];
};
const out = resolve(option("out", "slop-audit"));
const widths = option("widths", "1440,390").split(",").map(Number);
const list = option("list");
const urls = [...args, ...(list ? readFileSync(list, "utf8").split("\n") : [])]
  .map((url) => url.trim())
  .filter(Boolean)
  .map((url) => (/^\w+:\/\//.test(url) ? url : pathToFileURL(resolve(url)).href));
if (!urls.length) {
  console.error("Give at least one address or file.");
  process.exit(2);
}

function loadPlaywright() {
  const require = createRequire(join(process.cwd(), "package.json"));
  const names = [process.env.PLAYWRIGHT, "playwright", "@playwright/test", "playwright-core"].filter(Boolean);
  for (const name of names) {
    try {
      return require(name);
    } catch (error) {
      if (error.code !== "MODULE_NOT_FOUND") throw error;
    }
  }
  console.error("Playwright was not found from this folder. Set PLAYWRIGHT=/path/to/node_modules/playwright, or run probe.js in the browser's JavaScript tool instead.");
  process.exit(3);
}

async function launch({ chromium }) {
  try {
    return await chromium.launch();
  } catch {
    /* Playwright's own browser is not downloaded: take the Chrome of this computer. */
    return chromium.launch({ channel: "chrome" });
  }
}

const probe = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "probe.js"), "utf8");

async function measure(browser, url, width, picture) {
  const page = await browser.newPage({ viewport: { width, height: width < PHONE_BELOW ? 844 : 900 } });
  try {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    await page.waitForTimeout(400);
    const result = await page.evaluate(probe);
    await page.screenshot({ path: picture, fullPage: true });
    return { url, width, picture, ...result };
  } catch (error) {
    return { url, width, error: error.message.split("\n")[0] };
  } finally {
    await page.close();
  }
}

function print(result) {
  console.log(`\n${result.url} at ${result.width} px`);
  if (result.error) return console.log(`  could not be measured: ${result.error}`);
  console.log(`  picture: ${result.picture}`);
  for (const f of result.findings) console.log(`  ${String(f.rule).padStart(2)} ${f.name}: ${f.count}\n       ${f.examples.slice(0, 3).join("\n       ")}`);
}

const browser = await launch(loadPlaywright());
mkdirSync(out, { recursive: true });
const results = [];
for (const [index, url] of urls.entries()) {
  for (const width of widths) {
    const result = await measure(browser, url, width, join(out, `${String(index + 1).padStart(3, "0")}-${width}.png`));
    results.push(result);
    print(result);
    writeFileSync(join(out, "findings.json"), JSON.stringify(results, null, 2));
  }
}
await browser.close();
const failed = results.filter((r) => r.error).length;
console.log(`\n${urls.length} pages, ${results.length} measurements, ${failed} failed. Now look at the pictures: a third of the rules cannot be measured.`);
process.exit(failed ? 1 : 0);
