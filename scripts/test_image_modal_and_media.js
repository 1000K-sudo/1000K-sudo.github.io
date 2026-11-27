const puppeteer = require('puppeteer');
const path = require('path');

async function testInteractions() {
  console.log("==========================================");
  console.log("RUNNING EXTENDED MEDIA & MODAL VERIFICATION");
  console.log("==========================================\n");

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  // 1. Test index.html image modal trigger
  const v1Path = 'file://' + path.resolve(__dirname, '../index.html');
  await page.goto(v1Path, { waitUntil: 'networkidle0' });

  console.log("Checking image modal trigger on Project 2 RL convergence curves...");
  // Click Project 3 inspect trigger
  const p3Trigger = await page.$('.image-modal-trigger[data-img-src*="rl_level0_metrics.webp"]');
  if (!p3Trigger) throw new Error("Could not find RL curves image-modal-trigger");
  await page.evaluate(() => document.querySelector('.image-modal-trigger[data-img-src*="rl_level0_metrics.webp"]').scrollIntoView({ block: 'center' }));
  await p3Trigger.click();
  await new Promise(r => setTimeout(r, 400));

  const modalImgState = await page.evaluate(() => {
    const modal = document.getElementById('video-modal');
    const img = document.getElementById('modal-image-display');
    const video = document.getElementById('modal-video-player');
    const title = document.getElementById('modal-video-title');
    const cs = window.getComputedStyle(modal);
    return {
      isOpen: modal.classList.contains('modal-open'),
      opacity: cs.opacity,
      pointerEvents: cs.pointerEvents,
      imgHidden: img.classList.contains('hidden'),
      imgSrc: img.getAttribute('src'),
      imgNaturalWidth: img.naturalWidth,
      videoHidden: video.classList.contains('hidden'),
      titleText: title ? title.textContent : null
    };
  });

  console.log("Modal state after image click:", modalImgState);
  if (!modalImgState.isOpen) throw new Error("Modal failed to open on image click!");
  if (modalImgState.opacity !== '1' || modalImgState.pointerEvents !== 'auto') {
    throw new Error(`Modal is visually invisible or unclickable! opacity=${modalImgState.opacity}, pointerEvents=${modalImgState.pointerEvents}`);
  }
  if (modalImgState.imgHidden) throw new Error("Image display is still hidden!");
  if (!modalImgState.videoHidden) throw new Error("Video player should be hidden for image modal!");
  if (!modalImgState.imgSrc.includes('rl_level0_metrics.webp')) throw new Error("Image src mismatch!");

  // Close modal via Escape
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 350));

  const modalClosedState = await page.evaluate(() => {
    const modal = document.getElementById('video-modal');
    const cs = window.getComputedStyle(modal);
    return !modal.classList.contains('modal-open') && cs.opacity === '0' && cs.pointerEvents === 'none';
  });
  if (!modalClosedState) throw new Error("Modal did not close properly on Escape!");
  console.log("✓ PASS: RL curves Image Modal opens and closes properly");

  // Verify Deep-Dive accordion CSS collapse & expand
  const ddBefore = await page.evaluate(() => {
    const dd = document.getElementById('deep-dive-kairos');
    return { cls: dd.className, display: window.getComputedStyle(dd).display };
  });
  if (ddBefore.display !== 'none') throw new Error(`Deep-dive panel should be hidden initially, got display=${ddBefore.display}`);
  await page.evaluate(() => document.querySelector('button[data-target="deep-dive-kairos"]').scrollIntoView({ block: 'center' }));
  await page.click('button[data-target="deep-dive-kairos"]');
  await new Promise(r => setTimeout(r, 200));
  const ddAfter = await page.evaluate(() => {
    const dd = document.getElementById('deep-dive-kairos');
    return { cls: dd.className, display: window.getComputedStyle(dd).display };
  });
  if (ddAfter.display !== 'block') throw new Error(`Deep-dive panel failed to expand, got display=${ddAfter.display}`);
  await page.click('button[data-target="deep-dive-kairos"]');
  console.log("✓ PASS: Deep-dive technical drawer collapses & expands cleanly");

  // Click Project 2 Force Curve trigger
  console.log("Checking image modal trigger on Project 2 force curve...");
  const forceCurveTrigger = await page.$('.image-modal-trigger[data-img-src*="figure_capteur_efforts_mallette_1900g_norme.webp"]');
  if (!forceCurveTrigger) throw new Error("Could not find force curve image-modal-trigger!");
  await forceCurveTrigger.click();
  await new Promise(r => setTimeout(r, 400));

  const forceModalState = await page.evaluate(() => {
    const modal = document.getElementById('video-modal');
    const img = document.getElementById('modal-image-display');
    return {
      isOpen: modal.classList.contains('modal-open'),
      imgSrc: img.getAttribute('src')
    };
  });
  console.log("Force curve modal state:", forceModalState);
  if (!forceModalState.isOpen || !forceModalState.imgSrc.includes('figure_capteur_efforts_mallette_1900g_norme.webp')) {
    throw new Error("Force curve image modal failed to open!");
  }
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 300));
  console.log("✓ PASS: Project 2 Force Curve Image Modal opens properly");

  // Capture screenshot of #projects
  const projectsElem = await page.$('#projects');
  if (projectsElem) {
    await projectsElem.screenshot({ path: '/tmp/verify_projects_section.png' });
    console.log("Captured screenshot of #projects to /tmp/verify_projects_section.png");
  }

  // 2. Test academic.html
  console.log("\nChecking academic.html...");
  const v2Path = 'file://' + path.resolve(__dirname, '../academic.html');
  await page.goto(v2Path, { waitUntil: 'networkidle0' });

  // Test Paper 1 DRL Eval video trigger
  const kairosRlTrigger = await page.$('button[data-video-mp4*="eval_kairos_rl.mp4"]');
  if (!kairosRlTrigger) throw new Error("Could not find DRL Eval Gazebo button in academic.html!");
  await kairosRlTrigger.click();
  await new Promise(r => setTimeout(r, 400));

  const academicModalState = await page.evaluate(() => {
    const modal = document.getElementById('video-modal');
    const player = document.getElementById('academic-video-player');
    const sources = Array.from(player.querySelectorAll('source')).map(s => s.src);
    return {
      isOpen: modal.classList.contains('open'),
      sources: sources
    };
  });
  console.log("Academic video modal state:", academicModalState);
  if (!academicModalState.isOpen) throw new Error("Academic video modal failed to open!");
  if (!academicModalState.sources.some(s => s.includes('eval_kairos_rl.mp4'))) {
    throw new Error("Academic video player sources do not contain eval_kairos_rl.mp4!");
  }
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 300));
  console.log("✓ PASS: Academic Paper 1 eval_kairos_rl video trigger works properly");

  // Verify Paper 2 does NOT have eval_kairos_rl
  const paper2HasKairos = await page.evaluate(() => {
    const papers = document.querySelectorAll('article.pub-card');
    if (papers.length < 2) return false;
    const p2 = papers[1];
    return !!p2.querySelector('button[data-video-mp4*="eval_kairos_rl.mp4"]');
  });
  if (paper2HasKairos) throw new Error("Paper 2 still incorrectly contains eval_kairos_rl button!");
  console.log("✓ PASS: Paper 2 no longer contains misplaced eval_kairos_rl video button");

  // Verify Paper 3 no longer shows the mismatched GUI screenshot
  const paper3HasGui = await page.evaluate(() => {
    const papers = document.querySelectorAll('article.pub-card');
    if (papers.length < 3) return true;
    return !!papers[2].querySelector('img[src*="ur3e_gui.webp"]');
  });
  if (paper3HasGui) throw new Error("Paper 3 still shows the mismatched ur3e_gui.webp!");
  console.log("✓ PASS: Paper 3 no longer embeds the mismatched UR3e GUI screenshot");

  // Test Paper 2 & Paper 3 Image Lightbox triggers in academic.html
  const academicImgTrigger = await page.$('.image-trigger[data-img-src*="figure_capteur_efforts_mallette_1900g_norme.webp"]');
  if (!academicImgTrigger) throw new Error("Could not find image-trigger on Paper 2 force curve in academic.html!");
  await academicImgTrigger.click();
  await new Promise(r => setTimeout(r, 350));
  const academicImgModalState = await page.evaluate(() => {
    const m = document.getElementById('video-modal');
    const img = document.getElementById('academic-image-display');
    const cs = window.getComputedStyle(m);
    return {
      isOpen: m.classList.contains('open'),
      opacity: cs.opacity,
      pointerEvents: cs.pointerEvents,
      imgHidden: img.classList.contains('hidden'),
      src: img.getAttribute('src')
    };
  });
  if (!academicImgModalState.isOpen || academicImgModalState.opacity !== '1' || academicImgModalState.imgHidden) {
    throw new Error(`Academic image lightbox failed: ${JSON.stringify(academicImgModalState)}`);
  }
  await page.keyboard.press('Escape');
  await new Promise(r => setTimeout(r, 200));
  console.log("✓ PASS: Academic Paper 2 image lightbox opens & renders visibly");

  // Capture screenshot of #papers
  const papersElem = await page.$('#papers');
  if (papersElem) {
    await papersElem.screenshot({ path: '/tmp/verify_papers_section.png' });
    console.log("Captured screenshot of #papers to /tmp/verify_papers_section.png");
  }

  // 3. Test academic/index.html
  console.log("\nChecking academic/index.html...");
  const v3Path = 'file://' + path.resolve(__dirname, '../academic/index.html');
  await page.goto(v3Path, { waitUntil: 'networkidle0' });

  await page.evaluate(() => {
    const el = document.querySelector('.image-trigger[data-img-src*="rl_level0_metrics.webp"] img');
    if (el) el.scrollIntoView({ block: 'center' });
  });
  await new Promise(r => setTimeout(r, 600));
  const subHasRl = await page.evaluate(() => {
    const img = document.querySelector('.image-trigger[data-img-src*="rl_level0_metrics.webp"] img');
    return !!img && img.complete && img.naturalWidth > 0;
  });
  if (!subHasRl) throw new Error("academic/index.html RL curve image failed to load!");
  console.log("✓ PASS: academic/index.html RL curve preview loaded with naturalWidth > 0");

  await browser.close();

  if (consoleErrors.length > 0) {
    console.error("Console errors encountered:", consoleErrors);
    throw new Error("Console errors occurred!");
  }

  console.log("\n==========================================");
  console.log("ALL EXTENDED CHECKS PASSED WITH 0 ERRORS!");
  console.log("==========================================");
}

testInteractions().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
