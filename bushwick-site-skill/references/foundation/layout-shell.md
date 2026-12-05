# Global shell: announcement bar, header, mobile menu, footer

Rendered on every route from `src/app/layout.tsx`. Screenshots: `home-01-hero-desktop.png`, `home-01-hero-mobile-500.png`, `home-00-mobile-menu-open-500.png`, `home-02-transformations-mobile-500.png` (scrolled header), `home-07-footer-desktop.png`, `home-08-footer-end-mobile-500.png`.

## 1. AnnouncementBar.tsx
- Full-width strip, bg `--crimson`, height ~34–36px, centred white 14px medium text.
- The whole strip is one link to `/book`.
- Text alternates between **"Now booking in Norfolk, VA"** and **"Walk-ins welcome · Tap to book."** with a crossfade every ~4s (keep the middle dot `·` exactly).
- Collapses (height to 0) when the user scrolls down; returns at scrollY 0.

## 2. Header.tsx (sticky)
- `sticky top-0 z-50`, bg `--bg-header`, 1px bottom border `--border`, height ~78px desktop / 80px mobile.
- After scrolling: bg `rgba(20,20,20,0.85)` + `backdrop-blur`.
- **Desktop (md and up)**, left to right:
  - Logo link to `/`: shield logo image (~40x46px, alt **"Bushwick Tattoo Logo"**) + text **"BUSHWICK TATTOO"** (white, 24px, 700, tracking `0.1em`).
  - On wide screens (xl, as in the 1440px screenshots) a right-aligned two-line block before the nav: "8012 Hampton Blvd, Norfolk, VA 23505" (white 12px) over "(757) 559-4384" (`--crimson-text` 12px), then a 1px vertical divider ~28px tall. At 1000px wide this block is not shown.
  - Nav links: **Home** `/`, **Artists** `/artists`, **Gallery** `/gallery`, **Book** `/book`, **Services** `/services`, **Policy** `/contact`. 15px, `--nav`, gap ~32px; active link `--crimson-text`; hover white.
  - **BOOK NOW** button (header variant) to `/book`.
- **Mobile (below md)**: logo image only, centred; hamburger button on the right (lucide `Menu`, white). When scrolled, the hamburger gets a 1px white rounded-md border box.

## 3. MobileMenu.tsx
- Tapping the hamburger expands a panel directly under the header (pushes, not an overlay), same dark bg; the icon swaps to lucide `X`.
- Contents, left-aligned, 16px padding: address (white 15px) and phone (`--crimson-text`, `tel:7575594384`), a hairline divider, the six nav links stacked (18px, 44px rows, active one crimson), then a full-width primary **BOOK NOW** button to `/book`.
- Tapping any link closes the panel. Escape closes it. Button has `aria-label` "Open menu"/"Close menu" and `aria-expanded`.

## 4. Footer.tsx
- bg black with the crimson bottom glow, padding-top 64px, `max-w-7xl` container.
- **Desktop**: 4 columns (2x2 at ~1000px, 4 across on wide desktop; check `home-07-footer-desktop.png`). **Mobile**: stacked.
- Column headings: h4, uppercase, 15px, 700, tracking `0.08em`, `--crimson-text`.
  1. **BUSHWICK TATTOO**: "Premium custom tattoos in the heart of Norfolk. Walk-ins welcome, appointments preferred. Bold lines, bright colors, built to last."
  2. **CONNECT**:
     - Row of three white 24px icon links: lucide `Instagram` → `https://instagram.com/bushwicktattoo`; lucide `Facebook` → currently `https://www.facebook.com/electricgorillatattoo/` (flag: another shop's page; `TODO(jet): real Bushwick Facebook URL`); lucide `Mail` → `mailto:bushwicktattoova@gmail.com`. Each has an `aria-label` (Instagram, Facebook, Email). External links open in a new tab.
     - "(757) 559-4384" → `tel:7575594384`
     - "Policies & Aftercare" → `/contact`
     - Text links 15px `--nav`, hover white.
  3. **LOCATION & HOURS** (one per line): 8012 Hampton Blvd / Norfolk, VA 23505 / Sun: 11:00 AM - 8:00 PM / Mon: Closed / Tue - Thu: 11:00 AM - 8:00 PM / Fri: 12:00 PM - 9:00 PM / Sat: 10:00 AM - 9:00 PM (small gap after the address lines).
  4. **FIND US**: "Open in Maps" text link → `https://maps.google.com/?q=8012+Hampton+Blvd,+Norfolk,+VA+23505` (new tab), then a Google Maps iframe (rounded 12px, ~220px tall, full column width) centred on the shop ("Bushwick tattoo", lat 36.926545, lng -76.31712). Use `https://www.google.com/maps?q=8012+Hampton+Blvd,+Norfolk,+VA+23505&output=embed`, `loading="lazy"`, `title="Bushwick Tattoo location"`.
- Centred pill row (`Pill.tsx`): **Norfolk** `/tattoo-artists-norfolk-va`, **Hampton** `/tattoo-artists-hampton-va`, **Chesapeake** `/tattoo-artists-chesapeake-va`, **Portsmouth** `/tattoo-artists-portsmouth-va`, **Traditional Tattoo Shop** `/traditional-tattoo-shop-norfolk`. Uppercase.
- Hairline, then bottom row (desktop space-between; mobile centred, stacked): "© {current year} Bushwick Tattoo. All rights reserved." (muted 14px) and **"Site built by SRTXRP.com 🧡"** in `--credit`, linking to `https://srtxrp.com`.
