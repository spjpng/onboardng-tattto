# Page: Artists `/artists`

Title: **"Our Artists | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA"**. Screenshots: `artists-01-hero-card-desktop.png`, `artists-01-card-mobile-500.png`, `artists-02-book-button-footer-desktop.png`. Photo: `/images/artists/bigdaddyjaz.png`.

## Header
- H1 **"Our Artists"** (page H1 style), sub-copy **"Meet the talented team behind Bushwick Tattoo. Each artist brings their own unique style and expertise."**

## ArtistCard.tsx (data-driven; one artist today, built to scale with `.map`)
### Desktop (md and up)
- Two columns. Left: large portrait, radius 12px, ~450x560 at 1000px wide (~590 wide at 1440), 1px subtle border. Image: posterized black-and-white portrait wearing a crown and a chain; alt **"BigDaddyJaz - Tattoo Artist at Bushwick Tattoo Norfolk VA"**.
- Right, vertically centred:
  - H2 **"BigDaddyJaz"** rendered uppercase (~40px, tracking `0.06em`, `--fg`)
  - Tag **"American Traditional"** rendered uppercase: `--crimson-text`, 1px crimson border, bg `rgba(151,12,28,0.12)`, 14px, tracking `0.12em`, padding 6px 10px, square corners
  - Bio (muted 18px, line-height 1.6): **"BigDaddyJaz specializes in bold lines, clean color, and timeless American traditional designs. With years of experience, he creates custom pieces built to last a lifetime."**
  - Primary button **"Book with BigDaddyJaz"** (renders "BOOK WITH BIGDADDYJAZ") → `/book`

### Mobile
- Compact row inside a bordered rounded card: 80px square thumbnail, name (uppercase 18px bold) with "AMERICAN TRADITIONAL" under it (crimson 10px, wide tracking), no bio, and a small primary **"Book"** button on the right → `/book`.
