import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const AXE_PATH = require.resolve('axe-core/axe.min.js');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:5173/';
const OUT = 'C:/Users/moi/AppData/Local/Temp/opencode/portfolio-shots';
fs.mkdirSync(OUT, { recursive: true });

const PROFILE = {
  email: 'najibimane093@gmail.com',
  phoneHref: 'tel:+212615897656',
  linkedin: 'https://www.linkedin.com/in/imane-najib-bb15b22a0/',
  github: 'https://github.com/imane-najib',
  cv: '/mon-portfolio/cv/Imane_Najib_CV.pdf',
};

const results = [];
let currentGroup = '';

function group(name) {
  currentGroup = name;
  console.log(`\n── ${name} ────────────────────────────────`);
}

function check(name, condition, detail = '') {
  const ok = Boolean(condition);
  results.push({ group: currentGroup, name, ok, detail: ok ? '' : String(detail) });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || !detail ? '' : ` — ${detail}`}`);
  return ok;
}

function equal(name, actual, expected) {
  return check(name, Object.is(actual, expected), `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

async function waitScrollEnd(page, { timeout = 9000, initialDelay = 1800 } = {}) {
  const start = Date.now();
  const initialY = await page.evaluate(() => Math.round(window.scrollY));
  let last = initialY;
  let stable = 0;
  while (Date.now() - start < timeout) {
    await page.waitForTimeout(90);
    const y = await page.evaluate(() => Math.round(window.scrollY));
    if (y === last) {
      stable += 1;
      const elapsed = Date.now() - start;
      // A smooth scroll can take a moment to start (e.g. while the main thread is busy).
      // Never accept "still at the starting position" before the initial delay has elapsed.
      if (stable >= 4 && !(y === initialY && elapsed < initialDelay)) return y;
    } else {
      stable = 0;
      last = y;
    }
  }
  return last;
}

function attachLoggers(page) {
  const errors = [];
  const failedRequests = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('response', (res) => {
    if (res.status() >= 400 && res.url().startsWith(BASE)) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });
  return { errors, failedRequests };
}

async function runAxe(page, label) {
  await page.addScriptTag({ path: AXE_PATH });
  const report = await page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    const axeResult = await axe.run(document, {
      runOnly: {
        type: 'tag',
        values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'],
      },
    });
    return {
      violations: axeResult.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.slice(0, 12).map((n) => ({
          target: n.target.join(' '),
          summary: (n.failureSummary || '').split('\n').slice(0, 3).join(' | '),
        })),
        count: v.nodes.length,
      })),
      incomplete: axeResult.incomplete.map((v) => ({ id: v.id, count: v.nodes.length })),
      passes: axeResult.passes.length,
    };
  });
  console.log(`\n   axe (${label}): ${report.violations.length} violations, ${report.passes} passed rule groups, ${report.incomplete.length} incomplete`);
  for (const v of report.violations) {
    console.log(`   - [${v.impact}] ${v.id} ×${v.count}: ${v.help}`);
    for (const n of v.nodes) console.log(`       ${n.target} → ${n.summary}`);
  }
  if (report.incomplete.length) console.log('   incomplete:', JSON.stringify(report.incomplete));
  return report;
}

const browser = await chromium.launch({
  headless: true,
  executablePath: CHROME,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars'],
});

/* ══════════════════════════════════════════════════════════════════════════
   1. Desktop — dark theme
   ══════════════════════════════════════════════════════════════════════════ */
group('Desktop 1440×900 (dark)');
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: 'dark',
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await context.newPage();
  const { errors, failedRequests } = attachLoggers(page);

  // Intercept JS-triggered mailto navigations so headless Chrome never leaves the page.
  await page.addInitScript(() => {
    window.__mailtos = [];
    const originalClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function patchedClick(...args) {
      if (this.href && this.href.startsWith('mailto:')) {
        window.__mailtos.push(this.href);
        return undefined;
      }
      return originalClick.apply(this, args);
    };
  });

  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1300);

  // ── Structure & content ────────────────────────────────────────────────
  equal('Page title', await page.title(), 'Imane Najib — Software Engineering Student & Full Stack Developer');
  const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
  check('Meta description present', metaDescription && metaDescription.length > 100, metaDescription);

  const ids = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
  for (const id of ids) {
    equal(`Section #${id} exists`, await page.locator(`#${id}`).count(), 1);
  }
  equal('Main landmark present', await page.locator('main#main-content').count(), 1);
  equal('Footer present', await page.locator('footer').count(), 1);
  equal('Exactly one H1', await page.locator('h1').count(), 1);

  const heroText = await page.locator('#home').innerText();
  check("Hero contains \"Hello, I'm\"", heroText.includes("Hello, I'm"), heroText.slice(0, 120));
  check('Hero contains first + last name', heroText.includes('Imane') && heroText.includes('Najib'));
  check('Hero contains role line', heroText.includes('Software Engineering Student') && heroText.includes('Full Stack Developer'));
  check('Hero mentions PFE internship from February 2027', /PFE internship/i.test(heroText) && heroText.includes('February 2027'));
  const viewProjects = page.locator('#home a', { hasText: 'View My Projects' });
  equal('"View My Projects" button present', await viewProjects.count(), 1);
  equal('"View My Projects" targets #projects', await viewProjects.getAttribute('href'), '#projects');
  const downloadCv = page.locator('#home a', { hasText: 'Download CV' });
  equal('"Download CV" button present', await downloadCv.count(), 1);
  equal('CV link href', await downloadCv.getAttribute('href'), PROFILE.cv);
  equal('CV link has download attribute', await downloadCv.getAttribute('download'), 'Imane_Najib_CV.pdf');

  const cvResponse = await page.request.get(new URL(PROFILE.cv, BASE).href);
  equal('CV file returns 200', cvResponse.status(), 200);
  check('CV response is PDF', (cvResponse.headers()['content-type'] || '').includes('pdf'), cvResponse.headers()['content-type']);
  const cvBytes = (await cvResponse.body()).length;
  check('CV file is a real PDF (> 20 KB)', cvBytes > 20000, `${cvBytes} bytes`);

  // ── Links ──────────────────────────────────────────────────────────────
  const linkedinLinks = page.locator(`a[href="${PROFILE.linkedin}"]`);
  const githubLinks = page.locator(`a[href="${PROFILE.github}"]`);
  check('LinkedIn links present (hero + footer + contact + mobile menu)', (await linkedinLinks.count()) >= 3, await linkedinLinks.count());
  check('GitHub links present', (await githubLinks.count()) >= 3, await githubLinks.count());
  equal('Phone link', await page.locator('a[href^="tel:"]').first().getAttribute('href'), PROFILE.phoneHref);
  equal('Email link', await page.locator(`a[href="mailto:${PROFILE.email}"]`).first().getAttribute('href'), `mailto:${PROFILE.email}`);

  const unsafeBlankLinks = await page.evaluate(() =>
    [...document.querySelectorAll('a[target="_blank"]')]
      .filter((a) => !(a.getAttribute('rel') || '').includes('noopener'))
      .map((a) => a.href),
  );
  equal('All target=_blank links use rel="noopener"', unsafeBlankLinks.length, 0);

  // ── Skills categories ──────────────────────────────────────────────────
  const skillTitles = await page.locator('#skills h3').allInnerTexts();
  const expectedSkillTitles = [
    'Programming Languages',
    'Frontend Development',
    'Backend Development',
    'Databases',
    'Frameworks & Tools',
    'AI & Machine Learning',
    'Software Engineering',
  ];
  for (const title of expectedSkillTitles) {
    check(`Skill category "${title}"`, skillTitles.includes(title), skillTitles.join(', '));
  }
  equal('Exactly 7 skill categories', skillTitles.length, 7);

  // ── Experience / projects / education content ──────────────────────────
  const expText = await page.locator('#experience').innerText();
  for (const needle of ['C3M SARL', 'SmartProg', 'LexiLearn', 'Ministry of Health and Social Protection', 'Jul 2026 — Aug 2026']) {
    check(`Experience mentions "${needle}"`, expText.includes(needle));
  }
  equal('4 experience timeline items', await page.locator('#experience .timeline-item').count(), 4);
  const projText = await page.locator('#projects').innerText();
  for (const needle of ['AI Language Learning Platform', 'TeamStudy', 'TalentsLink', 'Problem solved', 'Key features']) {
    check(`Projects mentions "${needle}"`, projText.toLowerCase().includes(needle.toLowerCase()));
  }
  equal('3 project cards', await page.locator('#projects article.project-card').count(), 3);
  equal('No GitHub project link shown while project URLs are empty', await page.locator('#projects a', { hasText: 'View on GitHub' }).count(), 0);
  const eduText = await page.locator('#education').innerText();
  for (const needle of [
    'ENSET Mohammedia',
    'EST Khénifra',
    'Lycée Qualifiant Tarik',
    'Linux Essentials',
    'NDG Linux Unhatched',
    'CCNA: Introduction to Networks',
    'AWS Academy Cloud Foundations',
    'AWS Academy Cloud Security Foundations',
  ]) {
    check(`Education mentions "${needle}"`, eduText.includes(needle));
  }
  equal('5 certifications listed', await page.locator('#education .cert-row').count(), 5);

  // ── Desktop navigation & active section ────────────────────────────────
  await page.locator('nav[aria-label="Primary"] a[href="#skills"]').click();
  await waitScrollEnd(page);
  await page.waitForTimeout(250);
  const skillsTop = await page.evaluate(() => Math.abs(Math.round(document.getElementById('skills').getBoundingClientRect().top) - 96));
  check('Nav click scrolls #skills under the header (96px offset ±10)', skillsTop <= 10, `${skillsTop}px`);
  equal('URL hash updated after nav click', await page.evaluate(() => location.hash), '#skills');
  check(
    'Active nav link is Skills',
    (await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').innerText()) === 'Skills',
    await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').allInnerTexts(),
  );

  await page.locator('nav[aria-label="Primary"] a[href="#experience"]').click();
  await waitScrollEnd(page);
  await page.waitForTimeout(250);
  check(
    'Active nav link follows to Experience',
    (await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').innerText()) === 'Experience',
    await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').allInnerTexts(),
  );
  await page.locator('nav[aria-label="Primary"] a[href="#contact"]').click();
  await waitScrollEnd(page);
  await page.waitForTimeout(250);
  check(
    'Active nav link follows to Contact',
    (await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').innerText()) === 'Contact',
    await page.locator('nav[aria-label="Primary"] a[aria-current="location"]').allInnerTexts(),
  );

  // ── Back-to-top ────────────────────────────────────────────────────────
  const toTop = page.getByRole('button', { name: 'Back to top' });
  check('Back-to-top visible after scrolling down', await toTop.isVisible());
  await toTop.click();
  let reachedTop = true;
  try {
    await page.waitForFunction(() => window.scrollY === 0, undefined, { timeout: 8000, polling: 100 });
  } catch {
    reachedTop = false;
  }
  equal('Back-to-top scrolls to the top', reachedTop, true);
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT, 'functional-back-to-top.png') });
  equal('Back-to-top hides at the top', await toTop.count(), 0);

  // ── Theme toggle & persistence ─────────────────────────────────────────
  equal('Default theme is dark', await page.evaluate(() => document.documentElement.dataset.theme), 'dark');
  const themeButton = page.locator('header button[aria-label^="Switch to"]');
  await themeButton.click();
  await page.waitForTimeout(500);
  equal('Theme switches to light', await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  equal('Theme persisted in localStorage', await page.evaluate(() => localStorage.getItem('imane-portfolio-theme')), 'light');
  equal('meta theme-color follows theme', await page.locator('meta[name="theme-color"]').getAttribute('content'), '#F6F7FC');
  check('Theme button label updates', (await themeButton.getAttribute('aria-label')) === 'Switch to dark theme');

  await page.reload({ waitUntil: 'domcontentloaded' });
  equal('Theme survives a reload (light)', await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT, 'functional-light-hero.png') });
  const axeLight = await runAxe(page, 'desktop light');
  await themeButton.click();
  await page.waitForTimeout(500);
  equal('Theme switches back to dark', await page.evaluate(() => document.documentElement.dataset.theme), 'dark');

  // ── Skip link ──────────────────────────────────────────────────────────
  // Load a fresh document (no hash) so keyboard focus starts from the very top of the page.
  await page.goto(`${BASE}?skip-link-check`, { waitUntil: 'load' });
  await page.waitForTimeout(900);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(80);
  // Headless Chrome only advances CSS transitions while frames are being produced;
  // taking a screenshot forces a frame, just like a real visible browser tab would.
  await page.screenshot({ path: path.join(OUT, 'functional-skip-link-focus.png') });
  await page.waitForTimeout(300);
  const firstFocus = await page.evaluate(() => {
    const el = document.activeElement;
    const rect = el.getBoundingClientRect();
    return { cls: el.className, text: el.textContent.trim(), y: Math.round(rect.y), h: Math.round(rect.height) };
  });
  check('First Tab focuses the skip link', firstFocus.cls.includes('skip-link'), JSON.stringify(firstFocus));
  check('Focused skip link is visible in the viewport', firstFocus.y >= 0 && firstFocus.y < firstFocus.h + 20, JSON.stringify(firstFocus));
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  const skipTarget = await page.evaluate(() => ({ id: document.activeElement?.id, hash: location.hash }));
  check('Skip link moves focus to #main-content', skipTarget.id === 'main-content', JSON.stringify(skipTarget));

  // ── Contact: copy email ────────────────────────────────────────────────
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const copyButton = page.locator('#contact button[aria-label="Copy email address"]');
  await copyButton.click();
  await page.waitForTimeout(300);
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  equal('Copy-email button copies the address', clipboard, PROFILE.email);
  check('Copy-email button gives feedback', (await page.locator('#contact button[aria-label="Email address copied"]').count()) === 1);

  // ── Contact: validation ────────────────────────────────────────────────
  const submit = page.locator('#contact button[type="submit"]');
  await submit.click();
  await page.waitForTimeout(250);
  equal('Empty submit shows 4 field errors', await page.locator('#contact .field-error').count(), 4);
  equal('Focus moves to the first invalid field', await page.evaluate(() => document.activeElement?.id), 'contact-name');
  equal('Invalid field has aria-invalid', await page.locator('#contact-name').getAttribute('aria-invalid'), 'true');
  check('Error is linked with aria-describedby', (await page.locator('#contact-name').getAttribute('aria-describedby')) === 'contact-name-error');
  equal('Errors announced (role=alert)', await page.locator('#contact-name-error').getAttribute('role'), 'alert');
  equal('No success message on invalid submit', await page.locator('#contact .form-success').count(), 0);

  await page.locator('#contact-name').fill('Recruiter');
  await page.waitForTimeout(120);
  equal('Typing a valid name clears its error', await page.locator('#contact-name-error').count(), 0);
  equal('Name aria-invalid resets', await page.locator('#contact-name').getAttribute('aria-invalid'), 'false');

  await page.locator('#contact-email').fill('not-an-email');
  await page.locator('#contact-subject').fill('PFE internship opportunity');
  await page.locator('#contact-message').fill('Hello Imane, I would love to discuss an internship opportunity with you.');
  await submit.click();
  await page.waitForTimeout(250);
  equal('Only the invalid email keeps an error', await page.locator('#contact .field-error').count(), 1);
  check('Email error message is shown', (await page.locator('#contact-email-error').innerText()).includes('valid email'));
  equal('Focus moves to the invalid email', await page.evaluate(() => document.activeElement?.id), 'contact-email');
  equal('No success message while email is invalid', await page.locator('#contact .form-success').count(), 0);

  // Short message check on a fresh field state
  await page.locator('#contact-email').fill('recruiter@example.com');
  await page.locator('#contact-message').fill('Too short');
  await page.locator('#contact-subject').fill('PFE internship opportunity');
  await submit.click();
  await page.waitForTimeout(200);
  check('Too-short message is rejected', (await page.locator('#contact-message-error').innerText()).includes('at least 20 characters'));

  // Valid submission
  await page.locator('#contact-message').fill('Hello Imane, I would love to discuss an internship opportunity with you.');
  await submit.click();
  await page.waitForTimeout(500);
  equal('No field errors after valid submit', await page.locator('#contact .field-error').count(), 0);
  const successText = await page.locator('#contact .form-success').innerText();
  check('Success panel is shown', successText.includes('Your message is ready to send.'), successText);
  check('Success panel is announced (role=status)', (await page.locator('#contact .form-success').getAttribute('role')) === 'status');
  const mailtos = await page.evaluate(() => window.__mailtos || []);
  check('Mailto draft is generated', mailtos.length >= 1, JSON.stringify(mailtos));
  if (mailtos.length) {
    const href = mailtos[mailtos.length - 1];
    check("Mailto targets Imane's address", href.startsWith(`mailto:${PROFILE.email}?subject=`), href);
    check('Mailto subject is encoded', href.includes('subject=PFE%20internship%20opportunity'), href);
    check('Mailto body includes name, email and message', href.includes('Name%3A%20Recruiter') && href.includes('recruiter%40example.com') && href.includes('internship%20opportunity'), href);
  }
  const fallbackLink = page.locator('#contact .form-success a', { hasText: 'open the email draft' });
  check('Success panel offers a fallback mailto link', (await fallbackLink.getAttribute('href'))?.startsWith(`mailto:${PROFILE.email}?subject=`));
  await page.locator('#contact .form-success').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, 'functional-contact-success-dark.png') });

  // Editing after submit clears the success state
  await page.locator('#contact-subject').fill('Another subject');
  await page.waitForTimeout(200);
  equal('Editing the form resets the success panel', await page.locator('#contact .form-success').count(), 0);

  // ── Console / network health ───────────────────────────────────────────
  equal('No console errors or page errors (desktop)', errors.length, 0);
  if (errors.length) console.log(errors);
  equal('No failed local requests (desktop)', failedRequests.length, 0);
  if (failedRequests.length) console.log(failedRequests);

  // ── Axe (dark) ─────────────────────────────────────────────────────────
  // Scroll back instantly (the page uses CSS smooth scrolling) and let any scroll-triggered
  // reveal animations finish before auditing, otherwise axe can sample half-faded text.
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, behavior: 'auto' });
  });
  await page.waitForTimeout(1100);
  const axeDark = await runAxe(page, 'desktop dark');
  check('axe: zero violations (desktop dark)', axeDark.violations.length === 0, axeDark.violations.map((v) => v.id).join(', '));
  check('axe: zero violations (desktop light)', axeLight.violations.length === 0, axeLight.violations.map((v) => v.id).join(', '));

  await context.close();
}

/* ══════════════════════════════════════════════════════════════════════════
   2. Mobile — 390×844 (dark, touch)
   ══════════════════════════════════════════════════════════════════════════ */
group('Mobile 390×844 (dark, touch)');
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    colorScheme: 'dark',
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const { errors, failedRequests } = attachLoggers(page);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);

  equal('No horizontal page overflow (390px)', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);
  equal('Desktop nav is hidden on mobile', await page.locator('nav[aria-label="Primary"]').isVisible(), false);
  check('Mobile hero CTAs are visible', await page.locator('#home a', { hasText: 'View My Projects' }).isVisible() && await page.locator('#home a', { hasText: 'Download CV' }).isVisible());

  const menuButton = page.locator('header button[aria-controls="mobile-navigation"]');
  equal('Menu button initially collapsed', await menuButton.getAttribute('aria-expanded'), 'false');
  await menuButton.click();
  await page.waitForTimeout(400);
  equal('Menu opens (aria-expanded=true)', await menuButton.getAttribute('aria-expanded'), 'true');
  check('Mobile menu panel visible', await page.locator('#mobile-navigation').isVisible());
  equal('Body scroll locked while menu is open', await page.evaluate(() => document.body.style.overflow), 'hidden');
  const menuLinks = await page.locator('#mobile-navigation nav a').allInnerTexts();
  check('Mobile menu lists all 7 sections', ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].every((label, index) => menuLinks[index]?.includes(label)), menuLinks.join(' | '));
  await page.screenshot({ path: path.join(OUT, 'functional-mobile-menu-open.png') });

  await page.locator('#mobile-navigation nav a', { hasText: 'Projects' }).click();
  await page.waitForTimeout(650);
  await waitScrollEnd(page);
  await page.waitForTimeout(300);
  equal('Menu closes after choosing a section', await menuButton.getAttribute('aria-expanded'), 'false');
  equal('Body scroll is restored after menu closes', await page.evaluate(() => document.body.style.overflow), '');
  const mobileProjTop = await page.evaluate(() => Math.abs(Math.round(document.getElementById('projects').getBoundingClientRect().top) - 96));
  check('Mobile menu navigates to #projects', mobileProjTop <= 10, `${mobileProjTop}px`);
  equal('URL hash updated on mobile navigation', await page.evaluate(() => location.hash), '#projects');

  // Escape closes the menu
  await menuButton.click();
  await page.waitForTimeout(350);
  check('Menu re-opens', await page.locator('#mobile-navigation').isVisible());
  await page.keyboard.press('Escape');
  await page.waitForTimeout(450);
  equal('Escape closes the menu', await menuButton.getAttribute('aria-expanded'), 'false');
  equal('Body scroll restored after Escape', await page.evaluate(() => document.body.style.overflow), '');

  // Backdrop closes the menu
  await menuButton.click();
  await page.waitForTimeout(350);
  const backdrop = page.locator('header ~ button.fixed.inset-0');
  equal('Backdrop rendered behind menu', await backdrop.count(), 1);
  if (await backdrop.count()) {
    await backdrop.click({ position: { x: 16, y: 760 } });
    await page.waitForTimeout(450);
    equal('Clicking the backdrop closes the menu', await menuButton.getAttribute('aria-expanded'), 'false');
  }

  // Theme toggle on mobile
  await page.locator('header button[aria-label^="Switch to"]').click();
  await page.waitForTimeout(450);
  equal('Mobile theme toggle works', await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  await page.locator('header button[aria-label^="Switch to"]').click();
  await page.waitForTimeout(400);

  // Reveal all sections and inspect layout on mobile
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    for (let y = 0; y < root.scrollHeight; y += 320) {
      window.scrollTo(0, y);
      await sleep(90);
    }
    window.scrollTo(0, 0);
    await sleep(200);
  });
  await page.waitForTimeout(400);
  const clipped = await page.evaluate(() => {
    const viewport = window.innerWidth;
    const bad = [];
    for (const el of document.querySelectorAll('a, button, input, textarea, h1, h2, h3, p, .skill-badge, .tag-pill, .contact-tile__value, .cert-row, .app-tile')) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      if (rect.right > viewport + 1 || rect.left < -1) {
        bad.push({ tag: el.tagName, cls: String(el.className).slice(0, 50), text: (el.textContent || '').trim().slice(0, 30), left: Math.round(rect.left), right: Math.round(rect.right) });
      }
    }
    return bad;
  });
  equal('No visible text/control overflows the mobile viewport', clipped.length, 0);
  if (clipped.length) console.log(clipped.slice(0, 8));

  equal('No console errors or page errors (mobile)', errors.length, 0);
  if (errors.length) console.log(errors);
  equal('No failed local requests (mobile)', failedRequests.length, 0);
  const axeMobile = await runAxe(page, 'mobile dark');
  check('axe: zero violations (mobile)', axeMobile.violations.length === 0, axeMobile.violations.map((v) => v.id).join(', '));

  await page.screenshot({ path: path.join(OUT, 'functional-mobile-top-light-check.png') });
  await context.close();
}

/* ══════════════════════════════════════════════════════════════════════════
   3. Small mobile — 320×568
   ══════════════════════════════════════════════════════════════════════════ */
group('Small mobile 320×568 (dark)');
{
  const context = await browser.newContext({
    viewport: { width: 320, height: 568 },
    colorScheme: 'dark',
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const { errors } = attachLoggers(page);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  equal('No horizontal page overflow (320px)', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true);

  // Mobile menu at 320×568 must remain usable (scrollable if needed)
  const menuButton = page.locator('header button[aria-controls="mobile-navigation"]');
  await menuButton.click();
  await page.waitForTimeout(450);
  const menuMetrics = await page.evaluate(() => {
    const panel = document.getElementById('mobile-navigation');
    if (!panel) return null;
    const rect = panel.getBoundingClientRect();
    const links = [...panel.querySelectorAll('nav a')].map((a) => a.getBoundingClientRect());
    const cta = panel.querySelector('a[href="#contact"]')?.getBoundingClientRect();
    return {
      top: Math.round(rect.top),
      bottom: Math.round(rect.bottom),
      viewportH: window.innerHeight,
      scrollHeight: panel.scrollHeight,
      clientHeight: panel.clientHeight,
      linksInside: links.every((r) => r.left >= 0 && r.right <= window.innerWidth + 1),
      ctaPresent: Boolean(cta),
    };
  });
  check('Mobile menu rendered at 320px', Boolean(menuMetrics), JSON.stringify(menuMetrics));
  check('Mobile menu fits the 320px width', menuMetrics?.linksInside, JSON.stringify(menuMetrics));
  check('Mobile menu panel is capped to the viewport (scrolls internally if needed)', Boolean(menuMetrics && menuMetrics.bottom <= menuMetrics.viewportH + 2), JSON.stringify(menuMetrics));
  // Scroll the panel to its bottom and make sure the last link/CTA is reachable.
  const lastLinkReachable = await page.evaluate(() => {
    const panel = document.getElementById('mobile-navigation');
    if (!panel) return false;
    panel.scrollTop = panel.scrollHeight;
    const cta = panel.querySelector('a.btn-primary');
    if (!cta) return false;
    const r = cta.getBoundingClientRect();
    return r.top >= 0 && r.bottom <= window.innerHeight + 1;
  });
  check('Last mobile-menu action reachable at 320×568', lastLinkReachable);
  await page.screenshot({ path: path.join(OUT, 'functional-320-menu.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);

  // Reveal everything, then check overflow at 320px
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';
    for (let y = 0; y < root.scrollHeight; y += 280) {
      window.scrollTo(0, y);
      await sleep(70);
    }
    window.scrollTo(0, 0);
    await sleep(200);
  });
  await page.waitForTimeout(350);

  const clipped = await page.evaluate(() => {
    const viewport = window.innerWidth;
    const bad = [];
    for (const el of document.querySelectorAll('a, button, input, textarea, h1, h2, h3, p, .skill-badge, .tag-pill, .contact-tile__value, .cert-row, .app-tile, .company-mark, .icon-tile')) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      if (rect.right > viewport + 1 || rect.left < -1) {
        bad.push({ tag: el.tagName, cls: String(el.className).slice(0, 60), text: (el.textContent || '').trim().slice(0, 36), left: Math.round(rect.left), right: Math.round(rect.right) });
      }
    }
    return bad;
  });
  equal('No visible text/control overflows the 320px viewport', clipped.length, 0);
  if (clipped.length) console.log(clipped.slice(0, 12));

  // Contact tiles text must not be clipped horizontally
  const clippedTiles = await page.evaluate(() =>
    [...document.querySelectorAll('.contact-tile__value')]
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map((el) => ({ text: el.textContent, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth })),
  );
  equal('Contact tile values are not clipped at 320px', clippedTiles.length, 0);
  if (clippedTiles.length) console.log(clippedTiles);

  equal('No console errors or page errors (320px)', errors.length, 0);
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, 'functional-320-about.png') });
  await context.close();
}

/* ══════════════════════════════════════════════════════════════════════════
   4. Reduced motion
   ══════════════════════════════════════════════════════════════════════════ */
group('Reduced motion (1440×900)');
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    colorScheme: 'dark',
  });
  const page = await context.newPage();
  const { errors } = attachLoggers(page);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  const motionInfo = await page.evaluate(() => {
    const opacities = [...document.querySelectorAll('#skills .spotlight-card, #contact .spotlight-card')].map((card) => {
      let el = card.parentElement;
      let min = 1;
      while (el && el !== document.body) {
        min = Math.min(min, Number(getComputedStyle(el).opacity));
        el = el.parentElement;
      }
      return min;
    });
    return {
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      minOpacity: Math.min(...opacities),
      hiddenReveals: opacities.filter((o) => o < 0.99).length,
    };
  });
  equal('Reduced motion: scroll-behavior is auto', motionInfo.scrollBehavior, 'auto');
  check('Reduced motion: off-screen reveal content is visible immediately', motionInfo.hiddenReveals === 0 && motionInfo.minOpacity > 0.99, JSON.stringify(motionInfo));
  equal('Reduced motion: no console errors', errors.length, 0);
  await context.close();
}

/* ══════════════════════════════════════════════════════════════════════════
   Summary
   ══════════════════════════════════════════════════════════════════════════ */
await browser.close();

const failed = results.filter((r) => !r.ok);
console.log('\n════════════════════════════════════════════════');
console.log(`TOTAL: ${results.length} checks · ${results.length - failed.length} passed · ${failed.length} failed`);
if (failed.length) {
  console.log('\nFAILED CHECKS:');
  for (const f of failed) console.log(`  [${f.group}] ${f.name}${f.detail ? ` — ${f.detail}` : ''}`);
}
fs.writeFileSync(path.join(OUT, 'functional-report.json'), JSON.stringify(results, null, 2));
process.exitCode = failed.length ? 1 : 0;
