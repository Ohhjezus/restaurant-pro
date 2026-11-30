# Restaurant Pro — notes for Claude

- Owner: Si Thu (Burma Digital). He does not write code; Claude builds, tests and ships. Explain progress in Burmese.
- Product: multi-restaurant AI system. Demo tenant is the fictional "Sunset Kitchen Jomtien". Never present demo content (reviews, numbers) as real.
- apps/web: Next.js 15 App Router, Tailwind v4, TypeScript, `output: "export"` (static). Dynamic features call apps/api. Keep it static-exportable.
- Design tokens live in `apps/web/src/app/globals.css` (@theme): sea / sun / sand / ink / leaf. Fonts: Fraunces (display) + Inter (body), loaded via Google Fonts link in layout.
- Restaurant data: `apps/web/src/data/restaurant.ts` until the D1 database exists (week 2).
- Before pushing: `npm run build` must pass; check desktop and mobile screenshots.
- Free tiers only unless Si Thu approves a cost.
