import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:5173/';
const OUT = 'C:/Users/moi/AppData/Local/Temp/opencode/portfolio-shots';
fs.mkdirSync(OUT, { recursive: true });

async function autoScroll(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    const step = Math.max(260, Math.floor(window.innerHeight * 0.45));
    for (let y = 0; y < root.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await sleep(170);
    }
    window.scrollTo(0, root.scrollHeight);
    await sleep(700);
    window.scrollTo(0, 0);
    await sleep(300);
    root.style.scrollBehavior = previousBehavior;
  });
}

async function openPage(browser, options) {
  const context = await browser.newContext({ deviceScaleFactor: 1, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1300);
  return { context, page, errors };
}

const browser = await chromium.launch({
  headless: true,
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
});

const report = {};

// Desktop dark
{
  const { context, page, errors } = await openPage(browser, {
    viewport: { width: 1440, height: 900 },
    colorScheme: 'dark',
  });
  await page.screenshot({ path: path.join(OUT, 'desktop-hero-dark.png') });
  await autoScroll(page);
  await page.screenshot({ path: path.join(OUT, 'desktop-full-dark.png'), fullPage: true });
  report.desktopDark = {
    errors,
    overflow: await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    })),
  };
  await context.close();
}

// Desktop light
{
  const { context, page, errors } = await openPage(browser, {
    viewport: { width: 1440, height: 900 },
    colorScheme: 'light',
  });
  await page.getByRole('button', { name: /switch to light theme/i }).click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(OUT, 'desktop-hero-light.png') });
  await autoScroll(page);
  await page.screenshot({ path: path.join(OUT, 'desktop-full-light.png'), fullPage: true });
  report.desktopLight = {
    errors,
    theme: await page.evaluate(() => document.documentElement.dataset.theme),
    overflow: await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    })),
  };
  await context.close();
}

// Mobile dark
{
  const { context, page, errors } = await openPage(browser, {
    viewport: { width: 390, height: 844 },
    colorScheme: 'dark',
    isMobile: true,
    hasTouch: true,
  });
  await page.screenshot({ path: path.join(OUT, 'mobile-hero-dark.png') });
  await autoScroll(page);
  await page.screenshot({ path: path.join(OUT, 'mobile-full-dark.png'), fullPage: true });
  report.mobile = {
    errors,
    overflow: await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    })),
  };
  await context.close();
}

// Tablet light
{
  const { context, page, errors } = await openPage(browser, {
    viewport: { width: 768, height: 1024 },
    colorScheme: 'light',
  });
  await page.getByRole('button', { name: /switch to light theme/i }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, 'tablet-hero-light.png') });
  await autoScroll(page);
  await page.screenshot({ path: path.join(OUT, 'tablet-full-light.png'), fullPage: true });
  report.tablet = {
    errors,
    overflow: await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    })),
  };
  await context.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
console.log('Screenshots written to', OUT);
