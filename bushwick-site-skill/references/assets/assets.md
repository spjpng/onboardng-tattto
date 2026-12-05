# Assets: every photo, where it's used, and its file name

All photos in `assets/photos/` were captured from the live site **at the size the site displays them** (not the original uploads). They're good enough to build and launch with. For full-resolution originals, download them from GoHighLevel → **Media Library** before cancelling, and drop them over the same file names.

Run once from the project root:
```bash
bash <skill>/references/assets/setup-images.sh <skill>/assets/photos
```

## Map
| Capture in `assets/photos/` | Size | Goes to `public/images/` | Used in |
|---|---|---|---|
| `brand/logo-bushwick-tattoo-badge.png` | 156x192 | `brand/logo-shield.png` | header, mobile header, favicon (`app/icon.png`), JSON-LD logo |
| `brand/og-image-bushwick-tattoo-norfolk-va.png` | 1296x752 | `brand/og.png` | OG/Twitter image |
| `home/hero-reference-with-text-overlay.png` | 1308x692 | `reference/hero-reference.png` (reference only) | Home hero background. Text is baked in, so the build needs the clean original `home/hero-machines-rose.*` (illustrated crossed tattoo machines + red rose + four-point star on tan; the same art as the logo's centre). Until then use a tan-to-#121212 gradient and `TODO(jet)`. |
| `home/cta-background-reference-with-overlay.png` | 985x398 | `reference/cta-reference.png` (reference only) | CTA banner background. Needs the clean original `home/cta-shop-bg.*`. |
| `home/featured-01-red-hannya-mask.png` | 306x305 | `featured/1-hannya.png` | Featured Work 1, SEO pages |
| `home/featured-02-roses-banner-names-color.png` | 305x305 | `featured/2-roses-names.png` | Featured Work 2, SEO pages |
| `home/featured-03-traditional-black-panther.png` | 305x305 | `featured/3-panther.png` | Featured Work 3, SEO pages |
| `home/featured-04-skull-flat-cap-roses.png` | 306x305 | `featured/4-skull-cap.png` | Featured Work 4, SEO pages |
| `home/military-discount-poster-navy-cat.png` | 377x477 | `home/military-poster.png` | Military Discounts |
| `home/transformations/custom-before.png` / `-after.png` | 307x307 | `transformations/custom-*.png` | Transformations: Custom |
| `home/transformations/reworks-before.png` / `-after.png` | 307x307 | `transformations/reworks-*.png` | Transformations: Reworks |
| `home/transformations/cover-ups-before.png` / `-after.png` | 307x307 | `transformations/coverups-*.png` | Transformations: Cover-Ups |
| `artists/artist-bigdaddyjaz-portrait.png` | 448x560 | `artists/bigdaddyjaz.png` | Artists page |
| `gallery/gallery-01 … 27-*.png` | ~650–1000 wide | `gallery/{name}-tattoo-norfolk-va.png` | Gallery (order and names in pages/gallery.md) |

Transformation captures show the slider's BEFORE/AFTER pills and a sliver of the handle at one edge, because they were taken from the live slider. Use them as placeholders and swap in the clean originals.

## Still needed (not on the site as files)
- `public/aftercare.pdf` (the live "Download Aftercare PDF" button has no file).
- Clean originals for hero (`home/hero-machines-rose.*`), CTA background (`home/cta-shop-bg.*`) and the six transformation photos. The live site only exposes them with text or slider pills on top, so export them from GoHighLevel's Media Library (Sites > Media) before cancelling, drop them into `assets/photos/home/`, and re-run `setup-images.sh`.

## Links
- Booking (Keep The Fees): https://app.keepthefees.com/s/3KCNNX
- All page routes, nav, footer, social and CTA targets: see `foundation/content-model.md` and `foundation/layout-shell.md`.

## Rules
- Serve every image from `public/images/`. No `assets.cdn.filesafe.space` URLs at launch.
- `next/image` handles WebP/AVIF. Set `sizes` correctly; hero and logo get `priority`.
