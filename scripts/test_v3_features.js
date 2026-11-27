const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  let failed = 0;
  const ok = (c, m) => { if (c) console.log('  ✓ PASS: ' + m); else { console.error('  ✗ FAIL: ' + m); failed++; } };
  const root = path.resolve(__dirname, '..');
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  const failedReq = [];
  page.on('requestfailed', r => failedReq.push(r.url()));

  console.log('[V3] Content removal & metadata');
  for (const f of ['index.html', 'academic.html', 'academic/index.html', 'script.js']) {
    const c = fs.readFileSync(path.join(root, f), 'utf8');
    ok(!/formula student|catia|sigma racing/i.test(c), `${f}: no Formula Student / CATIA mention`);
  }
  for (const f of ['index.html', 'academic.html']) {
    const c = fs.readFileSync(path.join(root, f), 'utf8');
    ok(c.includes('og:image') && c.includes('og:title') && c.includes('twitter:card'), `${f}: OpenGraph/Twitter metadata present`);
  }
  ok(fs.existsSync(path.join(root, 'assets/og-cover.jpg')), 'assets/og-cover.jpg exists');

  console.log('[V3] Project filters');
  await page.goto('file://' + path.join(root, 'index.html'), { waitUntil: 'networkidle0' });
  const visible = () => page.evaluate(() => Array.from(document.querySelectorAll('#projects-list > article')).filter(a => getComputedStyle(a).display !== 'none').length);
  ok(await visible() === 4, 'All 4 projects visible by default');
  for (const [f, n] of [['rl', 2], ['vision', 2], ['ros', 2], ['rt', 3], ['all', 4]]) {
    await page.evaluate(sel => document.querySelector(sel).click(), `.proj-filter[data-filter="${f}"]`);
    ok(await visible() === n, `Filter "${f}" shows ${n} project(s)`);
  }

  console.log('[V3] Sim-to-Real slider');
  const clip0 = await page.evaluate(() => document.querySelector('.compare-top').style.clipPath);
  await page.evaluate(() => { const r = document.querySelector('.compare-range'); r.value = 20; r.dispatchEvent(new Event('input')); });
  const clip1 = await page.evaluate(() => document.querySelector('.compare-top').style.clipPath);
  ok(clip0 !== clip1 && clip1.includes('80%'), `Slider updates clip-path (${clip0} -> ${clip1})`);

  console.log('[V3] Math / code blocks, RL curve, experience section');
  const counts = await page.evaluate(() => ({
    math: document.querySelectorAll('.math-block').length,
    code: document.querySelectorAll('.code-block').length,
    rl: document.querySelectorAll('img[src*="rl_level0_metrics.webp"]').length,
    exp: document.querySelectorAll('.experience-card').length,
    p3gui: document.querySelectorAll('#projects-list img[src*="ur3e_gui.webp"]').length
  }));
  ok(counts.math === 3, `3 math blocks (got ${counts.math})`);
  ok(counts.code === 1, `1 code excerpt (got ${counts.code})`);
  ok(counts.rl === 1, 'RL convergence curve embedded');
  ok(counts.exp === 1, `Only 1 experience card remains (got ${counts.exp})`);
  ok(counts.p3gui === 0, 'Mismatched UR3e GUI image not used in projects');

  console.log('[V3] i18n of new strings');
  await page.evaluate(() => document.getElementById('lang-btn-hud').click());
  const enTxt = await page.evaluate(() => document.querySelector('[data-i18n="filter_rt"]').textContent.trim());
  ok(enTxt === 'Real-Time & Embedded', `EN filter label (${enTxt})`);

  ok(errors.length === 0, `No console/page errors (${errors.length}) ${errors.slice(0, 2).join(' | ')}`);
  ok(failedReq.length === 0, `No failed requests (${failedReq.length}) ${failedReq.slice(0, 2).join(' | ')}`);
  await browser.close();
  console.log(failed ? `\nV3 RESULT: ${failed} FAILED` : '\nV3 RESULT: ALL PASSED');
  process.exit(failed ? 1 : 0);
})();
