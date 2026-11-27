const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function runTests() {
  console.log("==========================================");
  console.log("STARTING PORTFOLIO VERIFICATION SUITE");
  console.log("==========================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition, testName) {
    if (condition) {
      console.log(`  ✓ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ✗ FAIL: ${testName}`);
      failed++;
    }
  }

  // 1. VIDEO SIZES TEST (< 1MB)
  console.log("[TEST SUITE 1] Video Payload Optimization (< 1 MB)");
  const mediaDir = path.join(__dirname, '../assets/media');
  const videoFiles = fs.readdirSync(mediaDir).filter(f => f.endsWith('.mp4') || f.endsWith('.webm'));
  
  assert(videoFiles.length >= 8, `Found ${videoFiles.length} optimized video streams (WebM + MP4)`);
  for (const v of videoFiles) {
    const sz = fs.statSync(path.join(mediaDir, v)).size;
    const szKb = (sz / 1024).toFixed(1);
    assert(sz < 1024 * 1024, `Video ${v} is under 1MB (${szKb} KB)`);
  }

  // 2. LAUNCH PUPPETEER
  console.log("\n[TEST SUITE 2] Browser Navigation & Deferred Loading Verification");
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  const requestedUrls = [];
  page.on('request', req => {
    requestedUrls.push(req.url());
  });

  // Load Version 1: index.html
  const v1Path = 'file://' + path.resolve(__dirname, '../index.html');
  await page.goto(v1Path, { waitUntil: 'networkidle0' });

  assert(consoleErrors.length === 0, `No console errors on index.html (Found: ${consoleErrors.length})`);

  // Verify initial video network transfer: 0 video requests on page load
  const initialVideoRequests = requestedUrls.filter(u => u.endsWith('.mp4') || u.endsWith('.webm'));
  assert(initialVideoRequests.length === 0, `Strict Deferred Loading: 0 video requests before user click (Got: ${initialVideoRequests.length})`);

  // Verify WebP image usage and lazy loading
  const imgData = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map(i => ({
      src: i.src,
      loading: i.getAttribute('loading'),
      complete: i.complete,
      naturalWidth: i.naturalWidth
    }));
  });

  assert(imgData.length > 0, `Found ${imgData.length} images on page`);
  const allWebP = imgData.every(i => i.src.includes('.webp') || i.src.includes('svg'));
  assert(allWebP, `All raster images are WebP format`);

  const offscreenLazy = imgData.filter(i => !i.src.includes('kamil.webp')).every(i => i.loading === 'lazy');
  assert(offscreenLazy, `Offscreen images have strict loading="lazy"`);

  // Verify modal video tag attributes
  const modalVideoPreload = await page.evaluate(() => {
    const v = document.getElementById('modal-video-player');
    return v ? v.getAttribute('preload') : null;
  });
  assert(modalVideoPreload === 'none', `Modal video tag has preload="none"`);

  // Click a video modal trigger
  console.log("\n[TEST SUITE 3] Interactive Video Lightbox Trigger");
  await page.click('.video-modal-trigger');
  await new Promise(r => setTimeout(r, 600));

  const modalOpenState = await page.evaluate(() => {
    const m = document.getElementById('video-modal');
    const cs = window.getComputedStyle(m);
    const v = document.getElementById('modal-video-player');
    const sources = Array.from(v.querySelectorAll('source')).map(s => ({ src: s.src, type: s.type }));
    return {
      isOpen: m.classList.contains('modal-open'),
      isVisible: cs.opacity === '1' && cs.pointerEvents === 'auto',
      sourcesCount: sources.length,
      hasWebm: sources.some(s => s.type === 'video/webm'),
      hasMp4: sources.some(s => s.type === 'video/mp4')
    };
  });

  assert(modalOpenState.isOpen && modalOpenState.isVisible, `Video modal opens visibly on user click`);
  assert(modalOpenState.sourcesCount === 2, `Dual sources (WebM + MP4) dynamically created`);
  assert(modalOpenState.hasWebm && modalOpenState.hasMp4, `Both video/webm and video/mp4 provided`);

  // Close modal and verify disposal
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 300));
  const modalClosedState = await page.evaluate(() => {
    const m = document.getElementById('video-modal');
    const v = document.getElementById('modal-video-player');
    return {
      isOpen: m.classList.contains('modal-open'),
      sourcesRemaining: v.querySelectorAll('source').length,
      isPaused: v.paused
    };
  });
  assert(!modalClosedState.isOpen, `Modal closes on Escape`);
  assert(modalClosedState.sourcesRemaining === 0, `Video sources discarded on close (memory freed)`);

  // 4. TEST VERSION 2: academic.html
  console.log("\n[TEST SUITE 4] Version 2: Academic & Research CV (academic.html)");
  const v2Path = 'file://' + path.resolve(__dirname, '../academic.html');
  await page.goto(v2Path, { waitUntil: 'networkidle0' });

  const v2Title = await page.title();
  assert(v2Title.includes('Academic CV'), `academic.html loaded with title: "${v2Title}"`);

  // Test BibTeX Modal
  await page.click('.bibtex-trigger');
  await new Promise(r => setTimeout(r, 400));
  const bibtexState = await page.evaluate(() => {
    const modal = document.getElementById('bibtex-modal');
    const code = document.getElementById('bibtex-code');
    return {
      isOpen: modal.classList.contains('open'),
      hasContent: code.textContent.includes('@techreport') || code.textContent.includes('@article')
    };
  });
  assert(bibtexState.isOpen, `BibTeX modal opens on click`);
  assert(bibtexState.hasContent, `BibTeX formatted citation displayed properly`);

  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 300));

  // Test Theme Toggle & Contrast Verification
  const initialTheme = await page.evaluate(() => document.documentElement.className);
  await page.click('#theme-toggle');
  await new Promise(r => setTimeout(r, 300));
  const toggledTheme = await page.evaluate(() => document.documentElement.className);
  assert(initialTheme !== toggledTheme, `Light / Dark mode toggle switches themes (${initialTheme} -> ${toggledTheme})`);

  // Contrast check: ensure headings are not white in light mode
  const headingColor = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    return h1 ? window.getComputedStyle(h1).color : null;
  });
  assert(headingColor === 'rgb(15, 23, 42)', `Light theme heading contrast: dark text on light surface (${headingColor})`);

  // 5. TEST ACADEMIC SUBFOLDER STANDALONE INTEGRITY
  console.log("\n[TEST SUITE 5] Subfolder /academic/ Standalone Integrity");
  const failedSubfolderRequests = [];
  page.on('requestfailed', req => failedSubfolderRequests.push(req.url()));
  const academicSubPath = 'file://' + path.resolve(__dirname, '../academic/index.html');
  await page.goto(academicSubPath, { waitUntil: 'networkidle0' });
  assert(failedSubfolderRequests.length === 0, `academic/index.html loads with zero 404s/failed requests (Got: ${failedSubfolderRequests.length})`);

  // 6. TEST TOP HUD LANGUAGE SWITCHER ON V1
  console.log("\n[TEST SUITE 6] Top Command HUD Language Toggle Verification");
  await page.goto(v1Path, { waitUntil: 'networkidle0' });
  const frTitle = await page.title();
  await page.click('#lang-btn-hud');
  await new Promise(r => setTimeout(r, 200));
  const enTitle = await page.title();
  const hudBtnText = await page.evaluate(() => document.querySelector('#lang-btn-hud .lang-text').textContent.trim());
  assert(frTitle !== enTitle && enTitle.includes('Robotics & AI Engineering Portfolio'), `HUD language button toggles French to English ("${enTitle}")`);
  assert(hudBtnText === 'FR', `HUD button updates label to FR when in English mode`);

  // Toggle back
  await page.click('#lang-btn-hud');
  await new Promise(r => setTimeout(r, 200));
  const restoredFrTitle = await page.title();
  assert(restoredFrTitle === frTitle, `HUD button toggles back to French`);

  // 7. TEST WORKSPACE ASSET HYGIENE
  console.log("\n[TEST SUITE 7] Workspace Production Asset Hygiene");
  const activeMediaFiles = fs.readdirSync(mediaDir);
  const unoptimizedImages = activeMediaFiles.filter(f => f.endsWith('.jpg') || f.endsWith('.png'));
  assert(unoptimizedImages.length === 0, `Production assets/media/ contains 0 uncompressed JPG/PNG files (Got: ${unoptimizedImages.length})`);

  const originalsImagesDir = path.join(mediaDir, 'originals/images');
  const hasOriginalsImages = fs.existsSync(originalsImagesDir) && fs.readdirSync(originalsImagesDir).length > 0;
  assert(hasOriginalsImages, `Raw originals safely archived in assets/media/originals/images/`);

  // 8. TEST CROSS-NAVIGATION DOCK
  console.log("\n[TEST SUITE 8] Cross-Version Switcher Navigation");
  const switcherPresent = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('a[href*="academic.html"]'));
    return links.length > 0;
  });
  assert(switcherPresent, `index.html provides instant switcher link to Version 2 (Academic CV)`);

  await browser.close();

  // SUMMARY
  console.log("\n==========================================");
  console.log(`PORTFOLIO VERIFICATION RESULT: ${passed} PASSED / ${failed} FAILED`);
  console.log("==========================================");

  if (failed > 0) process.exit(1);
}

runTests().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
