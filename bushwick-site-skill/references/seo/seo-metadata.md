# SEO, metadata and structured data

## Per-page metadata
Every `page.tsx` exports `metadata` with its title (from the page file), a description, and `alternates.canonical` on the **production domain** `https://bushwicktattoovirginia.com{path}`. Set `metadataBase` in the root layout from `NEXT_PUBLIC_SITE_URL`.

| Route | Title |
|---|---|
| `/` | Bushwick Tattoo — American Traditional Tattoo Shop in Norfolk, VA |
| `/artists` | Our Artists \| American Traditional Tattoo Shop in Norfolk, VA \| Bushwick Tattoo Norfolk VA |
| `/gallery` | Tattoo Portfolio & Gallery \| American Traditional Tattoos in Norfolk, VA \| Bushwick Tattoo Norfolk VA |
| `/book` | Book a Tattoo in Norfolk, VA \| Bushwick Tattoo |
| `/services` | Our Services \| American Traditional Tattoo Shop in Norfolk, VA \| Bushwick Tattoo Norfolk VA |
| `/contact` | Contact & Policies \| American Traditional Tattoo Shop in Norfolk, VA \| Bushwick Tattoo Norfolk VA |
| SEO pages | see pages/seo-pages.md |

## Home specifics
- Description: "American traditional tattoos in Norfolk, VA. Bold lines, clean color, lasting impressions. We offer color ink, sleeve tattoos, cover-ups, reworkings, and traditional Asian tattoos. Walk-ins welcome."
- OG description: the same, ending "...Walk-ins welcome. Serving Hampton Roads and the 757."
- OG/Twitter image: `/images/brand/og.png` (1296x752 capture; replace with the GHL original if available). Twitter card `summary_large_image`.
- Geo meta via `other`: `geo.region` = `US-VA`, `geo.placename` = `Norfolk`, `ICBM` = `36.926549, -76.319695`.
- Keywords: the 12 services (services.md).

## Files
- `app/sitemap.ts`: all 11 routes on the production domain (the live sitemap uses a misspelled domain with three t's; this fixes it).
- `app/robots.ts`: allow all, `sitemap: https://bushwicktattoovirginia.com/sitemap.xml`.
- `app/icon.png`, `app/apple-icon.png`: generated from the shield logo.

## JSON-LD (root layout, one `<script type="application/ld+json">`)
`TattooParlor` with: name "Bushwick Tattoo"; url; image (og); telephone "+1-757-559-4384"; email; address (PostalAddress: 8012 Hampton Blvd, Norfolk, VA, 23505, US); geo (36.926549, -76.319695); `openingHoursSpecification` (Sun 11:00–20:00, Tue–Thu 11:00–20:00, Fri 12:00–21:00, Sat 10:00–21:00; Monday omitted = closed); `priceRange` "$100+"; `sameAs` [Instagram]; `aggregateRating` { ratingValue 5.0, reviewCount 3 } (TODO(jet): set the real Google review count).

`FAQPage` JSON-LD on `/` (home FAQ) and `/book` (booking FAQ), built from the same arrays the accordions use.

## Analytics
`<Analytics />` from `@vercel/analytics/react` in the root layout.
