# Accessibility and quality bar

- Every interactive element is keyboard reachable with a visible 2px crimson focus ring (`focus-visible:ring-2 ring-[--crimson] ring-offset-2 ring-offset-[--bg]`). No browser-blue focus anywhere.
- Mobile menu button: `aria-label` "Open menu"/"Close menu", `aria-expanded`, `aria-controls`.
- Before/after: `role="slider"` with `aria-valuenow/min/max` and arrow/Home/End keys (home/before-after-slider.md).
- Carousel buttons: `aria-label` "Previous slide"/"Next slide", `disabled` at the ends.
- Gallery tiles and featured tiles are `<button>`s with the image alt as the accessible name.
- Lightbox: focus trapped, Escape closes, focus returns to the opener.
- Icon-only links (Instagram, Facebook, Email) have `aria-label`s.
- Images have the exact alts given in the section files; decorative overlays are `aria-hidden`.
- Respect `prefers-reduced-motion` for reveals and the announcement crossfade.
- Colour contrast: muted text on #121212 passes AA at its sizes; check crimson text on dark at small sizes and bump weight if needed without changing the colour.
- Lighthouse targets (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
- No layout shift: fixed image dimensions, reserved iframe heights (CLS < 0.05).
