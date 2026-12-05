# Home 05: Client Reviews (`Reviews.tsx`)

Screenshots: `home-04-gallery-buttons-reviews-desktop.png`, `home-04-gallery-buttons-reviews-mobile-500.png`, `home-05-reviews-military-mobile-500.png`.

## Layout
- `SectionHeading` H2 **"Client Reviews"**, then five gold stars in a row (lucide `Star`, 24px, filled `--gold`), then **"5.0 Average on Google"** (muted 16px).
- 3 cards in a row on desktop (gap 24px), stacked on mobile.
- Card: bg `--card-light`, radius 12px, padding 24px, 1px `#E5E2DA` border. Inside: 5 gold stars (16px), italic quote in `#2A2A2A` 17px wrapped in straight double quotes, reviewer name uppercase bold 14px `#111`, tracking `0.06em`.

## Reviews (exact text, curly apostrophes as shown)
1. "If you’re looking for quality work and a professional environment, this is definitely the place to go. I’ll 100% be coming back for more work and recommending this shop to anyone looking to get tattooed." — **Eric Spriggs**
2. "Had an amazing experience at Bushwick Tattoo Shop! The artists are insanely talented and really take the time to understand your vision. The shop is clean, professional, and has a great vibe. I felt comfortable the entire time and couldn’t be happier with how my tattoo turned out. Definitely coming back!" — **D Hoop**
3. "Highly recommend! Very professional and clean work. You won’t be disappointed" — **Z Dunnah**

## Data source
Static in `site.ts` (as on the live site). Optional: `src/lib/reviews.ts` fetches Google Places (`places/{GOOGLE_PLACE_ID}?fields=rating,reviews`) at build time with `revalidate: 86400`, and falls back to the static list when `GOOGLE_PLACES_API_KEY` is not set. Default build uses the static list.
