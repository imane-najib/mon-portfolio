import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

// Usage: node scripts/section-shots.mjs <label> <width> <height> <theme> <selectors,comma,separated>
// Example: node scripts/section-shots.mjs desktop 1440 900 dark "#about,#skills"
const [label = 'shot', width = '1440', height = '900', theme = 'dark', selectorList = '#about'] = process.argv.slice(2);
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:5173/';
const OUT = 'C:/Users/moi/AppData/Local/Temp/opencode/portfolio-shots';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
});

const context = await browser.newContext({
  viewport: { width: Number(width), height: Number(height) },
  deviceScaleFactor: 1,
  colorScheme: theme,
  isMobile: Number(width) < 640,
  hasTouch: Number(width) < 640,
});
const page = await context.newPage();
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(900);

const currentTheme = await page.evaluate(() => document.documentElement.dataset.theme);
if (currentTheme !== theme) {
  await page.getByRole('button', { name: /switch to (light|dark) theme/i }).click();
  await page.waitForTimeout(600);
}

// Trigger every scroll reveal, then return to the top.
await page.evaluate(async () => {
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  const step = Math.max(240, Math.floor(window.innerHeight * 0.4));
  for (let y = 0; y < root.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await sleep(150);
  }
  window.scrollTo(0, root.scrollHeight);
  await sleep(700);
  window.scrollTo(0, 0);
  await sleep(300);
  root.style.scrollBehavior = previous;
});
await page.waitForTimeout(500);

const themeNow = await page.evaluate(() => document.documentElement.dataset.theme);
for (const selector of selectorList.split(',').map((s) => s.trim()).filter(Boolean)) {
  const element = page.locator(selector).first();
  const count = await element.count();
  const safe = selector.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'shot';
  if (!count) {
    console.log('Missing selector:', selector);
    continue;
  }
  await element.scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const file = path.join(OUT, `${label}-${themeNow}-${safe}.png`);
  await element.screenshot({ path: file });
  const box = await element.boundingBox();
  console.log(file, box ? `${Math.round(box.width)}x${Math.round(box.height)}` : '');
}

if (errors.length) console.log('ERRORS:', errors);
await browser.close();
