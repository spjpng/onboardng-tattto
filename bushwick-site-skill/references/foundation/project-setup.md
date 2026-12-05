# Project setup

## Create the app
```bash
npx create-next-app@latest bushwick-tattoo --ts --tailwind --app --eslint --src-dir --import-alias "@/*"
cd bushwick-tattoo
npx shadcn@latest init        # style: new-york, base color: neutral, CSS variables: yes
npx shadcn@latest add button accordion carousel dialog sheet sonner
npm i lucide-react embla-carousel-react @vercel/analytics
# only if you build the fallback booking form (pages/book.md):
npm i zod resend
```

## Folder layout
```
src/
  app/
    layout.tsx                 # html, Inter font, JSON-LD, <Analytics/>, shell
    page.tsx                   # Home
    artists/page.tsx
    gallery/page.tsx
    book/page.tsx
    services/page.tsx
    contact/page.tsx           # "Policy" in the nav
    tattoo-artists-norfolk-va/page.tsx
    traditional-tattoo-shop-norfolk/page.tsx
    tattoo-artists-hampton-va/page.tsx
    tattoo-artists-chesapeake-va/page.tsx
    tattoo-artists-portsmouth-va/page.tsx
    not-found.tsx
    sitemap.ts
    robots.ts
    icon.png  apple-icon.png   # from the shield logo
    api/book/route.ts          # optional fallback form only
  components/
    shell/AnnouncementBar.tsx  Header.tsx  MobileMenu.tsx  Footer.tsx
    home/Hero.tsx  Transformations.tsx  BeforeAfter.tsx  CtaBanner.tsx
         FeaturedWork.tsx  Reviews.tsx  MilitaryDiscount.tsx  Faq.tsx
    gallery/GalleryGrid.tsx  Lightbox.tsx
    artists/ArtistCard.tsx
    services/ServiceGrid.tsx
    policy/ContactColumn.tsx  PoliciesColumn.tsx
    book/BookingEmbed.tsx  BookingForm.tsx
    seo/SeoLandingPage.tsx
    ui/ (shadcn)  Reveal.tsx  SectionHeading.tsx  Pill.tsx  GrainOverlay.tsx
  content/site.ts              # every string, list and link (content-model.md)
  lib/seo.ts                   # metadata helpers, JSON-LD builders
public/
  images/ ...                  # from assets/setup-images.sh
  aftercare.pdf                # TODO(jet)
```

## next.config.ts
```ts
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // TEMPORARY while originals are still on GoHighLevel. Remove before launch.
    remotePatterns: [{ protocol: "https", hostname: "assets.cdn.filesafe.space" }],
  },
};
export default nextConfig;
```

## Environment variables (`.env.local`, and in Vercel)
| Name | Required | Use |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | `https://bushwicktattoovirginia.com` (canonical, sitemap, OG) |
| `NEXT_PUBLIC_BOOKING_EMBED_URL` | yes | Keep The Fees booking link. Default: `https://app.keepthefees.com/s/3KCNNX` (Jet's own Keep The Fees link). Also hard-code it as the fallback: `process.env.NEXT_PUBLIC_BOOKING_EMBED_URL ?? "https://app.keepthefees.com/s/3KCNNX"`. Before launch, open /book and confirm the form shows Bushwick Tattoo. |
| `NEXT_PUBLIC_DEPOSIT_URL` | no | Optional deposit link; shows a "Pay deposit" outline button on /book only if set |
| `RESEND_API_KEY`, `BOOKING_TO_EMAIL` | no | Only for the fallback form |
| `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | no | Only for live reviews (home/05-reviews.md) |

## Scripts
Add `"typecheck": "tsc --noEmit"` to package.json. `npm run build` and `npm run typecheck` must both pass.
