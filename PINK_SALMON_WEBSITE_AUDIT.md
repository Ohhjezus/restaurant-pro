# Pink Salmon Beachhouse — website audit

Preview URL: https://demo.burmadigital.com/pink-salmon/ · Audited 11 Dec 2026

**Stack**
- Next.js 15 App Router with static export (`output: "export"`).
- Tailwind v4 design tokens set in `@theme` (`globals.css`).
- Client-side i18n in English, Thai, Chinese and Russian.
- One Cloudflare Worker (`worker/index.ts`) handles:
  - the AI chat (Workers AI)
  - bookings and pre-orders (KV `BOOKINGS`)
  - AI menu search
- Cart and orders are kept in localStorage (`CartProvider`).
- The preview page is `src/app/pink-salmon/page.tsx`. It renders the shared `HomeView` with `variant="pink-salmon"`.

**How it was inspected**
- Read the source (37 files).
- Rendered the page with Playwright at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px.
- At every width, measured: sideways overflow, console errors, tap targets, contrast, alt text, heading order.
- Clicked through every interactive element.

## Summary

The first screen is strong: real photography and the real logo over a twilight pool photo.

Behind it, the preview is still **Sunset Kitchen wearing a Pink Salmon hat**. Only the home hero, story photo and events section are branded. Everything else still says Sunset Kitchen or shows Sunset Kitchen's invented facts:
- the menu page, booking page and footer
- the AI chat name and the chat's knowledge
- phone, email, hours and the story copy

This is the critical problem. It mixes two identities. It also risks presenting invented details (phone, hours, "we buy prawns at the market every morning") as Pink Salmon's own.

## Issues

| ID | Location | Current issue | Proposed improvement | Reason | Priority |
|---|---|---|---|---|---|
| PS-01 | Footer (all pink views) | Says "Sunset Kitchen", the Sunset tagline and "Sunset Kitchen is a fictional restaurant" | Brand-aware footer: Pink Salmon logo, location, links to pink pages, honest preview note | Two identities on one page | CRITICAL |
| PS-02 | AI chat | Header "Sunset Kitchen", 🌅 avatar. The worker prompt describes Sunset Kitchen (address, phone, hours) | Brand-aware chat: Pink Salmon concierge header and greeting. The worker gets `brand` and uses a Pink Salmon prompt that never states unconfirmed facts and takes booking *requests* | The assistant would tell real guests wrong facts | CRITICAL |
| PS-03 | Visit block, burger menu, booking page | Fake phone `+66 00 000 0000`, `hello@sunsetkitchen.example`, Sunset opening hours shown as fact | Show "To be confirmed" for phone, email and hours. Drop fake `tel:` links. Point guests to the assistant | No placeholder facts presented as real | CRITICAL |
| PS-04 | Story section copy | "Every morning we buy prawns and seabass at the market…" (invented about Pink Salmon) | Replace with copy grounded only in the restaurant's own photos: sand, deck, terrace, air-con room, sunset | No invented business claims | CRITICAL |
| PS-05 | Value strip under the hero | "Morning-market seafood", "Vegetarian friendly": unverified | "Sand seating · Poolside deck · Terrace · Air-con room": all shown in their own photos | Same as PS-04 | HIGH |
| PS-06 | Navigation | Header and burger links go to Sunset pages (`/menu/`, `/about/`…). Logo links to `/` | Pink nav: Home, Menu, Spaces, Events, Visit, all under `/pink-salmon/`. Logo goes to `/pink-salmon/` | Visitors fall out of the brand on first click | CRITICAL |
| PS-07 | Menu | No Pink Salmon menu route. "View menu" opens the Sunset menu page | Add `/pink-salmon/menu/` reusing `MenuBrowser`, with a clear "sample menu — real menu and prices to be added" notice | Keep the feature, don't pass off sample prices | HIGH |
| PS-08 | Booking page | No pink route. Copy says "Closed on Mondays" (Sunset fact) | Add `/pink-salmon/book/` in Pink Salmon branding, without unconfirmed rules | Consistent reservation journey | HIGH |
| PS-09 | Logo in header | 40 px tall image with tiny script, hard to read on phones | Wider crop. Show the full logo only in the hero; the bar shows it at 44 px with tighter spacing | Legibility | MEDIUM |
| PS-10 | Colour | Sunset teal and orange tokens. The logo's coral and charcoal are unused outside the logo | Pink Salmon palette from the logo and photos: charcoal, coral, deep evening blue, cream, teak (section 3 of the plan) | Brand consistency | HIGH |
| PS-11 | Spaces | Their best assets (SAND, DECK, TERRACE, AIR CON photos) are unused | New "Spaces" section, a side-scrolling row of 4 cards with their photos (baked-in labels cropped out) | Shows what makes them distinct; all claims verifiable | HIGH |
| PS-12 | Events | Good layout. Event types appear only in the paragraph | Add event-type chips (Birthdays · Sunset parties · Company dinners · Live DJ). Keep one CTA into the assistant | Scannability | MEDIUM |
| PS-13 | Reservation window | Uses the umbrella photo (fine), Sunset copy "Book in seconds…" | Their evening lounge photo, "Your table on the sand" | Brand voice | MEDIUM |
| PS-14 | Hero on 1920 px | The source photo is 1440 px wide and slightly soft on large screens | Keep it (best composition available). Ask the restaurant for a full-resolution original | Needs the asset owner | LOW (documented) |
| PS-15 | Signature dishes | Sunset sample dishes and prices with no label | "Sample dishes" eyebrow and note | Same as PS-07 | HIGH |
| PS-16 | Browser theme / meta | `theme-color` is Sunset teal | Pink Salmon evening blue on pink routes | Polish | LOW |

**What already works** (keep):
- No overflow at any of the 9 widths.
- No console errors.
- One `h1`, no skipped heading levels.
- Every image has alt text.
- Glass panels are readable over photos.
- Inline Google Map.
- The side-scrolling dishes row.
- The chat is a full-screen sheet on phones, with iOS keyboard handling.
- `noindex` is set on the preview.

## Information that needs confirmation from Pink Salmon

- Full address
- Phone number
- Email
- Opening hours
- Real menu and prices
- LINE and Facebook links
- Booking policy: largest group size, deposit, cancellation
- Full-resolution photos

Until these arrive, the site shows "To be confirmed" and the assistant offers to pass booking requests to staff.

## Round 2: owner's independent audit (11 Dec 2026, afternoon)

**Proposed palette, checked against the logo, the photos and WCAG**

| Colour | Verdict | Use |
|---|---|---|
| Deep Ocean `#142C32` | Adopted | Bands, header, footer. Also body text: 13 : 1 on sand |
| Forest Teal `#263B3D` | Adopted | Secondary buttons: white text 11.8 : 1 |
| Warm Sand `#F6F1E9` | Adopted | Page background |
| Salmon Coral `#E9A18C` | Adopted, with changes | Main buttons. White text on it is only 2.1 : 1, so buttons use Deep Ocean text (6.9 : 1). On sand, coral text is 1.9 : 1, so orange text on sand uses a deeper coral, `#9A4A38` (5.5 : 1) |
| Sunset Gold `#D6B77A` | Adopted for dark backgrounds only | Eyebrows and dividers on Deep Ocean (7.6 : 1). Never as text on sand (1.7 : 1) |
| White | Adopted | Cards |

**New findings, all addressed in round 2**

| ID | Location | Issue | Fix | Priority |
|---|---|---|---|---|
| PS-17 | Typography | Fraunces reads "bistro", not "beach club" | Cormorant Garamond for display text, self-hosted (2 × 23 KB, OFL) and loaded only on Pink Salmon pages | HIGH |
| PS-18 | Hero | Logo only; weak hierarchy | Gold rule, tagline "Beachfront dining · Jomtien Beach", coral "Reserve a table" plus outline "View menu"; responsive `srcset` | HIGH |
| PS-19 | Spaces | Four identical cards | Editorial mosaic. Each space has its own number, tint, three photo-verified tags and a "Request this spot" button that opens the concierge with that space pre-filled | HIGH |
| PS-20 | Events | Text and chips inside a glass panel | Deep Ocean band with event-type cards, a DJ + lounge photo pair, and two paths: event enquiry form or concierge | HIGH |
| PS-21 | Reservation | Chat-only | New form (table or event, date, time, guests, seating or occasion, name, phone, notes) with inline validation, focus on the first error, and a success panel with reference. Uses the existing booking API. The concierge is offered alongside | CRITICAL |
| PS-22 | AI assistant | Generic look | Concierge header (Deep Ocean, logo mark, gold subtitle), typing dots, `role=log` live region, "Send request" wording, SVG send button | HIGH |
| PS-23 | Menu nav | Four stacked links push the dishes below the fold on phones | One wrapped row on Pink Salmon pages | MEDIUM |
| PS-24 | Policy copy | "Free cancellation until 30 minutes before" is an unconfirmed policy | Hidden on Pink Salmon pages | HIGH |
| PS-25 | Performance | 1400 px photos sent to phones | 800 px variants with `srcset` / `sizes` for the hero, spaces, events and DJ photos | MEDIUM |
| PS-26 | Multilingual | New copy | Every new string translated (th / zh / ru). An automated scan finds no English left except proper nouns | HIGH |
| PS-27 | SEO | — | The preview stays `noindex` on purpose: it is unconfirmed and shared privately. Structured data (JSON-LD) will be added only once real address, hours and phone exist. Share images and titles are set | LOW (documented) |
