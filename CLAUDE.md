# Restaurant Pro — notes for Claude

- Owner: Si Thu (Burma Digital). He does not write code; Claude builds, tests and ships. Explain progress in Burmese.
- Product: multi-restaurant AI system. Demo tenant is the fictional "Sunset Kitchen Jomtien". Never present demo content (reviews, numbers) as real.
- apps/web: Next.js 15 App Router, Tailwind v4, TypeScript, `output: "export"` (static). Dynamic features call apps/api. Keep it static-exportable.
- Design tokens live in `apps/web/src/app/globals.css` (@theme): sea / sun / sand / ink / leaf. Fonts: Fraunces (display) + Inter (body), loaded via Google Fonts link in layout.
- Restaurant data + photo URLs: `apps/web/src/data/restaurant.ts`, shared by the site and the API worker (`apps/web/worker/index.ts`: /api/chat, /api/order, /api/order/cancel [free until 30 min before booking], /api/info, /api/health; Workers AI + KV BOOKINGS). Cart/orders state: `CartProvider` (localStorage). Payment is a labelled demo until a real provider is connected..
- Before pushing: `npm run build` must pass; check desktop and mobile screenshots.
- Free tiers only unless Si Thu approves a cost.
- Fix workflow (Si Thu's rule): when he reports a problem, don't fix it right away. Add it to `FIXES.md`, and once about 10 items have piled up, ask him whether to fix them all in one go.
