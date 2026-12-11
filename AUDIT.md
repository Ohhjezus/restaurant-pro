# Restaurant Pro — design & front-end audit (11 Dec 2026)

Scope: the Sunset Kitchen demo (`/`, `/menu/`, `/about/`, `/contact/`, `/gallery/`, `/faq/`, `/book/`) and the Pink Salmon preview (`/pink-salmon/`). Stack: Next.js 15 static export, Tailwind v4 `@theme` tokens, one Cloudflare Worker.

How it was checked:
- Read the source (37 files).
- Rendered every route with Playwright at 360, 768, 1024 and 1440 px, in light and dark theme. That is 64 page loads.
- For each page load, measured:
  - sideways overflow
  - console errors
  - broken images and missing alt text
  - heading order
  - tap-target size
  - text contrast on solid backgrounds

## 1. Original assessment

**Strengths (kept)**
- The visual identity is coherent: sea teal, sunset orange, sand cream, Fraunces display serif and Inter body text.
- Full-bleed pinned photo sections give the site an editorial, restaurant-grade feel.
- The structure is solid: shared data file, i18n in 4 languages, dark mode applied before first paint, static export.
- No sideways overflow at any width.
- No console errors on any route.
- Every image has alt text.
- Every page has exactly one `h1` and no skipped heading levels.
- Every page has a title and description.

**Weaknesses**
- Main CTA contrast fails WCAG AA. It is used 28 times.
- Accent text colour fails AA on the cream background.
- Several controls are below a 44 px touch target.
- No visible keyboard focus style.
- No reduced-motion handling.
- Small inconsistencies: eyebrow letter spacing (5 variants), button radii, ad-hoc font sizes.
- Heavy images.
- No social-share preview. This matters when the link is sent to clients on LINE or Messenger.

## 2. Issues

| ID | Location | Current problem | Recommended solution | Reason | Priority |
|---|---|---|---|---|---|
| A1 | All primary buttons (Book a table, Find a table, Reservations, Try it now, chat send…) | White text on `#e8743b` = **3.0 : 1** | Deepen the CTA orange to `#c2521e` (4.65 : 1) and the hover to `#a8461a` (5.9 : 1) | Fails WCAG AA 1.4.3 for 16 px text. It is the most-clicked element on the site | Critical |
| A2 | Eyebrow labels ("Chef's picks", "Since day one"…) | `text-sun-600` `#d4612a` on sand = **3.6 : 1**. In dark mode it is dark-orange on near-black | New semantic token `--color-accent-text`: `#a8461a` in light (5.6 : 1), `#f6b48a` in dark (9.8 : 1) | Small uppercase text needs 4.5 : 1 | High |
| A3 | Language buttons in the menu overlay, announcement ✕, filter chips, burger "Call" link | 20–32 px tall | Minimum 44 × 44 px (40 px for chips in the dense sticky row) | WCAG 2.5.8 and Apple's guidance. The audience is mainly phone users | High |
| A4 | Whole site | No `:focus-visible` style. The browser default is invisible on dark and photo backgrounds | Global 2 px orange outline with 3 px offset, only on keyboard focus | Keyboard and switch users cannot see where they are (2.4.7) | High |
| A5 | Whole site | Smooth scroll, slide and scale animations ignore `prefers-reduced-motion` | Global reduced-motion rule: turn off smooth scroll, shorten transitions and animations | Motion sensitivity (2.3.3) | Medium |
| A6 | Social sharing | No Open Graph or Twitter image. A shared link shows a bare URL | Add `metadataBase`, OG image and description per site. The Pink Salmon preview uses its own photo and title | The link is the sales tool. The preview card is the first impression on LINE and Messenger | High |
| A7 | `/pink-salmon/` `<title>` | "Pink Salmon Beachhouse — website preview **· Sunset Kitchen**" | Use an absolute title | Wrong brand in the browser tab | High |
| T1 | Eyebrow labels | 5 letter-spacing values (0.14–0.3em) and mixed sizes | One `.eyebrow` utility: 12/14 px, 600, uppercase, 0.2em | Inconsistent rhythm | Medium |
| T2 | Value strip, "saved on this device" note, slider labels | 11 px text | 12 px minimum | Readability on phones | Medium |
| C1 | Visit block buttons, header "Book a table" | `rounded-xl` and `rounded-sm` while every other button is a pill | Use a pill for all buttons | Consistent component language | Medium |
| C2 | `/contact/` | Visit block "Show map" sits above a full embedded map on the same page | Hide the map toggle where a map is already shown | Duplicate control | Medium |
| P1 | `table-by-the-sea.jpg` 452 KB, logos 2 × 105 KB PNG | Oversized | Re-encode: WebP for the logos, quality and size tuned JPEG for the photo | Mobile data and LCP | Medium |
| G1 | Glass panels | Used only over photos (story, events, visit) | Keep as is: glass over photos only, never on flat cream | The owner asked for glassmorphism. Limiting it to photo sections stops it becoming decoration | Low (kept) |
| D1 | Menu page category nav | Lowercase serif with wide letter spacing | Keep | Deliberate Girl & the Goat-inspired choice by the owner. Readable at its size | Low (kept) |

## 3. Colour system (final)

| Token | Light | Dark | Use |
|---|---|---|---|
| `sea-950` | `#0b2a33` | — | Footer, deep panels, photo overlays |
| `sea-900` | `#12404c` | `#2b7a8a` | Secondary buttons, AI panel |
| `sea-800` | `#1a5363` | `#348d9e` | Secondary hover |
| `sun-500` (CTA) | **`#c2521e`** | same | Primary buttons, user chat bubbles, active chips |
| `sun-600` (CTA hover) | **`#a8461a`** | same | Primary hover |
| `sun-300` | `#f6b48a` | same | Accents on dark or photo backgrounds, brand word "Kitchen" |
| `accent-text` | **`#a8461a`** | **`#f6b48a`** | Eyebrows and orange text on page surfaces |
| `sand-50` | `#fdf9f3` | `#0a1c21` | Page background |
| `sand-100` | `#f8efe2` | `#16323a` | Soft fills |
| `sand-200` | `#efe0c8` | `#24434c` | Borders and rings |
| `card` | `#ffffff` | `#10272e` | Cards, sheets, pop-ups |
| `ink-900` | `#1c2326` | `#eef3f1` | Body text (15.9 : 1) |
| `ink-600` | `#55626a` | `#a7b9b6` | Muted text (6.0 : 1 and 8.5 : 1) |
| `leaf-600` / `leaf-100` | `#2f7a45` / `#e5f3e8` | — / `#163a26` | Vegetarian and success |

## 4. Typography

- **Fraunces** (500/600/700, optical size) is used for display and headings. It is warm and editorial, which suits a seaside restaurant.
- **Inter** (400/500/600) is used for body text and UI.
- Hierarchy:
  - h1 hero: 48–128 px
  - h2 section: 36 → 60 px
  - h3 card: 18–20 px
  - body: 16–18 px, line-height 1.6
  - small: 14 px
  - minimum: 12 px
  - eyebrow: 12/14 px, 0.2em
- Headings use −0.01em letter spacing. This now sits in `@layer base`, so utilities can override it.

## 5. Not fixed, and why

- **Pink Salmon preview content:** phone, email, hours, menu and prices are still Sunset Kitchen sample data. Real details are needed from the restaurant. The page says so in its hero.
- **LINE / Messenger:** these open the website chat until real accounts are connected. This was the owner's decision.
- **Gallery** uses Unsplash demo photos. These are labelled on the page.
