# Bushwick Tattoo — bushwicktattoovirginia.com

One-to-one rebuild of the live Bushwick Tattoo site as a Next.js 15 app (App Router, TypeScript, Tailwind CSS v4, shadcn/ui primitives, lucide-react, Embla). Every page is statically generated; the only server code is the optional `/api/book` fallback route. Built to deploy on Vercel from this repo, with nothing left on GoHighLevel.

## Run it

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run typecheck && npm run lint
```

## Where things are

- `src/content/site.ts`: every string, list, link, hour, FAQ, review, service, gallery image and artist. Edit copy here; components only read from it.
- `src/components/`: one component per section (`shell/`, `home/`, `gallery/`, `artists/`, `services/`, `policy/`, `book/`, `seo/`, `ui/`).
- `src/app/`: the 11 routes plus `not-found.tsx`, `sitemap.ts`, `robots.ts`, icons and `api/book`.
- `src/lib/seo.tsx`: metadata helper, TattooParlor and FAQPage JSON-LD.
- `public/images/`: every image, served locally (no `assets.cdn.filesafe.space`).

Routes: `/`, `/artists`, `/gallery`, `/book`, `/services`, `/contact` (nav label "Policy"), `/tattoo-artists-norfolk-va`, `/traditional-tattoo-shop-norfolk`, `/tattoo-artists-hampton-va`, `/tattoo-artists-chesapeake-va`, `/tattoo-artists-portsmouth-va`, and the 404 page.

## Environment variables

| Name | Required | Use |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | `https://bushwicktattoovirginia.com` |
| `NEXT_PUBLIC_BOOKING_EMBED_URL` | yes | Keep The Fees embed URL. Empty → fallback form |
| `NEXT_PUBLIC_DEPOSIT_URL` | no | Shows a "Pay deposit" button on /book |
| `RESEND_API_KEY`, `BOOKING_TO_EMAIL` | no | Fallback form email delivery |

## Still needed from Jet (search the code for `TODO(jet)`)

- Clean hero art (`public/images/home/hero-machines-rose.jpg`) and CTA background (`public/images/home/cta-shop-bg.jpg`) from the GoHighLevel Media Library, then set `home.hero.image` / `home.cta.image` in `site.ts`. Until then the hero uses a tan-to-dark gradient and the CTA a dark panel.
- Clean before/after originals for the Transformations sliders. The current files are captures from the live slider with the baked-in labels and handle retouched out.
- `public/aftercare.pdf` for the "Download Aftercare PDF" button.
- The real Bushwick Facebook URL (the live link points to another shop's page).
- The real Google review count for the JSON-LD rating.
- Gallery images 19 and 20 duplicate 1 and 2 (kept for a one-to-one build).

## Deploy (Vercel)

1. Vercel → Add New → Project → import this repo (Next.js preset, no build settings to change).
2. Add the environment variables above for Production and Preview.
3. Deploy and check the preview.
4. Only after the preview is approved: Settings → Domains → add `bushwicktattoovirginia.com` and `www.bushwicktattoovirginia.com`, update DNS at the registrar, then submit `/sitemap.xml` in Google Search Console. Cancel GoHighLevel only after exporting media, contacts and anything still in use.

A business site belongs on Vercel Pro (Hobby is for non-commercial use).
