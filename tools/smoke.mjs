#!/usr/bin/env node
/* Smoke test: opens the built index.html in headless Chrome at the three phone widths (Samsung folded 344,
   iPhone 390, Samsung unfolded 884), in light and dark, and walks through the app the way it's used:
   create a PIN, pray a few beads, close and reopen (back to the same place), switch to Latin, check the
   footer version, start a 54-Day Novena and pray a bead there. Fails on any script error.
   Usage:  node tools/smoke.mjs [--out=DIR]   (screenshots go to DIR, default smoke-out/)
   Needs Chrome (CHROME=/path/to/chrome to choose) and playwright-core. */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { ROOT, version } from './build.mjs';

const require = createRequire(import.meta.url);
let pw;
for (const p of ['playwright-core', 'playwright', '/opt/npm-tools/node_modules/playwright-core'])
  try {
    pw = require(p);
    break;
  } catch (e) {}
if (!pw) throw new Error('playwright-core not found: npm i --no-save playwright-core');
const CHROME =
  process.env.CHROME ||
  ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
const OUT = path.resolve(
  (process.argv.find(a => a.startsWith('--out=')) || '').slice(6) || path.join(ROOT, 'smoke-out')
);
fs.mkdirSync(OUT, { recursive: true });

/* a tiny static server for the repo, so the service worker and manifest load as they do on GitHub Pages */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const f = p.endsWith('/') ? p + 'index.html' : p;
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const browser = await pw.chromium.launch({ executablePath: CHROME });
const problems = [];
const want = 'v' + version();
let n = 0;
for (const width of [344, 390, 884])
  for (const scheme of ['light', 'dark']) {
    const tag = `${width}-${scheme}`;
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, deviceScaleFactor: 1 });
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => problems.push(`${tag}: ${e.message}`));
    pg.on('console', m => {
      if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|fonts\.g/.test(m.text()))
        problems.push(`${tag}: console: ${m.text()}`);
    });
    const step = async (what, fn) => {
      try {
        await fn();
      } catch (e) {
        problems.push(`${tag}: ${what}: ${e.message.split('\n')[0]}`);
      }
    };
    const shot = async name => pg.screenshot({ path: path.join(OUT, `${tag}-${name}.png`) });
    const tap = sel => pg.evaluate(s => document.querySelector(s).click(), sel);
    await pg.goto(URL0);
    await pg.waitForTimeout(300);

    await step('create a PIN', async () => {
      for (let k = 0; k < 2; k++) {
        for (const d of '1234') await tap(`#keypad [data-k="${d}"]`);
        await pg.waitForTimeout(300); // the app checks the PIN 140 ms after the fourth digit
      }
      await pg.waitForTimeout(300);
      if (!(await pg.evaluate(() => $('lockScreen').hidden))) throw new Error('still locked after creating a PIN');
    });
    await step('footer version', async () => {
      const v = await pg.evaluate(() => $('appVersion').textContent + ' ' + APP_VERSION);
      if (v !== `${want} ${want.slice(1)}`) throw new Error(`footer and APP_VERSION read "${v}", sw.js says ${want}`);
    });
    await shot('1-home');

    await step('pray five beads', async () => {
      await tap('#prayBtn');
      await pg.waitForTimeout(400);
      for (let i = 0; i < 5; i++) await pg.evaluate(() => stepBead(1));
      await pg.waitForTimeout(500);
      const said = await pg.evaluate(() => Object.values(hmCounts()).reduce((a, b) => a + b, 0));
      if (said !== 5) throw new Error(`5 beads stepped, ${said} counted`);
    });
    await shot('2-praying');
    await step('close and reopen returns to the same place', async () => {
      await tap('#prayClose');
      await pg.waitForTimeout(300);
      await tap('#prayBtn');
      await pg.waitForTimeout(600);
      const off = await pg.evaluate(() => {
        const sh = $('prayOverlay').querySelector('.sheet'),
          slot = [...document.querySelectorAll('#prayBody .next-slot')].find(s => s.innerHTML);
        const t = slot.closest('li') || slot.closest('details');
        return t.getBoundingClientRect().top - sh.getBoundingClientRect().top - sh.querySelector('.sheet-head').offsetHeight;
      });
      if (off < -2 || off > 16) throw new Error(`current prayer is ${off.toFixed(0)}px from the header`);
    });
    await step('Latin', async () => {
      await tap('#langBtn');
      await pg.waitForTimeout(400);
      const t = await pg.evaluate(() => $('prayBody').innerText);
      if (!/Ave Maria|Pater noster/.test(t)) throw new Error('Latin text not shown');
    });
    await shot('3-latin');
    await step('back to English', async () => {
      await tap('#langBtn');
      await tap('#prayClose');
    });

    await step('start a 54-Day Novena', async () => {
      await tap('#modeNovena');
      await pg.waitForTimeout(200);
      await tap('#novNewBtn');
      await pg.evaluate(() => ($('newIntent').value = 'Smoke test intention'));
      await tap('#newGo');
      await pg.waitForTimeout(300);
      await tap('#novPrayBtn');
      await pg.waitForTimeout(400);
      await pg.evaluate(() => stepBead(1));
      const said = await pg.evaluate(() => Object.keys(hmCounts()).filter(k => k.startsWith('n:')).length);
      if (!said) throw new Error('no novena bead counted');
    });
    await shot('4-novena');
    await ctx.close();
    n++;
  }
await browser.close();
server.close();
if (problems.length) {
  console.error(`smoke test: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`smoke test passed: ${n} widths × themes, screenshots in ${path.relative(ROOT, OUT) || OUT}`);
