# Home 04: Featured Work (`FeaturedWork.tsx`)

Screenshots: `home-03-cta-banner-featured-work-desktop.png`, `home-04-gallery-buttons-reviews-desktop.png`, mobile versions. Photos: `/images/featured/1-hannya.png` … `4-skull-cap.png`.

## Layout
- `SectionHeading`: H2 **"Featured Work"**, sub-copy **"Follow us on Instagram for daily updates from our Hampton Roads tattoo shop"** (no full stop).
- **Edge-to-edge** grid: 4 columns on desktop with no side padding and ~4px gaps; 2x2 on mobile. Square tiles, 12px radius, `overflow-hidden`.
- Tiles show **black and white by default** (`grayscale`) and turn to full colour on hover (`hover:grayscale-0`, 300–500ms transition) while the image scales to 1.05. (The reference screenshots show them greyscale; the colour photos in `assets/photos/home/` are the same images.)
- Each tile is a button that opens the shared `Lightbox` (gallery.md) on that image, cursor pointer.

## Images (in order)
| # | File | Shows | Alt |
|---|---|---|---|
| 1 | `featured/1-hannya.png` | hannya mask (red/black) | Featured custom tattoo work 1 by Bushwick Tattoo artists in Norfolk VA |
| 2 | `featured/2-roses-names.png` | red roses with a "KEN / MOM / LIAM / AIDAN" banner, forearm | …work 2… |
| 3 | `featured/3-panther.png` | black panther on forearm | …work 3… |
| 4 | `featured/4-skull-cap.png` | skull in a flat cap with roses | …work 4… |

## Buttons (centred below, side by side; stacked on mobile)
- outline **"View Full Gallery"** → `/gallery`
- outline **"Follow @bushwicktattoo"** with lucide `Instagram` icon before the text → `https://instagram.com/bushwicktattoo` (new tab, `rel="noopener noreferrer"`)

Both render uppercase.
