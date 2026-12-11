# Pink Salmon Beachhouse — redesign plan

## 1. Architecture (no breaking changes)

- `src/data/brands.ts` holds one `Brand` record per restaurant. Each record has:
  - name, logo and base path
  - nav links
  - location and map query
  - contact fields (`null` = to be confirmed)
  - chat greeting and starter questions
  - value strip
  - footer note
- `BrandProvider` (client) picks the brand from the URL (`/pink-salmon/*`). It sets `<html data-brand="pink-salmon">`.
- An inline head script sets the same attribute before first paint, so there is no colour flash.
- Shared components read the brand: `SiteHeader`, `SiteFooter`, `ChatWidget`, `VisitBlock`, `HomeView`.
- The Sunset Kitchen demo is unchanged: it is the default brand.
- Page bodies move into reusable views (`MenuView`, `BookView`). This lets `/pink-salmon/menu/` and `/pink-salmon/book/` reuse them.
- Worker: `/api/chat` accepts `brand`. `"pink-salmon"` switches to a Pink Salmon system prompt:
  - no unconfirmed facts
  - menu described as a sample
  - bookings are *requests* that staff confirm

  The booking validation and storage code is unchanged.

## 2. Pages

| Route | Content |
|---|---|
| `/pink-salmon/` | Hero (photo + logo) → value strip → signature dishes (sample) → story → spaces → events → reservation window → visit |
| `/pink-salmon/menu/` | `MenuView` with a sample-menu notice and Pink Salmon photos |
| `/pink-salmon/book/` | `BookView`: their lounge photo, booking via the assistant, no unconfirmed rules |

## 3. Design system — Pink Salmon

Palette taken from the logo (charcoal script, coral salmon mark) and their photos (twilight sea, cream cushions, teak).

| Role | Token | Light | Dark | Contrast |
|---|---|---|---|---|
| Primary / CTA | `sun-500` | `#b8452f` (deep coral) | same | white text 5.3 : 1 |
| CTA hover | `sun-600` | `#a33d2c` | same | 6.4 : 1 |
| Accent on dark and photos | `sun-300` | `#f6a796` (soft coral) | same | 7.5 : 1 on deep blue |
| Accent text on page | `accent-text` | `#b04232` | `#f6a796` | 5.4 : 1 / 7.5 : 1 |
| Secondary (deep evening) | `sea-950` | `#1b2c33` | — | footer, panels |
| Secondary 2 | `sea-900` | `#2a4a55` | `#3f7380` | buttons 9.5 / 5.3 : 1 |
| Secondary hover | `sea-800` | `#355a66` | `#4a8492` | — |
| Background | `sand-50` | `#fbf7f2` (cushion cream) | `#121b1f` | — |
| Soft surface | `sand-100` | `#f4ece2` | `#1c2a30` | — |
| Border | `sand-200` | `#e8dccd` | `#2c3d44` | — |
| Card | `card` | `#ffffff` | `#172328` | — |
| Heading / body | `ink-900` | `#2e2a2b` (logo charcoal) | `#f3ece4` | 13.3 / 14.9 : 1 |
| Muted text | `ink-600` | `#6b6462` | `#b3aaa3` | 5.4 / 7.7 : 1 |
| Success | `leaf-600` | `#2f7a45` | — | — |
| Warning | — | `#b7791f` | — | — |
| Error | — | `#b42318` | — | — |

**Typography**
- Fraunces is kept for headings. Its soft, optical-size serif pairs with the hand-drawn logo.
- Inter is kept for body text.
- Keeping both avoids an extra font download.

| Element | Size |
|---|---|
| Hero | logo image |
| h2 | 36 / 48 / 60 px |
| h3 | 20–24 px |
| Body | 16–18 px, line-height 1.6 |
| Small | 14 px |
| Eyebrow | 12 / 14 px, 0.2em spacing, `accent-text` colour |

**Spacing**
- Tailwind 4 px scale.
- Sections `py-20` (phone) / `py-24` (desktop).
- Container `max-w-6xl` (1152 px), side padding 20 px.

**Radius**
- Pills for buttons and chips.
- `rounded-3xl` for cards.
- `rounded-[2rem]` for large panels.

**Shadows**
- `shadow-sm` on cards at rest, `shadow-xl` on hover.
- `shadow-2xl` only on floating sheets and photos over photos.

**Components**
- Buttons:
  - primary: coral pill, white text
  - secondary: glass pill or charcoal outline
  - minimum height 44 px
- Inputs: 16 px text (no iOS zoom), `ring-1` border, coral focus ring.
- Breakpoints: Tailwind defaults (640, 768, 1024, 1280). Tested from 320 to 1920 px.

**Motion**
- 150–500 ms ease-out.
- Only transform and opacity are animated.
- All motion is off under `prefers-reduced-motion`.

## 4. Order of work

1. Brand config, provider, tokens and head script
2. Header, nav and burger
3. Hero and value strip
4. Signature dishes notice
5. Story copy
6. Spaces section
7. Events chips
8. Reservation window
9. Visit and contact ("to be confirmed")
10. Footer
11. Chat concierge (client and worker)
12. Menu and book routes
13. Translations (th / zh / ru)
14. QA at 9 widths, both themes, all interactions; build, lint, type check; deploy

## 5. Files affected

New:
- `src/data/brands.ts`
- `src/components/BrandProvider.tsx`
- `src/components/MenuView.tsx`
- `src/components/BookView.tsx`
- `src/components/SpacesRow.tsx`
- `src/app/pink-salmon/menu/page.tsx`
- `src/app/pink-salmon/book/page.tsx`
- `public/photos/ps-*.jpg`

Changed:
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/components/SiteHeader.tsx`
- `src/components/SiteFooter.tsx`
- `src/components/ChatWidget.tsx`
- `src/components/VisitBlock.tsx`
- `src/components/HomeView.tsx`
- `src/app/menu/page.tsx`
- `src/app/book/page.tsx`
- `src/i18n/ui.ts`
- `worker/index.ts`

## 6. Delivery report (11 Dec 2026)

**Implemented**
- Brand system: `brands.ts` and `BrandProvider`.
- Pink Salmon palette, applied by the head script before first paint.
- Brand-aware components: header, burger, footer, chat, visit block and cart.
- New routes: `/pink-salmon/menu/` and `/pink-salmon/book/`.
- New "Spaces" section using the restaurant's own photos, with the baked-in labels cropped out.
- Event-type chips.
- Honest copy throughout: no invented facts. Unconfirmed details are shown as "to be confirmed".
- Worker:
  - Pink Salmon concierge prompt.
  - Requests skip Sunset Kitchen's hour and group-size rules.
  - References start with `PS-` and notes are tagged `[Pink Salmon preview]`.
- Translations for every new string (th / zh / ru).

**Tests actually run**
- `npm run build`: passes.
- `tsc --noEmit`: passes.
- `npm run lint`: 0 errors. The 3 warnings in `worker/index.ts` were there before this work.
- Playwright, 7 routes × 9 widths (320–1920) × 2 themes = 126 page loads:
  - 0 sideways overflow
  - 0 console errors
  - 0 broken images
  - 1 `h1` per page, no skipped heading levels
- Pink Salmon pages contain 0 mentions of "Sunset Kitchen", no fake phone number and no example email.
- Functional checks, all passing:
  - burger links stay on `/pink-salmon/*`
  - Spaces anchor scrolls
  - map shows Pink Salmon
  - chat header says Pink Salmon and sends `brand=pink-salmon`
  - sample-menu notice is shown
  - cart shows the "hours being confirmed" note and no closed days
  - Sunset Kitchen demo is unchanged: footer, hours, no brand attribute

**Not testable locally**
- Live AI replies and saving requests (Workers AI and KV run only on Cloudflare). The request body sent to the API was checked.

**Remaining (needs the restaurant)**
- Address, phone, email, hours
- Real menu and prices
- LINE and Facebook links
- Booking policy
- Full-resolution hero photo
- AI menu search answers still use the shared sample menu
