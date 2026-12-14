# Valuation Studio — Investment Valuation (4th Ed.) Study Companion

A phone-first, offline-capable progressive web app (PWA) for studying Aswath Damodaran’s *Investment Valuation* (4th edition, Wiley, ISBN 978-1-394-25460-6) alongside his NYU Stern Spring 2025 MBA Valuation lectures from `damodaran-investment-valuation-schedule.xlsx`.

Zero login, zero API key, zero backend server required after deployment. All 17 weeks, 34 chapters, original lessons, worked cases, 45 interactive exercises (71 steps), deterministic diagnostics, spaced-retrieval review queue, and the running company DCF/multiples/memo model run locally on your device.

---

## Quick Run (Local)

Requirements: Node.js 22+ and npm 10+.

```bash
cd valuation-studio
npm install
npm run build
npm run preview
```

Open **http://127.0.0.1:4173** in your browser.

---

## Testing & Audits

```bash
# Typecheck + production static build
npm run build

# Unit tests (schedule, grading, g >= WACC guards, review intervals, model reconciliation, backup round trip, curriculum invariants)
npm test

# Workbook-to-curriculum fidelity audit (all 7 phases, 17 weeks, 34 chapters, 32 lectures, 15 resources, 218 pomodoros)
npm run audit:curriculum

# Full 6-journey Playwright Chrome E2E verification (375px, 390px, keyboard-height, enlarged text, offline SW relaunch, desktop 1366px)
npm run test:e2e

# Re-extract workbookData.json if you edit source/damodaran-investment-valuation-schedule.xlsx
npm run import:workbook
```

---

## Getting an HTTPS Link for Your Phone (Static Hosting)

Because `dist/` is a self-contained static PWA with relative asset paths (`base: './'`), you can publish `dist/` to any static HTTPS host in under a minute:

### Option A: Cloudflare Pages (fastest drag-and-drop or CLI)
```bash
npx wrangler pages deploy dist --project-name valuation-studio
```

### Option B: Vercel
```bash
npx vercel --prod dist
```

### Option C: GitHub Pages
1. Push this directory to a GitHub repository.
2. Enable **Settings → Pages → GitHub Actions** (or upload `dist/` to `gh-pages`).
3. Open the resulting `https://<username>.github.io/<repo>/` URL on your phone.

---

## Installing & Using Offline on the Subway

1. Open your HTTPS link on iOS Safari (or Android Chrome) while online.
2. On the **Study** tab, tap **Save Course for Offline** and wait until the badge reads **OFFLINE READY** (with file count confirmed).
3. Install to your Home Screen:
   - **iOS Safari:** Share icon → **Add to Home Screen** → **Add**.
   - **Android Chrome:** Menu (`⋮`) → **Install app** / **Add to Home screen**.
4. What works offline: all 34 chapter briefings & lessons, worked cases, exercises, diagnostics, hints, solutions, lecture prep/follow-up prompts, Review queue, Running Company Model, CSV exports, and autosaved drafts.
5. What requires signal: YouTube lecture videos and external NYU Stern spreadsheet/dataset links.

---

## Moving Progress Between Phone & Desktop

All study progress, drafts, review intervals, notes, and company models live locally in browser storage (`schemaVersion: 1`). Go to **Review → Backup & Device Transfer** to **Export Backup JSON** and **Import Backup File** (validated strictly before writing; invalid files never overwrite existing data).
