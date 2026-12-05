# Rules (read first, obey on every file)

## Fidelity
1. This is a one-to-one rebuild. Match the current site exactly: layout, spacing, colors, copy, letter casing, punctuation, order of sections and items, hover and click behavior.
2. Copy comes only from these files. Do not rewrite, "improve", shorten or add marketing copy. Typos and odd casing in the live copy are kept unless `qa/known-issues.md` says to fix them.
3. Do not invent sections, pages, features, testimonials, prices, artists or images.
4. When a screenshot and a spec number disagree by a few pixels, the screenshot wins. When they disagree on content, the spec wins and you add `// TODO(jet): screenshot differs` beside it.
5. Where a file says "flag", keep current behavior and leave a `// TODO(jet): ...` comment.

## Stack
6. Next.js 15 App Router, TypeScript (strict), Tailwind CSS v4, shadcn/ui, lucide-react, embla-carousel-react. No other UI kit.
7. Every page is statically generated. The only server code allowed is the optional `/api/book` route.
8. Every image uses `next/image` with width/height or `fill` + `sizes`. Hero and logo get `priority`.
9. Fonts via `next/font/google` (Inter). No external font links.
10. Icons only from `lucide-react`.

## Content and data
11. All copy, hours, links, FAQ, reviews, services, gallery and artist data live in `src/content/site.ts`. Components read from it; no copy hard-coded in JSX.
12. Lists (gallery, artists, reviews, FAQ, services) are arrays so Jet can edit them without touching components.

## Assets
13. Images are served from `public/images/` only. `assets.cdn.filesafe.space` may be used as a temporary `remotePatterns` entry during development and must be removed before launch.
14. Keep SEO-friendly file names as listed in `assets/assets.md`.

## Code quality
15. One component per section, named as in the section files, in `src/components/`.
16. Mobile-first Tailwind. The live site already shows its desktop layout at 1000px wide (desktop nav, 3 transformations in a row, two-column artist card), so use `md` (768px) as the desktop breakpoint unless a file says otherwise. Screenshots at 500px show the mobile layout.
17. Nothing may overflow horizontally at 360px wide.
18. No layout shift: reserve image and iframe sizes.
19. Accessibility per `qa/accessibility.md` is required, not optional.

## Safety of the live business
20. Don't change the booking provider. The Keep The Fees embed stays (see `pages/book.md`).
21. Don't add payments, tracking pixels or third-party scripts beyond Vercel Analytics and the Google Maps iframe.
22. Don't point the domain at Vercel until Jet approves the preview (see `deploy/deploy-vercel.md`).
