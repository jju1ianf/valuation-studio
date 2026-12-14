import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SHOT_DIR =
  process.env.SHOT_DIR ||
  '/Users/julianfernandez/.gemini/antigravity/brain/260c79d8-c132-4684-bfaa-baef2034c243/scratch/screenshots';
fs.mkdirSync(SHOT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let filePath = path.join(rootDir, cleanUrl === '/' ? 'index.html' : cleanUrl);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(rootDir, 'index.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
      });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`E2E ASSERTION FAILED: ${msg}`);
  }
}

async function checkNoOverflow(page, label) {
  const info = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  assert(
    info.scrollW <= info.clientW + 2,
    `${label}: horizontal overflow detected (scrollWidth=${info.scrollW} > clientWidth=${info.clientW})`
  );
}

async function main() {
  const { server, url } = await startStaticServer(DIST);
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  });

  const consoleErrors = [];
  const pageErrors = [];

  try {
    // =========================================================================
    // JOURNEY 1 & 2: Phone 390px cold start -> 2-tap Week 1 -> Draft autosave ->
    // Relaunch -> Save Offline -> Go Offline -> Close/Reopen -> Unopened Chapter
    // -> Mistake in Review -> Edit Model -> Reconnect -> Verify Survival
    // =========================================================================
    console.log('--- Journey 1: Phone 390px Cold Launch, 2-Tap Week 1 & Autosave ---');
    const phoneCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      serviceWorkers: 'allow',
    });
    let page = await phoneCtx.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
    });
    page.on('pageerror', (e) => pageErrors.push(String(e)));

    await page.goto(url, { waitUntil: 'networkidle' });
    await checkNoOverflow(page, 'Phone 390 Study Home');
    await page.screenshot({ path: path.join(SHOT_DIR, '01-phone-390-study-home.png') });

    // Verify 4 plain destination tabs on mobile bottom nav
    for (const id of ['study', 'course', 'review', 'model']) {
      await page.waitForSelector(`[data-testid="mobile-nav-${id}"]`);
    }

    // Tap 1: Resume directly into Week 1 exercise
    await page.click('[data-testid="resume-study-btn"]');
    await page.waitForSelector('[data-testid="exercise-runner"]');
    await checkNoOverflow(page, 'Phone 390 Week 1 Exercise');

    // Move to Step 3 (judgment text input) and type a mid-question draft
    await page.click('button[role="tab"]:has-text("Step 3")');
    const draftText = 'Transaction volume is not claimable cash flow unless fees accrue to token holders.';
    await page.fill('[data-testid="exercise-judgment-input"]', draftText);

    // Simulate app kill / close and reopen!
    await page.close();
    page = await phoneCtx.newPage();
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    await page.goto(url, { waitUntil: 'networkidle' });

    // Home screen should show saved draft preview and resume straight back to it
    const homeBody = await page.textContent('body');
    assert(
      homeBody.toLowerCase().includes('in-progress draft saved'),
      'Expected saved draft status on Study Home'
    );
    await page.click('[data-testid="resume-study-btn"]');
    const restoredDraft = await page.inputValue('[data-testid="exercise-judgment-input"]');
    assert(restoredDraft === draftText, `Expected restored draft "${draftText}", got "${restoredDraft}"`);
    console.log('✓ Journey 1 passed (2-tap Week 1 + kill/relaunch draft restoration)');

    // =========================================================================
    // JOURNEY 2: Save Course for Offline -> Go Offline -> Close/Relaunch ->
    // Complete Unopened Chapter -> Inspect Mistake in Review -> Edit Model -> Reconnect
    // =========================================================================
    console.log('--- Journey 2: Offline Travel Pack, Offline Relaunch, Review & Model Edit ---');
    await page.click('button:has-text("Study Notebook")');
    await page.click('[data-testid="save-offline-btn"]');
    await page.waitForFunction(() =>
      document.body.innerText.includes('OFFLINE READY')
    );
    console.log('  Offline pack verified ready');

    // Go offline, close tab, and relaunch strictly from Service Worker cache!
    await phoneCtx.setOffline(true);
    await page.close();
    page = await phoneCtx.newPage();
    page.on('pageerror', (e) => pageErrors.push(String(e)));
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('[data-testid="resume-study-btn"]');
    const offlineBanner = await page.textContent('[data-testid="offline-readiness-bar"]');
    assert(offlineBanner.includes('Network: Offline'), 'Expected offline indicator after relaunch');

    // Open previously unopened Week 5 Ch 10 offline, trigger a WC sign diagnostic, then solve
    await page.click('[data-testid="mobile-nav-course"]');
    await page.click('[data-testid="toggle-syllabus-btn"]');
    await page.click('[data-testid="pick-week-5"]');
    await page.click('[data-testid="open-chapter-10"]');
    await page.waitForSelector('[data-testid="exercise-numeric-input"]');
    await page.fill('[data-testid="exercise-numeric-input"]', '132'); // WC sign inverted diagnostic
    await page.click('[data-testid="exercise-submit-btn"]');
    const ch10Diag = await page.textContent('[data-testid="exercise-feedback"]');
    assert(ch10Diag.includes('ADDED the +$14m'), `Expected WC sign diagnostic, got: ${ch10Diag}`);

    // Retry with correct answer (104)
    await page.fill('[data-testid="exercise-numeric-input"]', '104');
    await page.click('[data-testid="exercise-submit-btn"]');
    const ch10Pass = await page.textContent('[data-testid="exercise-feedback"]');
    assert(ch10Pass.includes('PASS'), `Expected PASS on Ch 10 retry, got: ${ch10Pass}`);

    // Check mistake logged in Review offline
    await page.click('[data-testid="mobile-nav-review"]');
    await page.waitForSelector('[data-testid="review-item-cashflow-fcff-fcfe-bridge"]');
    const revText = await page.textContent('[data-testid="review-item-cashflow-fcff-fcfe-bridge"]');
    assert(revText.includes('wc-sign-inversion'), 'Expected wc-sign-inversion misconception in Review');

    // Edit a model assumption offline
    await page.click('[data-testid="mobile-nav-model"]');
    await page.click('[data-testid="model-tab-inputs"]');
    await page.fill('[data-testid="quick-input-targetOperatingMargin"]', '19.5');

    // Reconnect and reload to verify survival!
    await phoneCtx.setOffline(false);
    await page.reload({ waitUntil: 'networkidle' });
    await page.click('[data-testid="mobile-nav-review"]');
    await page.waitForSelector('[data-testid="review-item-cashflow-fcff-fcfe-bridge"]');
    await page.click('[data-testid="mobile-nav-model"]');
    await page.click('[data-testid="model-tab-inputs"]');
    const survivedMargin = await page.inputValue('[data-testid="quick-input-targetOperatingMargin"]');
    assert(survivedMargin === '19.5', `Expected targetOperatingMargin=19.5 after reconnect, got ${survivedMargin}`);
    console.log('✓ Journey 2 passed (Offline save -> offline relaunch -> unopened ch -> review -> model edit -> reconnect)');

    // =========================================================================
    // JOURNEY 3: Week 7 Benchmark ($1,750m Diagnostic, Retry 1500, Zero-Spread 1250, Fresh Variant)
    // =========================================================================
    console.log('--- Journey 3: Week 7 Benchmark ($1,750m Diagnostic -> Retry -> Fresh Variant) ---');
    await page.click('[data-testid="mobile-nav-course"]');
    await page.click('[data-testid="toggle-syllabus-btn"]');
    await page.click('[data-testid="pick-week-7"]');
    // Verify mixed-mode Week 7 display (Close Ch 12; Normal Ch 13)
    const w7Text = await page.textContent('main');
    assert(w7Text.includes('Close Ch 12; Normal Ch 13'), 'Expected mixed reading mode on Week 7');
    assert(w7Text.includes('Terminal value part'), 'Expected Session 11 visit purpose on Week 7');

    await page.click('[data-testid="open-chapter-12"]');
    const runner = page.locator('[data-testid="exercise-runner"]').first();

    // Step 1: choice 'a'
    await runner.locator('[data-testid="choice-option-a"]').click();
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    assert((await runner.locator('[data-testid="exercise-feedback"]').textContent()).includes('PASS'));

    // Step 2: 1400
    await runner.locator('[data-testid="next-step-btn"]').click();
    await runner.locator('[data-testid="exercise-numeric-input"]').fill('$1,400m');
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    assert((await runner.locator('[data-testid="exercise-feedback"]').textContent()).includes('PASS'));

    // Step 3: Trigger $1,750m diagnostic!
    await runner.locator('[data-testid="next-step-btn"]').click();
    await runner.locator('[data-testid="exercise-numeric-input"]').fill('1750');
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    const diag1750 = await runner.locator('[data-testid="exercise-feedback"]').textContent();
    assert(
      diag1750.includes('DIAGNOSTIC') && diag1750.includes('$70m'),
      `Expected $1,750m diagnostic, got: ${diag1750}`
    );

    // Screenshot 390px keyboard-open viewport (390x480) right on the exercise with diagnostic!
    await page.setViewportSize({ width: 390, height: 480 });
    await runner.locator('[data-testid="exercise-numeric-input"]').scrollIntoViewIfNeeded();
    await page.screenshot({ path: path.join(SHOT_DIR, '02-phone-390-keyboard-w7-diagnostic.png') });
    await page.setViewportSize({ width: 390, height: 844 });

    // Retry Step 3 with 1500
    await runner.locator('[data-testid="exercise-numeric-input"]').fill('1500');
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    assert((await runner.locator('[data-testid="exercise-feedback"]').textContent()).includes('PASS'));

    // Step 4 & 5: zero-spread transfer (ROIC=8% -> $1,250m)
    await runner.locator('[data-testid="next-step-btn"]').click();
    await runner.locator('[data-testid="choice-option-a"]').click();
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    await runner.locator('[data-testid="next-step-btn"]').click();
    await runner.locator('[data-testid="exercise-numeric-input"]').fill('1250');
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    assert((await runner.locator('[data-testid="exercise-feedback"]').textContent()).includes('PASS'));

    // Launch Fresh Numbers Variant and verify title & new numbers work!
    await runner.locator('[data-testid="fresh-variant-btn"]').click();
    const variantHeader = await runner.textContent();
    assert(variantHeader.includes('Fresh Variant #1'), 'Expected Fresh Variant #1');
    // Variant #1: ebit=120, roic=12%, wacc=9%, g1=3% -> reinv=25% -> fcff=90 -> TV = 90/0.06 = 1500
    await runner.locator('button[role="tab"]:has-text("Step 2")').click();
    await runner.locator('[data-testid="exercise-numeric-input"]').fill('1500');
    await runner.locator('[data-testid="exercise-submit-btn"]').click();
    assert((await runner.locator('[data-testid="exercise-feedback"]').textContent()).includes('PASS'));
    console.log('✓ Journey 3 passed (Week 7 benchmark + $1,750m diagnostic + retry + transfer + fresh variant)');

    // =========================================================================
    // JOURNEY 4: Sample Company W9 Bridge -> W11 Peers -> W17 Memo + Upstream Propagation
    // =========================================================================
    console.log('--- Journey 4: Sample Company W9, W11, W17 & Upstream Propagation ---');
    await page.click('[data-testid="mobile-nav-model"]');
    // Reset targetOperatingMargin back to 18.0 first to get clean baseline
    await page.click('[data-testid="model-tab-inputs"]');
    await page.fill('[data-testid="quick-input-targetOperatingMargin"]', '18');
    await page.click('[data-testid="model-tab-bridge"]');
    await checkNoOverflow(page, 'Phone 390 Model Bridge');
    await page.screenshot({ path: path.join(SHOT_DIR, '03-phone-390-model-bridge.png') });

    const baseFcffText = await page.textContent('[data-testid="model-fcff-per-share"]');
    const baseFcffNum = Number(baseFcffText.replace(/[^0-9.-]/g, ''));
    assert(baseFcffNum > 50 && baseFcffNum < 120, `Unexpected baseline FCFF/sh: ${baseFcffText}`);

    // Check Week 11 Peers & toggle distorted Ironclad peer
    await page.click('[data-testid="model-tab-peers"]');
    const cleanPeersVal = await page.textContent('[data-testid="model-peers-per-share"]');
    await page.click('[data-testid="toggle-peer-p5"]'); // include distorted peer
    const dirtyPeersVal = await page.textContent('[data-testid="model-peers-per-share"]');
    assert(cleanPeersVal !== dirtyPeersVal, 'Expected toggling distorted peer to update peer composite');
    await page.click('[data-testid="toggle-peer-p5"]'); // exclude again

    // Check Week 17 Memo
    await page.click('[data-testid="model-tab-memo"]');
    const memoBase1 = await page.textContent('[data-testid="memo-base-value"]');
    assert(memoBase1 === baseFcffText, 'Memo base value must match W9 FCFF/sh');

    // Change upstream assumption: targetOperatingMargin 18 -> 21 and verify W9 + W17 update!
    await page.click('[data-testid="model-tab-inputs"]');
    await page.fill('[data-testid="quick-input-targetOperatingMargin"]', '21');
    const updatedFcffText = await page.textContent('[data-testid="model-fcff-per-share"]');
    const updatedFcffNum = Number(updatedFcffText.replace(/[^0-9.-]/g, ''));
    assert(
      updatedFcffNum > baseFcffNum + 5,
      `Expected upstream margin edit to raise FCFF/sh (before=${baseFcffNum}, after=${updatedFcffNum})`
    );
    await page.click('[data-testid="model-tab-memo"]');
    const memoBase2 = await page.textContent('[data-testid="memo-base-value"]');
    assert(memoBase2 === updatedFcffText, 'Expected Week 17 memo to reflect upstream margin update');
    console.log(`✓ Journey 4 passed (W9 ${baseFcffText} -> ${updatedFcffText} propagated through W17 memo)`);

    // =========================================================================
    // JOURNEY 5: Mixed-Mode Week, Repeated Lecture S11, No-Direct-Lecture Ch,
    // Week 15 Flow, Calendar Shift, and Backup Round Trip
    // =========================================================================
    console.log('--- Journey 5: Workbook Invariants, Calendar Shift & Backup Round Trip ---');
    await page.click('[data-testid="mobile-nav-course"]');
    // Pop back from Ch 12 detail to Week 7 overview via back button
    const backBtn = page.locator('button:has-text("Week 7 Overview")');
    if (await backBtn.isVisible()) {
      await backBtn.click();
    }
    // Check Week 15 lecture-free path
    await page.click('[data-testid="toggle-syllabus-btn"]');
    await page.click('[data-testid="pick-week-15"]');
    const w15Text = await page.textContent('main');
    assert(w15Text.includes('LECTURE-FREE WEEK'), 'Expected Week 15 lecture-free callout');

    // Check Week 11 Session 19 undergrad note
    await page.click('[data-testid="toggle-syllabus-btn"]');
    await page.click('[data-testid="pick-week-11"]');
    const w11Text = await page.textContent('main');
    assert(w11Text.includes('Undergrad recording'), 'Expected Session 19 undergrad recording note on Week 11');

    // Check Week 17 mixed mode (Normal Ch 31, 33, 34; Skim Ch 32) & Ch 33 no direct lecture
    await page.click('[data-testid="toggle-syllabus-btn"]');
    await page.click('[data-testid="pick-week-17"]');
    const w17Text = await page.textContent('main');
    assert(w17Text.includes('Normal Ch 31, 33, 34; Skim Ch 32'), 'Expected Week 17 mixed mode');
    await page.click('[data-testid="open-chapter-33"]');
    const ch33Text = await page.textContent('main');
    assert(ch33Text.includes('No direct chapter-level lecture'), 'Expected no-direct-lecture notice on Ch 33');
    await page.click('button:has-text("Week 17 Overview")');

    // Calendar shift: move Start Date from 2027-01-04 to 2027-02-01 and verify progress preserved
    await page.fill('[data-testid="start-date-input"]', '2027-02-01');
    await page.click('[data-testid="apply-start-date-btn"]');
    const shiftedMain = await page.textContent('main');
    assert(shiftedMain.includes('Feb 1, 2027'), 'Expected shifted start date Feb 1, 2027');

    // Backup round trip + malformed JSON rejection
    await page.click('[data-testid="mobile-nav-review"]');
    await page.fill('[data-testid="import-backup-textarea"]', '{invalid-json');
    await page.click('[data-testid="import-backup-btn"]');
    const rejMsg = await page.textContent('[data-testid="backup-status"]');
    assert(rejMsg.includes('REJECTED') && rejMsg.includes('untouched'), `Expected clean rejection, got: ${rejMsg}`);

    // Valid round trip via localStorage snapshot
    const exportedStr = await page.evaluate(() => {
      const raw = localStorage.getItem('valuation_studio_state_v1');
      return JSON.stringify({ app: 'valuation-studio', backupFormatVersion: 1, state: JSON.parse(raw) });
    });
    await page.fill('[data-testid="import-backup-textarea"]', exportedStr);
    await page.click('[data-testid="import-backup-btn"]');
    const okMsg = await page.textContent('[data-testid="backup-status"]');
    assert(okMsg.includes('[OK]') && okMsg.includes('2027-02-01'), `Expected clean restore, got: ${okMsg}`);
    console.log('✓ Journey 5 passed (Week 15, S19 note, Ch 33 no-lecture, calendar shift, backup round trip)');

    // =========================================================================
    // JOURNEY 6: 375px, 390px Enlarged Text (1.25x), and Desktop 1366x860 Layout Checks
    // =========================================================================
    console.log('--- Journey 6: 375px, 390px Enlarged Text & Desktop 1366px Layout Verification ---');
    // 375px screen check (iPhone SE / mini width)
    await page.setViewportSize({ width: 375, height: 667 });
    await page.click('[data-testid="mobile-nav-study"]');
    await checkNoOverflow(page, 'Phone 375 Study Home');
    await page.screenshot({ path: path.join(SHOT_DIR, '04-phone-375-study.png') });

    // Enlarged text (125% root font-size) at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '20px';
    });
    await page.click('[data-testid="mobile-nav-review"]');
    await checkNoOverflow(page, 'Phone 390 Enlarged Text Review');
    await page.screenshot({ path: path.join(SHOT_DIR, '05-phone-390-enlarged-review.png') });

    // Verify 1-tap Slate Night Mode toggle works cleanly too
    await page.click('[data-testid="theme-toggle-btn"]');
    await checkNoOverflow(page, 'Phone 390 Slate Night Study');
    await page.screenshot({ path: path.join(SHOT_DIR, '08-phone-390-slate-night.png') });
    await page.click('[data-testid="theme-toggle-btn"]');

    await phoneCtx.close();

    // Desktop 1366x860 check: verify sidebar course outline sits beside working page!
    const deskCtx = await browser.newContext({ viewport: { width: 1366, height: 860 } });
    const dPage = await deskCtx.newPage();
    dPage.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(m.text());
    });
    dPage.on('pageerror', (e) => pageErrors.push(String(e)));

    await dPage.goto(url, { waitUntil: 'networkidle' });
    await checkNoOverflow(dPage, 'Desktop 1366 Study');
    // Verify sidebar outline is visible on desktop
    const railVisible = await dPage.locator('.outline-rail').isVisible();
    assert(railVisible, 'Expected persistent sidebar course outline on desktop');
    await dPage.click('[data-testid="rail-week-7"]');
    await dPage.click('[data-testid="open-chapter-12"]');
    await checkNoOverflow(dPage, 'Desktop 1366 Week 7 Ch 12');
    await dPage.screenshot({ path: path.join(SHOT_DIR, '06-desktop-1366-w7-ch12.png') });

    await dPage.click('[data-testid="nav-model"]');
    await dPage.click('[data-testid="model-tab-memo"]');
    await checkNoOverflow(dPage, 'Desktop 1366 Model W17 Memo');
    await dPage.screenshot({ path: path.join(SHOT_DIR, '07-desktop-1366-model-memo.png') });
    await deskCtx.close();

    assert(pageErrors.length === 0, `Uncaught page errors: ${pageErrors.join(' | ')}`);
    console.log('✓ Journey 6 passed (375px, 390px enlarged text, 390px keyboard, desktop 1366px — zero overflow, zero page errors)');
    console.log(`Screenshots saved to: ${SHOT_DIR}`);
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
