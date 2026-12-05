# Home 01: Hero (`Hero.tsx`)

Screenshots: `home-01-hero-desktop.png`, `home-01-hero-mobile-500.png`, `home-01-hero-mobile-600.png`. Photo: `/images/home/hero-machines-rose.*` (clean original needed; see assets/assets.md. Reference: `/images/reference/hero-reference.png`).

## Layout
- Full-bleed, min-height ~85vh desktop.
- Background image, `fill`, `object-cover`, `priority`, alt **"Custom tattoo shop in Norfolk, VA - Bushwick Tattoo."**: illustrated crossed tattoo machines with a red rose on a warm tan/khaki background.
- Overlay: vertical gradient from transparent at the top to `#121212` at the bottom, plus a left-side darkening on desktop so the text reads.
- Content left-aligned on desktop (container left padding ~86px at 1440, 16px at 1000; max-width ~800px); centred on mobile.

## Content (top to bottom)
1. Badge pill: **"EST. JULY 2026 · NORFOLK, VA"**: rounded-full, bg `rgba(0,0,0,0.55)`, white 14px bold, tracking `0.1em`, padding 6px 14px.
2. H1 on two lines: **"Norfolk's Best"** / **"Tattoo Shop."**, rendered uppercase (weight 900, ~96px desktop / 44px mobile, tracking -0.04em, line-height 0.95, `--fg`).
3. Outline wordmark **"Bushwick Tattoo"** (uppercase): ~72px desktop / 26px mobile, weight 800, tracking `0.12em`, transparent fill, `-webkit-text-stroke: 1.5px rgba(255,255,255,0.35)`. Decorative: `aria-hidden` is fine since the logo carries the name.
4. Paragraph (muted, 20px desktop / 15px mobile): **"Specializing in American Traditional tattoo Artist Norfolk, VA. Walk-ins welcome. Serving Hampton Roads and the 757."**
5. Tag row (uppercase 14px, 700, tracking `0.12em`, `#BDBDBD`): **American Traditional** `✕` **Bold Lines** `✕` **Clean Color**. The `✕` separators are `--crimson`.
6. Buttons side by side (each half width on mobile):
   - primary **"Book a tattoo"** (renders "BOOK A TATTOO") → `/book`
   - outline **"tattoo Artists"** (keep this exact source casing; it renders "TATTOO ARTISTS" via `uppercase`) → `/artists`

## Behavior
- No animation on the hero itself beyond the shared scroll-reveal on load.
