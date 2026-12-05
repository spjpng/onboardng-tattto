# Verification and definition of done

## Build checks
- `npm run build` and `npm run typecheck`: zero errors, zero warnings you introduced.
- `grep -r "filesafe.space" src next.config.ts` returns nothing before launch.

## Visual diff
1. Start the app (`npm run build && npm start`).
2. With Playwright, screenshot every route full-page at 1440x900 and 500x900 (and 390x844), plus these states: mobile menu open, home FAQ item 1 open, gallery lightbox open, transformations slid to each end, Policy aftercare button hovered.
3. Put each next to its reference in `assets/screenshots/` (see screenshots-index.md) and fix every visible difference in layout, spacing, size, color, casing or copy.
4. Repeat until they match.

## Interaction checklist
- [ ] Announcement text crossfades between the two messages; the bar links to /book and collapses on scroll down.
- [ ] Header turns translucent with blur after scrolling; active nav link is crimson.
- [ ] Mobile menu opens under the header, icon swaps to X, links close it, Escape closes it.
- [ ] Each before/after slider drags with mouse and touch, jumps on click, moves with arrow keys, and doesn't swipe the mobile carousel.
- [ ] Mobile transformations: one slide per view, Previous disabled at start, Next crimson, swipe works.
- [ ] Featured tiles are black and white, colour + zoom on hover, open the lightbox.
- [ ] Gallery filter All/Jaz works; tiles show "View" on hover; lightbox opens, arrows/keys navigate, Escape/backdrop/X close.
- [ ] FAQ accordions open one at a time; + rotates to ×.
- [ ] Footer and Policy maps load; "Open in Maps" opens a new tab.
- [ ] Booking iframe loads from the env URL; fallback form shows only when the env var is empty.
- [ ] Phone numbers are tap-to-call everywhere; email link opens mail.
- [ ] 404 page shows for an unknown URL.
- [ ] No horizontal scroll at 360px on any route (especially /contact).

## SEO checks
- [ ] Each route's `<title>` matches seo/seo-metadata.md exactly.
- [ ] Canonicals and sitemap use `https://bushwicktattoovirginia.com`.
- [ ] JSON-LD validates (TattooParlor, FAQPage on / and /book).
