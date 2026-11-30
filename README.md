# Restaurant Pro

AI-powered restaurant website with a 24/7 booking assistant (web chat, Telegram, LINE) and an owner dashboard. Built with Next.js and Cloudflare by **Burma Digital**.

> Demo restaurant: **Sunset Kitchen Jomtien** (fictional).

## Structure

```
restaurant-pro/
├── apps/web/        Next.js site + owner dashboard (static export → Cloudflare)
├── apps/api/        Cloudflare Worker: AI assistant, bookings, Telegram, LINE   (week 2)
├── packages/shared/ Shared types and restaurant config                         (week 2)
├── db/              Cloudflare D1 schema                                       (week 2)
└── docs/            Plan and handoff notes
```

## Roadmap

| Week | Scope | Status |
|---|---|---|
| 1 | Design system, Home / Menu / Contact pages | 🟡 Home done |
| 2 | Booking page, AI chat, D1 database | ⬜ |
| 3 | Owner dashboard (bookings, menu editor, hours) | ⬜ |
| 4 | Telegram + LINE channels | ⬜ |
| 5 | EN / TH / 中文 / RU, SEO, testing | ⬜ |

## Run locally

```bash
cd apps/web
npm install
npm run dev     # http://localhost:3000
npm run build   # static export in apps/web/out
```

## Deploy (Cloudflare Workers Builds)

Connect this repo in Cloudflare → Workers & Pages → Create → Import a repository:

- Root directory: `apps/web`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` deploys automatically.
