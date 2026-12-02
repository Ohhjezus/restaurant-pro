# Fix list — waiting for Si Thu's go-ahead

Add each reported problem here. When about 10 are listed, ask Si Thu whether to fix them all.

_Earlier batch of 5 fixed 2 Dec 2026: iPhone chat, Ask AI bubble row, book page overflow, tick boxes + allergy check, spice/sugar slider._

1. **Chat & book button shows straight away (2 Dec 2026):** on page load the floating "Chat & book" button is already there and covers content (hero buttons on home, the "Welcome back" card on menu). Hide it at first and slide it up from the bottom only once the customer starts scrolling.
2. **Photo menu: tick box covers the price (2 Dec 2026):** on photo cards the select box sits on top of the price tag (top right). Move the price to the top-left corner (the "in cart" badge currently sits there too, so find it a new place).
3. **Found by Claude in the screenshot: "All" chip squashed next to Ask AI (2 Dec 2026):** the "All" chip shows as a tiny bubble beside Ask AI even though the row isn't swiped. At scroll position 0 the first chips must show at full size; only shrink chips once the row has actually been swiped.
4. **Remove dish photo scroll animation (2 Dec 2026):** on the home page's Signature dishes, the cards slide/clip in with the Reveal animation while scrolling; Si Thu wants it removed ("dish_photo_animation"). Same Reveal is used on menu photo cards and About page photos/values: confirm whether to remove there too (default: remove from all dish cards).
5. **Home "Family recipes, cooked by the sea" background photo (2 Dec 2026):** swap the chef photo (woman in a straw hat stirring curry, `photos.chef`) for a different photo. Pick a new free Unsplash photo (e.g. Thai kitchen / wok flames / curry pastes / fresh seafood on ice) and show Si Thu options if unsure. Si Thu confirmed: change it on the About page too (everywhere `photos.chef` is used).
6. **Photos / List switch icons (2 Dec 2026):** remove the "▦" grid icon before "Photos" and the "☰" icon before "List"; text only.
