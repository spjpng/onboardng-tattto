# Known issues on the live site and how the rebuild handles them

| # | Issue on the live site | Rebuild |
|---|---|---|
| 1 | Facebook icon links to another shop's page (`electricgorillatattoo`) | Keep the link, add `TODO(jet)`; Jet supplies the real page |
| 2 | "Download Aftercare PDF" button does nothing | Real `<a href="/aftercare.pdf" download>`; `TODO(jet)` to add the PDF |
| 3 | Canonical and og:url point at an old preview domain | Use the production domain |
| 4 | Sitemap uses a misspelled domain (three t's) | Generated sitemap on the correct domain |
| 5 | Gallery repeats two images (19 = 1, 20 = 2) | Keep for one-to-one; `TODO(jet)` to remove |
| 6 | Phone number on the Policy page isn't tappable | `tel:` link |
| 7 | Policy page scrolls sideways on mobile | Constrain widths; nothing overflows at 360px |
| 8 | Hero button label typed as "tattoo Artists" | Keep the source text; it renders upper-case |
| 9 | Carousel Next button shows a blue focus colour | Crimson focus ring |

Fixes 2, 3, 4, 6, 7 and 9 are invisible improvements; they don't change how the site looks.
