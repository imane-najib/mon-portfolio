import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

// Generates the 1200×630 Open Graph / social preview image at public/og-image.png.
// Usage: node scripts/generate-og.mjs
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'og-image.png');
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const fontPath = (pkg, file) => path.join(ROOT, 'node_modules', '@fontsource-variable', pkg, 'files', file);
const fontDataUri = (pkg, file) =>
  `data:font/woff2;base64,${fs.readFileSync(fontPath(pkg, file)).toString('base64')}`;

const inter = fontDataUri('inter', 'inter-latin-wght-normal.woff2');
const grotesk = fontDataUri('space-grotesk', 'space-grotesk-latin-wght-normal.woff2');
const mono = fontDataUri('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: 'Inter'; src: url(${inter}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'Space Grotesk'; src: url(${grotesk}) format('woff2'); font-weight: 300 700; }
  @font-face { font-family: 'JetBrains Mono'; src: url(${mono}) format('woff2'); font-weight: 100 800; }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    background: #050816;
    color: #f4f6ff;
    font-family: 'Inter', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  /* Background layers */
  .bg-base {
    position: absolute; inset: 0;
    background:
      radial-gradient(58% 80% at 92% 6%, rgba(139, 92, 246, 0.55) 0%, rgba(139, 92, 246, 0) 62%),
      radial-gradient(46% 70% at 58% 108%, rgba(34, 211, 238, 0.34) 0%, rgba(34, 211, 238, 0) 64%),
      radial-gradient(42% 60% at 8% 100%, rgba(59, 130, 246, 0.36) 0%, rgba(59, 130, 246, 0) 66%),
      linear-gradient(160deg, #070b1d 0%, #050816 48%, #04060f 100%);
  }
  .bg-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px);
    background-size: 54px 54px;
    -webkit-mask-image: radial-gradient(85% 85% at 50% 45%, #000 20%, transparent 82%);
    mask-image: radial-gradient(85% 85% at 50% 45%, #000 20%, transparent 82%);
  }
  .bg-noise {
    position: absolute; inset: 0; opacity: 0.05; mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E");
  }
  .frame {
    position: absolute; inset: 22px;
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 26px;
    pointer-events: none;
  }

  /* Content */
  .content { position: absolute; inset: 0; padding: 58px 72px 56px; display: flex; flex-direction: column; }

  .pill {
    display: inline-flex; align-items: center; gap: 11px; align-self: flex-start;
    padding: 9px 17px; border-radius: 999px;
    border: 1px solid rgba(167, 139, 250, 0.36);
    background: rgba(139, 92, 246, 0.12);
    font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 600;
    letter-spacing: 0.15em; text-transform: uppercase; color: #ddd6fe;
  }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: #34d399; box-shadow: 0 0 0 5px rgba(52, 211, 153, 0.16), 0 0 18px rgba(52, 211, 153, 0.9); }

  h1 {
    margin-top: 24px;
    font-family: 'Space Grotesk', sans-serif; font-weight: 700;
    font-size: 118px; line-height: 0.88; letter-spacing: -0.055em;
  }
  h1 .grad {
    background: linear-gradient(100deg, #a78bfa 0%, #60a5fa 48%, #22d3ee 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  h1 .period { color: #22d3ee; }
  .role {
    margin-top: 26px; font-size: 25px; font-weight: 500; letter-spacing: -0.015em; color: #e7ecff;
    display: flex; align-items: center; gap: 13px; white-space: nowrap;
  }
  .role .bar { width: 2px; height: 23px; background: linear-gradient(180deg, #a78bfa, #22d3ee); border-radius: 2px; flex: none; }
  .lead { margin-top: 12px; font-size: 19px; line-height: 1.5; color: #9aa8c9; max-width: 570px; }

  .footer {
    position: absolute; left: 72px; right: 72px; bottom: 46px;
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 17px; border-top: 1px solid rgba(255,255,255,0.09);
    font-family: 'JetBrains Mono', monospace; font-size: 13.5px; color: #a9b6d8;
  }
  .footer .sep { color: #8b5cf6; padding: 0 5px; }
  .footer .right { color: #7d8bb0; letter-spacing: 0.08em; text-transform: uppercase; font-size: 11.5px; }

  /* Right visual: profile.json window */
  .orbit {
    position: absolute; right: 32px; top: 50%; width: 560px; height: 560px; transform: translateY(-50%);
    border-radius: 50%; border: 1px solid rgba(255,255,255,0.08);
  }
  .orbit::before {
    content: ''; position: absolute; inset: 62px; border-radius: 50%;
    border: 1px dashed rgba(167, 139, 250, 0.28);
  }
  .orbit .node {
    position: absolute; width: 10px; height: 10px; border-radius: 50%;
    background: #22d3ee; box-shadow: 0 0 16px rgba(34, 211, 238, 0.9);
  }
  .orbit .node.n1 { top: 38px; left: 150px; }
  .orbit .node.n2 { bottom: 96px; right: 24px; background: #a78bfa; box-shadow: 0 0 16px rgba(167, 139, 250, 0.9); }

  .window {
    position: absolute; right: 42px; top: 80px; width: 432px;
    transform: rotate(2.2deg);
    border-radius: 22px;
    border: 1px solid rgba(255,255,255,0.13);
    background: linear-gradient(155deg, rgba(15, 22, 48, 0.94), rgba(7, 11, 28, 0.96));
    box-shadow: 0 50px 90px -34px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.09);
    overflow: hidden;
  }
  .window .bar {
    display: flex; align-items: center; gap: 7px; padding: 13px 16px;
    border-bottom: 1px solid rgba(255,255,255,0.07); background: rgba(255,255,255,0.025);
  }
  .window .bar i { width: 10px; height: 10px; border-radius: 50%; display: block; }
  .window .bar i:nth-child(1) { background: #fb7185; }
  .window .bar i:nth-child(2) { background: #fbbf24; }
  .window .bar i:nth-child(3) { background: #34d399; }
  .window .bar span {
    margin-left: auto; margin-right: auto; transform: translateX(-16px);
    font-family: 'JetBrains Mono', monospace; font-size: 12.5px; color: #8ea0c6;
    padding: 4px 12px; border-radius: 7px; background: rgba(255,255,255,0.045); border: 1px solid rgba(255,255,255,0.06);
  }
  pre {
    padding: 16px 20px 20px; font-family: 'JetBrains Mono', monospace; font-size: 14px; line-height: 1.72; color: #cbd5f5;
  }
  .ln { color: #52618a; display: inline-block; width: 24px; user-select: none; }
  .k { color: #c4b5fd; }
  .s { color: #7dd3fc; }
  .p { color: #94a3b8; }
  .b { color: #fbbf24; }
  .g { color: #6ee7b7; }

  .badge {
    position: absolute; right: 388px; bottom: 88px; transform: rotate(-3deg);
    display: inline-flex; align-items: center; gap: 10px;
    padding: 13px 20px; border-radius: 16px;
    background: linear-gradient(145deg, rgba(20, 28, 58, 0.96), rgba(11, 17, 38, 0.96));
    border: 1px solid rgba(167, 139, 250, 0.38);
    box-shadow: 0 24px 48px -18px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255,255,255,0.1);
  }
  .badge .txt { display: flex; flex-direction: column; line-height: 1.25; }
  .badge .t1 { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.16em; text-transform: uppercase; color: #9aa8c9; }
  .badge .t2 { font-family: 'Space Grotesk', sans-serif; font-size: 17px; font-weight: 600; color: #f4f6ff; }
  .badge .ring {
    display: grid; place-items: center; width: 34px; height: 34px; border-radius: 11px;
    background: linear-gradient(140deg, rgba(139, 92, 246, 0.4), rgba(34, 211, 238, 0.25));
    color: #e9e4ff; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 15px;
  }
</style>
</head>
<body>
  <div class="bg-base"></div>
  <div class="bg-grid"></div>
  <div class="bg-noise"></div>
  <div class="frame"></div>

  <div class="orbit"><span class="node n1"></span><span class="node n2"></span></div>
  <div class="window">
    <div class="bar"><i></i><i></i><i></i><span>imane-najib / profile.json</span></div>
    <pre><span class="ln">1</span><span class="p">{</span>
<span class="ln">2</span>  <span class="k">"name"</span><span class="p">:</span> <span class="s">"Imane Najib"</span><span class="p">,</span>
<span class="ln">3</span>  <span class="k">"role"</span><span class="p">:</span> <span class="s">"Full Stack Developer"</span><span class="p">,</span>
<span class="ln">4</span>  <span class="k">"internship"</span><span class="p">:</span> <span class="p">{</span>
<span class="ln">5</span>    <span class="k">"type"</span><span class="p">:</span> <span class="s">"PFE"</span><span class="p">,</span>
<span class="ln">6</span>    <span class="k">"start"</span><span class="p">:</span> <span class="s">"Feb 2027"</span><span class="p">,</span>
<span class="ln">7</span>    <span class="k">"duration"</span><span class="p">:</span> <span class="s">"4–6 months"</span>
<span class="ln">8</span>  <span class="p">},</span>
<span class="ln">9</span>  <span class="k">"stack"</span><span class="p">:</span> <span class="p">[</span>
<span class="ln">10</span>   <span class="s">"React"</span><span class="p">,</span> <span class="s">"Spring Boot"</span><span class="p">,</span>
<span class="ln">11</span>   <span class="s">"Django"</span>
<span class="ln">12</span> <span class="p">],</span>
<span class="ln">13</span> <span class="k">"open_to_work"</span><span class="p">:</span> <span class="b">true</span>
<span class="ln">14</span><span class="p">}</span></pre>
  </div>

  <div class="badge">
    <span class="ring">IN</span>
    <span class="txt">
      <span class="t1">Portfolio · 2026</span>
      <span class="t2">ENSET Mohammedia</span>
    </span>
  </div>

  <div class="content">
    <span class="pill"><span class="dot"></span>Open to a PFE internship · Feb 2027</span>
    <h1>Imane<br /><span class="grad">Najib</span><span class="period">.</span></h1>
    <p class="role"><span>Software Engineering Student</span><span class="bar"></span><span>Full Stack Developer</span></p>
    <p class="lead">Turning real-world needs into clean, reliable digital products — from business applications to AI-powered learning platforms.</p>
  </div>

  <div class="footer">
    <span>najibimane093@gmail.com<span class="sep">·</span>github.com/imane-najib<span class="sep">·</span>linkedin.com/in/imane-najib</span>
    <span class="right">Portfolio · 2026</span>
  </div>
</body>
</html>`;

const browser = await chromium.launch({ headless: true, executablePath: CHROME, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: OUT, type: 'png' });
await browser.close();
console.log(`OG image written to ${OUT} (${(fs.statSync(OUT).size / 1024).toFixed(1)} KB)`);
