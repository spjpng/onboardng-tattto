---
name: bushwick-tattoo-site
description: Rebuild bushwicktattoovirginia.com (Bushwick Tattoo, Norfolk VA) one-to-one as a Next.js site on GitHub + Vercel, off GoHighLevel. Use when asked to build, recreate, fix or extend the Bushwick Tattoo website. Contains every page, section, interaction, copy string, design token, photo and reference screenshot.
---

# Bushwick Tattoo website: one-to-one rebuild skill

This skill rebuilds the live site **bushwicktattoovirginia.com** exactly as it looks and behaves today, as a Next.js app you own, deployed on Vercel from a GitHub repo. Nothing from GoHighLevel is needed afterwards.

The owner (Jet) built and owns this site. This kit is the full spec of that build.

## How to use this skill (one prompt)

Give the agent this whole folder and say:

> Build the Bushwick Tattoo site using the bushwick-site-skill. Follow SKILL.md from top to bottom, read every referenced file before building that part, and don't stop until the QA checklist passes.

The agent then works through the build order below. Every step points to the one file that fully specifies it.

## Folder map

| Path | What it is |
|---|---|
| `SKILL.md` | This file: entry point, build order, definition of done |
| `references/rules.md` | Non-negotiable rules. Read first, obey always |
| `references/foundation/project-setup.md` | Stack, install commands, folder layout, env vars |
| `references/foundation/design-tokens.md` | Colors, type scale, buttons, pills, grain, glows, motion |
| `references/foundation/layout-shell.md` | Announcement bar, sticky header, mobile menu, footer |
| `references/foundation/content-model.md` | Shape of `src/content/site.ts` (single source of all copy) |
| `references/home/*.md` | One file per home section, in page order (01 to 07) |
| `references/pages/*.md` | Artists, Gallery + lightbox, Book, Services, Policy, SEO landing pages, 404 |
| `references/seo/seo-metadata.md` | Titles, descriptions, canonical, sitemap, robots, JSON-LD |
| `references/assets/assets.md` | Every photo, where it's used, its target file name |
| `references/assets/setup-images.sh` | Copies the photos into `public/images/` with the right names |
| `references/deploy/deploy-vercel.md` | GitHub + Vercel + domain cut-over |
| `references/deploy/ghl-migration.md` | What GoHighLevel did and what replaces each piece |
| `references/qa/verification.md` | Visual diff process and definition of done |
| `references/qa/accessibility.md` | Keyboard, ARIA, Lighthouse targets |
| `references/qa/known-issues.md` | Bugs on the current site and how the rebuild handles each |
| `references/screenshots-index.md` | What each reference screenshot shows |
| `assets/photos/` | Every photo pulled from the live site |
| `assets/screenshots/` | 51 reference screenshots of every page and section |
| `master-prompt.md` | The same spec as one long prompt (backup; this skill supersedes it) |

## Build order

Do these in order. After each step, compare against the listed screenshots at 1440px and 500px wide before moving on.

1. Read `references/rules.md`.
2. `references/foundation/project-setup.md`: create the app, install, folder layout.
3. Run `references/assets/setup-images.sh` to put the photos into `public/images/`.
4. `references/foundation/content-model.md`: create `src/content/site.ts` with every copy string from the section files.
5. `references/foundation/design-tokens.md`: globals.css, Tailwind theme, fonts, button and pill variants, grain, glow, scroll-reveal.
6. `references/foundation/layout-shell.md`: announcement bar, header, mobile menu, footer. Check `home-01-*`, `home-00-mobile-menu-open-500.png`, `home-07-*`, `home-08-*`.
7. Home, section by section:
   - `references/home/01-hero.md`
   - `references/home/02-transformations.md` (uses `references/home/before-after-slider.md`)
   - `references/home/03-cta-banner.md`
   - `references/home/04-featured-work.md`
   - `references/home/05-reviews.md`
   - `references/home/06-military.md`
   - `references/home/07-faq.md`
8. `references/pages/artists.md`
9. `references/pages/gallery.md` (builds the shared `Lightbox` used by Featured Work too)
10. `references/pages/services.md`
11. `references/pages/policy.md` (route `/contact`)
12. `references/pages/book.md`
13. `references/pages/seo-pages.md` (one template, five routes)
14. `references/pages/not-found.md`
15. `references/seo/seo-metadata.md`
16. `references/qa/accessibility.md`, then `references/qa/verification.md` until it passes.
17. `references/deploy/deploy-vercel.md`.

## Routes (11)

`/`, `/artists`, `/gallery`, `/book`, `/services`, `/contact` (nav label "Policy"), `/tattoo-artists-norfolk-va`, `/traditional-tattoo-shop-norfolk`, `/tattoo-artists-hampton-va`, `/tattoo-artists-chesapeake-va`, `/tattoo-artists-portsmouth-va`, plus the 404 page.

## Definition of done

- Every route renders and matches its screenshots at 1440px and 500px (layout, spacing, colors, copy, casing).
- Every interaction in the section files works: announcement crossfade, header scroll state, mobile menu, before/after drag + keyboard, mobile carousel arrows + swipe, featured and gallery lightbox, gallery filter, FAQ accordions, footer map, booking embed.
- No image loads from `assets.cdn.filesafe.space` (GoHighLevel). Everything is in `public/images/`.
- `npm run build` passes with zero errors and zero type errors.
- The checks in `references/qa/verification.md` and `references/qa/accessibility.md` pass.
