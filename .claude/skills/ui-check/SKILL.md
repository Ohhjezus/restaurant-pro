---
name: ui-check
description: Build Restaurant Pro and check every changed page on iPhone and desktop widths before reporting front-end work as done.
---

# UI check for Restaurant Pro

Run from the repo root after any front-end change.

1. Build: `cd apps/web && npm run build` (must pass).
2. Serve the static export: `bash scripts/qa/srv.sh` (serves `apps/web/out` on http://localhost:4173).
3. Screenshots of each page you touched, phone and desktop, both themes if relevant:
   `node scripts/qa/shot.mjs /pink-salmon/ 390 light /tmp/ps-390.png`
   `node scripts/qa/shot.mjs /pink-salmon/ 1440 light /tmp/ps-1440.png`
   Add CSS selectors at the end to capture one section only.
4. Layout audit (overflow, console errors, broken images, contrast, small tap targets):
   `ROUTES=/pink-salmon/,/pink-salmon/menu/ WIDTHS=390,1440 node scripts/qa/audit.mjs`
5. Pink Salmon functional checks: `node scripts/qa/pfun.mjs`; booking form: `node scripts/qa/form.mjs`; leftover English in translations: `node scripts/qa/i18n.mjs`.
6. Open the screenshots with Read and compare with the previous look. If the change looks worse, fix it or revert it before reporting.

Notes
- Playwright is imported from `/home/claude/.npm-global/lib/node_modules/playwright`. Install it there if missing: `npm i -g playwright && npx playwright install chromium`.
- Unsplash is blocked in the sandbox; the scripts swap those images for placeholders, so a grey photo there is not a bug.
