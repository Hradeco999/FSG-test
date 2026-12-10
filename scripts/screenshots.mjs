// Visual review screenshots via Playwright + the locally installed Google Chrome.
// Usage: npm run preview (in another shell), then: node scripts/screenshots.mjs [outDir] [tag]
import { chromium } from 'playwright';
import fs from 'node:fs';
const out = process.argv[2] || 'screenshots';
const tag = process.argv[3] || 'v1';
const base = process.env.URL || 'http://localhost:4321/';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const shots = [
  { w: 1920, h: 1080, name: 'desktop-1920' },
  { w: 1440, h: 900, name: 'desktop-1440', full: true },
  { w: 1280, h: 800, name: 'desktop-1280' },
  { w: 1024, h: 768, name: 'tablet-1024' },
  { w: 768, h: 1024, name: 'tablet-768', full: true },
  { w: 390, h: 844, name: 'mobile-390', full: true, mobile: true },
  { w: 320, h: 640, name: 'mobile-320', mobile: true },
];
const report = [];
for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: s.mobile && !s.full ? 2 : 1, isMobile: !!s.mobile, hasTouch: !!s.mobile });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${out}/${tag}-${s.name}.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (s.full) {
    // trigger all reveals before full-page capture
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.evaluate(() => document.querySelectorAll('[data-reveal],[data-curtain]').forEach((e) => e.classList.add('is-revealed')) || document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; }));
      await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(400);
    await page.waitForTimeout(2600);
    await page.screenshot({ path: `${out}/${tag}-${s.name}-full.png`, fullPage: true });
  }
  report.push({ ...s, overflow, errors });
  await ctx.close();
}
// Section crops at 1440
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(base, { waitUntil: 'networkidle' });
for (const sel of ['[data-hero]', '#pro-majitele']) {
  const el = page.locator(sel);
  await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(2600);
  await el.screenshot({ path: `${out}/${tag}-section-${sel.replace(/[^a-z-]/g, '')}.png` });
}
await browser.close();
console.log(JSON.stringify(report.map(({ name, overflow, errors }) => ({ name, overflow, errors })), null, 1));
