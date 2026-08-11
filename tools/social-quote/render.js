#!/usr/bin/env node
// Renders a single "quote on paper" social-quote card (design_handoff_social_templates /
// templates/social-quote/SocialQuote.dc.html, "Quote on paper" section) to a 1080x1350 JPG.
//
// Usage:
//   node render.js --quote "Some line." --out /path/to/out.jpg [--handle @danielcorsen]
//
// Requires: npm install playwright (in this directory or a parent node_modules), and the
// pre-installed Chromium at /opt/pw-browsers/chromium-*/chrome-linux/chrome (Claude Code web
// sessions have this by default). Fonts are pre-fetched and embedded in fonts-embedded.css
// (Latin-only subset of Caveat/Nanum Pen Script/Space Mono/Reenie Beanie) so this runs with
// zero network access at render time.

const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = { handle: '@danielcorsen' };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--quote') args.quote = argv[++i];
    else if (argv[i] === '--out') args.out = argv[++i];
    else if (argv[i] === '--handle') args.handle = argv[++i];
  }
  if (!args.quote || !args.out) {
    console.error('Usage: node render.js --quote "text" --out /path/to/out.jpg [--handle @handle]');
    process.exit(1);
  }
  return args;
}

function findChromium() {
  const base = '/opt/pw-browsers';
  if (!fs.existsSync(base)) throw new Error(`${base} not found — is this a Claude Code web session?`);
  const dir = fs.readdirSync(base).find((d) => d.startsWith('chromium-'));
  if (!dir) throw new Error('No chromium-* dir found under /opt/pw-browsers');
  return path.join(base, dir, 'chrome-linux', 'chrome');
}

function buildHtml({ quote, handle, headshotDataUri, fontsCss }) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>${fontsCss}</style>
<style>html,body{margin:0;padding:0}</style>
</head>
<body>
<section style="width:1080px;height:1350px;position:relative;overflow:hidden;background:#F4F4F0">
<svg viewBox="0 0 1080 1350" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">
<line x1="150" y1="0" x2="150" y2="1350" stroke="rgba(160,160,154,0.4)" stroke-width="1" stroke-dasharray="4 4"></line>
<line x1="930" y1="0" x2="930" y2="1350" stroke="rgba(160,160,154,0.4)" stroke-width="1" stroke-dasharray="4 4"></line>
<circle cx="540" cy="640" r="300" stroke="rgba(160,160,154,0.4)" stroke-width="0.5" fill="none"></circle>
<path d="M 150 640 L 190 640 M 170 620 L 170 660" stroke="#FF6B00" stroke-width="1" fill="none"></path>
<path d="M 930 640 L 890 640 M 910 620 L 910 660" stroke="#FF6B00" stroke-width="1" fill="none"></path>
</svg>
<div style="position:absolute;left:170px;right:170px;top:50%;transform:translateY(-50%)">
<blockquote style="font-family:'Caveat',cursive;font-weight:700;font-size:112px;line-height:1.06;color:#1A1A18;margin:0;border-left:6px solid #FF6B00;padding-left:52px;text-wrap:pretty">"${quote}"</blockquote>
</div>
<div style="position:absolute;left:170px;bottom:96px;display:flex;align-items:center;gap:20px">
<img src="${headshotDataUri}" alt="" style="width:76px;height:76px;object-fit:cover;object-position:center top;border:1px solid rgba(160,160,154,0.4);box-shadow:8px 8px 0px rgba(0,0,0,0.03);filter:grayscale(15%) contrast(1.05)">
<div style="display:flex;flex-direction:column;gap:4px">
<div style="font-family:'Caveat',cursive;font-weight:700;font-size:40px;color:#1A1A18;line-height:1">Daniël Corsen</div>
<div style="font-family:'Space Mono',monospace;font-size:17px;letter-spacing:2px;color:#A0A09A">${handle}</div>
</div>
</div>
</section>
</body>
</html>`;
}

(async () => {
  const args = parseArgs(process.argv.slice(2));
  const headshotB64 = fs.readFileSync(path.join(__dirname, 'daniel-corsen-headshot.webp')).toString('base64');
  const headshotDataUri = `data:image/webp;base64,${headshotB64}`;
  const fontsCss = fs.readFileSync(path.join(__dirname, 'fonts-embedded.css')).toString('utf8');

  const html = buildHtml({ quote: args.quote, handle: args.handle, headshotDataUri, fontsCss });

  const browser = await chromium.launch({ executablePath: findChromium() });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  fs.mkdirSync(path.dirname(args.out), { recursive: true });
  await page.locator('section').screenshot({ path: args.out, type: 'jpeg', quality: 92 });
  await browser.close();
  console.log('rendered', args.out);
})().catch((e) => {
  console.error('ERR', e);
  process.exit(1);
});
