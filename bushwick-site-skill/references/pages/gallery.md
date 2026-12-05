# Page: Gallery `/gallery` + shared Lightbox

Title: **"Tattoo Portfolio & Gallery | American Traditional Tattoos in Norfolk, VA | Bushwick Tattoo Norfolk VA"**. Screenshots: `gallery-00-fullpage-desktop.jpg`, `gallery-01-hero-filters-desktop.png`, `gallery-01-hero-grid-mobile-500.png`, `gallery-02-lightbox-desktop.png`, `gallery-03-*`, `gallery-04-*`, `gallery-05-end-footer-desktop.png`. Photos: `/images/gallery/*.png`.

## Header
- H1 **"Gallery"**, sub-copy **"A selection of our recent work. Follow us on Instagram for daily updates."**

## Filters
- Pill buttons, centred: **All** (default, active = solid crimson) and **Jaz**. Rendered uppercase.
- Client-side filter on each image's `artist` field. Every current image is Jaz's, so both show the same set; keep the mechanism. Use `aria-pressed` on the active pill.

## GalleryGrid.tsx
- 3 columns desktop (`max-w-6xl`, gap 8px), 2 columns mobile. Square tiles, `object-cover`, no radius.
- Hover: overlay `rgba(0,0,0,0.5)` fades in with centred **"View"** (white, uppercase, tracking), image scales slightly.
- Each tile is a `<button>` opening the lightbox at that index. Lazy-load below the fold.

## Images (in this order; alt = "{name} tattoo by Bushwick Tattoo Norfolk VA")
| # | Name | File |
|---|---|---|
| 1 | Gorilla ice cream cone | gorilla-ice-cream-cone-tattoo-norfolk-va.png |
| 2 | Tiger head | tiger-head-tattoo-norfolk-va.png |
| 3 | Traditional dagger | traditional-dagger-tattoo-norfolk-va.png |
| 4 | Traditional lady head | traditional-lady-head-tattoo-norfolk-va.png |
| 5 | Viking skull | viking-skull-tattoo-norfolk-va.png |
| 6 | Traditional pinup | traditional-pinup-tattoo-norfolk-va.png |
| 7 | Alien biomech | alien-biomech-tattoo-norfolk-va.png |
| 8 | Wizard | wizard-tattoo-norfolk-va.png |
| 9 | Traditional lady head with rose | traditional-lady-head-rose-tattoo-norfolk-va.png |
| 10 | Traditional ship | traditional-ship-tattoo-norfolk-va.png |
| 11 | Moose | moose-tattoo-norfolk-va.png |
| 12 | Traditional panther head | traditional-panther-head-tattoo-norfolk-va.png |
| 13 | Black and grey portrait | black-and-grey-portrait-tattoo-norfolk-va.png |
| 14 | Skeleton lovers tarot card | skeleton-lovers-tarot-tattoo-norfolk-va.png |
| 15 | Geometric elephant | geometric-elephant-tattoo-norfolk-va.png |
| 16 | Traditional lantern | traditional-lantern-tattoo-norfolk-va.png |
| 17 | Japanese koi fish | japanese-koi-fish-tattoo-norfolk-va.png |
| 18 | Skull with flames | skull-with-flames-tattoo-norfolk-va.png |
| 19 | Gorilla ice cream cone | gorilla-ice-cream-cone-2-tattoo-norfolk-va.png (duplicate of 1) |
| 20 | Tiger head | tiger-head-2-tattoo-norfolk-va.png (duplicate of 2) |
| 21 | Jellyfish | jellyfish-tattoo-norfolk-va.png |
| 22 | Gorilla with dagger | gorilla-with-dagger-tattoo-norfolk-va.png |
| 23 | Jellyfish | jellyfish-2-tattoo-norfolk-va.png |
| 24 | Samurai frog | samurai-frog-tattoo-norfolk-va.png |
| 25 | Hannya mask | hannya-mask-tattoo-norfolk-va.png |
| 26 | Flaming skull | flaming-skull-tattoo-norfolk-va.png |
| 27 | Floral lamp | floral-lamp-tattoo-norfolk-va.png |

Flag: 19 and 20 repeat 1 and 2 (and 23 is a second jellyfish). Keep all 27 for a one-to-one build, with `// TODO(jet): remove duplicates?`.

## Lightbox.tsx (shared with Featured Work)
- shadcn Dialog. Backdrop black 90%. Image centred, `max-h-[85vh] max-w-[90vw] object-contain`, alt **"Enlarged tattoo view"**.
- Round close button top-right (lucide `X`, white on `rgba(255,255,255,0.1)`, 40px). Escape and backdrop click close it.
- Small enhancement (keep subtle): left/right chevron buttons and ArrowLeft/ArrowRight keys move through the current list (filtered gallery list, or the 4 featured images).
- Focus is trapped while open and returns to the clicked tile on close.
