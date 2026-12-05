# Bushwick Tattoo: master rebuild prompt (Next.js + GitHub + Vercel)

Paste everything below the line into Claude Code (or any coding agent) in an empty folder. Put the screenshot folder (`screenshots/`) next to it so the agent can look at every section while it builds.

---

## 0. Role and goal

You are rebuilding the live website **bushwicktattoovirginia.com** (Bushwick Tattoo, an American Traditional tattoo shop in Norfolk, VA) so it no longer depends on GoHighLevel. The new site must look and behave **pixel-for-pixel like the current one** at desktop (1440px) and mobile (390 to 500px). Reference screenshots for every page and section are in `./screenshots/` (file names are `page-section-width.png`). Open and compare against them after each page you build.

The current site is a React single-page app built with Tailwind + shadcn/ui (Radix toaster, sonner, embla carousel, accordion). Rebuild it as:

- **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui** (accordion, button, carousel/embla, dialog, sheet)
- `lucide-react` for every icon
- `next/image` for every image, `next/font` for fonts
- Static generation for every page (no server needed except the optional booking API route)
- Deploy target: **Vercel**, repo on **GitHub**

Do not invent new sections, copy or features. Where this prompt says "flag", leave a `// TODO(jet):` comment and keep the current behavior.

## 1. Project setup

1. `npx create-next-app@latest bushwick-tattoo --ts --tailwind --app --eslint --src-dir --import-alias "@/*"`
2. `npx shadcn@latest init` (style: new-york, base color: neutral, CSS variables: yes), then add `button accordion carousel dialog sheet`.
3. `npm i lucide-react embla-carousel-react @vercel/analytics`
4. Folder layout:
   - `src/app/(site)/layout.tsx` shared shell (announcement bar, header, footer)
   - `src/app/page.tsx`, `artists/`, `gallery/`, `book/`, `services/`, `contact/`, plus the 5 SEO pages (section 9)
   - `src/components/` one file per section component named below
   - `src/content/site.ts` every piece of copy, hours, FAQ, reviews, gallery list, services list, SEO page copy (single source of truth)
   - `public/images/` all images (section 11)
5. `next.config.ts`: `images.remotePatterns` for `assets.cdn.filesafe.space` **only as a temporary fallback** while images are still on GoHighLevel; final build must serve every image from `/public/images`.

## 2. Design tokens

Put these in `globals.css` as CSS variables and Tailwind theme colors.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#121212` (page), sections alternate with `#171717` | page and section backgrounds |
| `--bg-header` | `#141414` | sticky header |
| `--footer` | `#000000` to `#040002` with a faint crimson radial glow bottom-center | footer |
| `--fg` | `#F7F5F0` (off-white, warm) | headings, main text |
| `--muted` | `#A3A3A3` | paragraphs, sub-copy |
| `--crimson` | `#970C1C` | primary buttons, announcement bar, active pills |
| `--crimson-text` | `#9F0C1D` | red headings (footer h4s, policy subheads), active nav link, phone number |
| `--gold` | `#E6AF07` | review stars |
| `--card-light` | `#F8F6F1` | review cards |
| `--tile` | `#D6D3CD` (desktop) / about `#C4C2BE` (mobile shows a slightly darker grey) | service tiles |
| `--border` | `rgba(255,255,255,0.08)` | hairlines between sections, header bottom border |
| `--credit` | `#F97316` | "Site built by" footer credit |

Subtle grain: sections have a very faint noise/grain texture over the dark background (visible in screenshots). Recreate with a tiny tiled noise PNG at about 4% opacity, or an SVG `feTurbulence` overlay.

Section dividers: each home section is separated by a 1px `--border` line. Several sections (Transformations, FAQ, footer) have a soft dark-crimson radial gradient glow at the bottom (`radial-gradient(ellipse at 50% 100%, rgba(151,12,28,0.18), transparent 60%)`).

**Typography**
- Font: **Inter** (via `next/font/google`), weights 400, 500, 600, 700, 800, 900.
- Section H2s: uppercase, weight 700, letter-spacing `0.12em` to `0.15em`, about 28px desktop / 26px mobile, centered, `--fg`.
- Page H1s (Our Artists, Gallery, Our Services, Contact & Policy, Request Your Appointment): uppercase, weight 700, letter-spacing `0.12em`, about 48px desktop / 40px mobile, centered.
- Home hero H1: weight 900, uppercase, very tight tracking (`-0.04em`), about 96px desktop / 44px mobile, line-height 0.95.
- SEO page H1s: same treatment as the home hero H1 but about 56px desktop / 44px mobile, left-aligned.
- Body: 16 to 18px, `--muted`, line-height 1.6.
- Buttons: uppercase, weight 700, letter-spacing `0.04em`, 15px.

**Buttons**
- Primary: bg `--crimson`, text white, radius 8px, padding 16px 30px, hover slightly lighter crimson plus `translateY(-1px)`.
- Outline: transparent bg, 1px `--crimson` border, text `--crimson`, radius 8px, same size; hover fills crimson with white text.
- Header "BOOK NOW": primary, smaller (padding 10px 16px, 14px text).
- Pills (footer area links, gallery filters): rounded-full, 1px border `rgba(255,255,255,0.12)`, bg `#151515`, uppercase 11 to 12px, letter-spacing `0.08em`, muted text; active filter pill is solid crimson with white text.

**Motion**
- Sections fade/slide in on scroll (opacity 0 to 1, translateY 24px to 0, 600ms ease-out, once). Use IntersectionObserver or `framer-motion` `whileInView`.
- Announcement bar text alternates (see 3.1).
- Header becomes translucent with backdrop blur once you scroll; the announcement bar collapses away on scroll down.

## 3. Global shell (every page)

### 3.1 Announcement bar
- Full-width strip, bg `--crimson`, height about 34px, centered white 14px medium text, the whole strip is a link to `/book`.
- Text alternates between **"Now booking in Norfolk, VA"** and **"Walk-ins welcome · Tap to book."** (crossfade every ~4s).
- Hides when the user scrolls down past the top; returns at the very top.

### 3.2 Header (sticky)
- Sticky `top-0`, bg `--bg-header` (becomes `rgba(20,20,20,0.85)` + `backdrop-blur` when scrolled), 1px bottom border `--border`, height about 78px desktop / 80px mobile, z-50.
- **Desktop (lg and up)**, left to right:
  - Logo link to `/`: shield logo image (about 40x46px, alt "Bushwick Tattoo Logo") + text **"BUSHWICK TATTOO"** (white, 24px, weight 700, letter-spacing `0.1em`).
  - Right cluster: a two-line block right-aligned: "8012 Hampton Blvd, Norfolk, VA 23505" (white, 12px) over "(757) 559-4384" (`--crimson-text`, 12px); then a 1px vertical divider (about 28px tall); then nav links **Home `/`, Artists `/artists`, Gallery `/gallery`, Book `/book`, Services `/services`, Policy `/contact`** (15px, `#D4D4D4`, gap 32px, active link `--crimson-text`, hover white); then the **BOOK NOW** button to `/book`.
- **Mobile (below lg)**: logo image only, centered; hamburger icon button on the right (lucide `Menu`, white). When scrolled, the hamburger gets a 1px white rounded-md border box (see `home-02-transformations-mobile-500.png`).
- **Mobile menu**: tapping the hamburger expands a panel directly under the header (not an overlay), same dark bg, and swaps the icon to `X`. Contents, left-aligned with 16px padding: address (white 15px) and phone (`--crimson-text`), a hairline divider, then the six nav links stacked (18px, 44px rows, active one crimson), then a full-width primary **BOOK NOW** button. Tapping a link closes the panel. See `home-00-mobile-menu-open-500.png`.

### 3.3 Footer
- bg black with crimson radial glow, padding 64px top.
- **Desktop**: 4 columns (max-w-7xl). **Mobile**: stacked.
- Column headings are h4, uppercase, 15px, weight 700, letter-spacing `0.08em`, `--crimson-text`.
  1. **BUSHWICK TATTOO**: "Premium custom tattoos in the heart of Norfolk. Walk-ins welcome, appointments preferred. Bold lines, bright colors, built to last."
  2. **CONNECT**: a row of three icon links (lucide `Instagram`, `Facebook`, `Mail`, white 24px): Instagram `https://instagram.com/bushwicktattoo`, Facebook (flag: current link points to another shop's page, `electricgorillatattoo`; put `TODO(jet)` and use the real Bushwick page), Email `mailto:bushwicktattoova@gmail.com`. Below: "(757) 559-4384" as `tel:7575594384`, then "Policies & Aftercare" linking to `/contact`. Text links 15px `#D4D4D4`.
  3. **LOCATION & HOURS**: list, one per line: 8012 Hampton Blvd / Norfolk, VA 23505 / Sun: 11:00 AM - 8:00 PM / Mon: Closed / Tue - Thu: 11:00 AM - 8:00 PM / Fri: 12:00 PM - 9:00 PM / Sat: 10:00 AM - 9:00 PM.
  4. **FIND US**: "Open in Maps" text link to `https://maps.google.com/?q=8012+Hampton+Blvd,+Norfolk,+VA+23505` (new tab), then a Google Maps embed iframe (rounded 12px, about 220px tall, full column width) centered on the shop (place "Bushwick tattoo", lat 36.926545, lng -76.31712). Use `https://www.google.com/maps?q=8012+Hampton+Blvd,+Norfolk,+VA+23505&output=embed` or the Maps Embed API with the Place ID.
- Below the columns, centered pill row: **Norfolk** `/tattoo-artists-norfolk-va`, **Hampton** `/tattoo-artists-hampton-va`, **Chesapeake** `/tattoo-artists-chesapeake-va`, **Portsmouth** `/tattoo-artists-portsmouth-va`, **Traditional Tattoo Shop** `/traditional-tattoo-shop-norfolk`.
- Hairline divider, then bottom row (desktop: space-between; mobile: centered stacked): "© {current year} Bushwick Tattoo. All rights reserved." (muted 14px) and "Site built by SRTXRP.com 🧡" in `--credit`, linking to `https://srtxrp.com`.

### 3.4 404 page
`not-found.tsx`: keeps header/footer; main area bg `#222` full viewport height, centered: "404" (white, 36px, bold), "Oops! Page not found" (muted 20px), "Return to Home" (crimson, underlined) to `/`. Set `noindex`.

## 4. Home `/`

Meta title: **"Bushwick Tattoo — American Traditional Tattoo Shop in Norfolk, VA"**. Description: "American traditional tattoos in Norfolk, VA. Bold lines, clean color, lasting impressions. We offer color ink, sleeve tattoos, cover-ups, reworkings, and traditional Asian tattoos. Walk-ins welcome." OG description ends "...Walk-ins welcome. Serving Hampton Roads and the 757." OG/Twitter image: hero/og image (`/images/og.jpg`), Twitter card `summary_large_image`. Geo meta: `geo.region` US-VA, `geo.placename` Norfolk, `ICBM` 36.926549, -76.319695.

### 4.1 Hero (`home-01-hero-desktop.png`, `home-01-hero-mobile-500.png`)
- Full-bleed, min-height about 85vh desktop. Background image (alt "Custom tattoo shop in Norfolk, VA - Bushwick Tattoo."): illustrated crossed tattoo machines with a red rose on a warm tan/khaki background. Overlay: vertical gradient from `rgba(0,0,0,0.0)` at top to `#121212` at bottom, plus a left-side darkening on desktop.
- Content is **left-aligned on desktop** (container left padding about 86px, max-width about 800px) and **centered on mobile**.
- Badge pill: "EST. JULY 2026 · NORFOLK, VA" (rounded-full, bg `rgba(0,0,0,0.55)`, white 14px bold, letter-spacing `0.1em`, padding 6px 14px).
- H1, two lines: **"NORFOLK'S BEST" / "TATTOO SHOP."** (weight 900, about 96px, tracking -0.04em, `--fg`).
- Outline wordmark: **"BUSHWICK TATTOO"** about 72px desktop / 26px mobile, weight 800, letter-spacing `0.12em`, transparent fill with a 1.5px `rgba(255,255,255,0.35)` text-stroke (`-webkit-text-stroke`).
- Paragraph (muted, 20px desktop / 15px mobile): "Specializing in American Traditional tattoo Artist Norfolk, VA. Walk-ins welcome. Serving Hampton Roads and the 757."
- Tag row (uppercase 14px, weight 700, letter-spacing `0.12em`, `#BDBDBD`): "AMERICAN TRADITIONAL" `✕` "BOLD LINES" `✕` "CLEAN COLOR"; the `✕` separators are `--crimson`.
- Buttons (side by side; on mobile each takes half the width): primary **"BOOK A TATTOO"** to `/book`; outline **"TATTOO ARTISTS"** to `/artists` (keep the exact label text "tattoo Artists" in the markup with `uppercase` styling, so it renders upper-case as now).

### 4.2 Transformations (`home-02-transformations-desktop.png`, mobile versions)
- Section bg `#121212` with crimson bottom glow, padding 80px 0.
- H2 "TRANSFORMATIONS" + sub-copy (muted 18px, max-w-2xl, centered): "Slide to see the transformation. We specialize in breathing new life into old tattoos, covering them completely, or creating custom masterpieces."
- Embla carousel of 3 slides: **Custom**, **Reworks**, **Cover-Ups**. Each slide: an H3 above (uppercase, 20px, weight 700, tracking `0.12em`, centered) and a **before/after comparison slider** below it.
  - Desktop (lg): all 3 slides visible in a row (each about 360x360, gap 16px); carousel arrows hidden.
  - Mobile: one slide per view (full width, square about 1:1, slightly peeking next slide), with two circular arrow buttons centered below (40px): Previous (dark `#1A1A1A`, white arrow-left, disabled at start with 40% opacity) and Next (crimson, white arrow-right). Swipe works too.
- **Comparison slider** (build `BeforeAfter.tsx`): rounded 12px, `overflow-hidden`, two stacked images; the "after" image is clipped with `clip-path: inset(0 0 0 X%)`. A 3px white vertical line at X% with a 44px white circular handle in the middle containing lucide `ChevronLeft` + `ChevronRight` (black). Start at 50%. Drag with pointer events (mouse + touch), keyboard arrows move 5%. Labels: top-left pill "BEFORE" (bg `rgba(0,0,0,0.7)`, white, 12px bold uppercase), top-right pill "AFTER" (bg `--crimson`, white). Dragging must not scroll the carousel (stopPropagation on the handle).
- Per the original build notes, this section is meant to sit before the booking CTA so visitors see the work first.

### 4.3 CTA banner
- Full-width, about 380px tall, background photo (alt "Bushwick Tattoo Shop Background in Norfolk VA", dark shop interior) under a `rgba(18,18,18,0.85)` overlay, slight blur.
- Centered H2 "READY FOR YOUR NEXT PIECE?" (36px), paragraph (muted 20px, max-w-xl): "Looking for a 757 tattoo artist? Fill out our consultation form to get started. We'll match you with the perfect artist for your vision." Primary button **"BOOK NOW"** to `/book`.

### 4.4 Featured Work
- H2 "FEATURED WORK", sub-copy: "Follow us on Instagram for daily updates from our Hampton Roads tattoo shop".
- **Edge-to-edge** 4-column grid on desktop (no side padding, 4px gaps, square tiles, 12px radius); 2x2 on mobile. Images, alts "Featured custom tattoo work 1 by Bushwick Tattoo artists in Norfolk VA" through "...work 4...": (1) black-and-grey hannya mask, (2) red roses with "KEN / MOM / LIAM / AIDAN" banner sleeve, (3) black panther on forearm, (4) black-and-grey skull with flat cap. Tiles are clickable: open the shared lightbox (section 6) on click; hover scales the image to 1.05.
- Two outline buttons centered below, stacked on mobile: **"VIEW FULL GALLERY"** to `/gallery`, and **"FOLLOW @BUSHWICKTATTOO"** with a lucide `Instagram` icon, to `https://instagram.com/bushwicktattoo` (new tab).

### 4.5 Client Reviews
- H2 "CLIENT REVIEWS", five gold stars (24px, lucide `Star` filled `--gold`), "5.0 Average on Google" (muted 16px).
- 3 cards in a row on desktop, stacked on mobile. Card: bg `--card-light`, radius 12px, padding 24px, 1px `#E5E2DA` border. Inside: 5 small gold stars (16px), italic quote in `#2A2A2A` 17px with straight double quotes, reviewer name uppercase bold 14px `#111`, letter-spacing `0.06em`.
  1. "If you’re looking for quality work and a professional environment, this is definitely the place to go. I’ll 100% be coming back for more work and recommending this shop to anyone looking to get tattooed." **ERIC SPRIGGS**
  2. "Had an amazing experience at Bushwick Tattoo Shop! The artists are insanely talented and really take the time to understand your vision. The shop is clean, professional, and has a great vibe. I felt comfortable the entire time and couldn’t be happier with how my tattoo turned out. Definitely coming back!" **D HOOP**
  3. "Highly recommend! Very professional and clean work. You won’t be disappointed" **Z DUNNAH**
- Reviews are static in the current build. Keep them static in `site.ts`; optionally add `src/lib/reviews.ts` that fetches the Google Places API (`places/{id}?fields=rating,reviews`) at build time with ISR (`revalidate: 86400`) and falls back to the static list if no `GOOGLE_PLACES_API_KEY` is set.

### 4.6 Military Discounts (`home-05-military-discounts-desktop.png`)
- Two columns on desktop (image left about 360px wide, text right), stacked and centered on mobile.
- Image: vintage poster "MILITARY ANNOUNCEMENT" with a black cat in a US Navy uniform (alt "Bushwick Tattoo Military Discount"), slight shadow.
- H2 "MILITARY DISCOUNTS" (left-aligned on desktop), paragraph: "We salute your service. Bushwick Tattoo is proud to offer military discounts to all active and veteran armed forces members. Just present your valid Military ID at your appointment." Primary button **"BOOK A TATTOO"** to `/book` (full width on mobile).

### 4.7 FAQ
- H2 "FREQUENTLY ASKED QUESTIONS", sub-copy "Everything you need to know before your appointment". Bottom crimson glow.
- shadcn Accordion, `type="single" collapsible`, max-w-3xl. Each trigger: uppercase 16 to 18px weight 700, letter-spacing `0.06em`, `--fg`, with a **`+` icon on the right that rotates 45° into an `×` when open**; rows separated by hairlines; answer text muted 16px.
  1. Do you take walk-ins? → "Yes! If you're looking for a walk-in tattoo Norfolk shop, we accept walk-ins based on artist availability. However, we highly recommend booking an appointment to guarantee your spot."
  2. How much is the shop minimum? → "Our shop minimum is $100. Final pricing depends on the size, detail, and placement of the tattoo."
  3. Do I need to leave a deposit? → "Yes, a non-refundable deposit is required to secure all appointments. The deposit goes towards the final cost of your tattoo."
  4. How should I prepare for my appointment? → "Get a good night's sleep, eat a solid meal beforehand, stay hydrated, and wear comfortable clothing that allows easy access to the area being tattooed."
  5. Do you offer military discounts? → "Yes! We proudly offer a military discount to all active duty and veteran armed forces members. Just show your valid Military ID at the time of your appointment."
- Emit `FAQPage` JSON-LD for these.

## 5. Artists `/artists`

Title: "Our Artists | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA".
- H1 "OUR ARTISTS", sub-copy: "Meet the talented team behind Bushwick Tattoo. Each artist brings their own unique style and expertise."
- Artist data lives in `site.ts` as an array (one artist today, built to scale).
- **Desktop card**: two columns. Left: large portrait (about 590x590, radius 12px; posterized black-and-white portrait wearing a crown, alt "BigDaddyJaz - Tattoo Artist at Bushwick Tattoo Norfolk VA"). Right, vertically centered: H2 **"BIGDADDYJAZ"** (40px, tracking `0.06em`), a tag "AMERICAN TRADITIONAL" (crimson text, 1px crimson border, tinted bg `rgba(151,12,28,0.12)`, uppercase 14px, letter-spacing `0.12em`, padding 6px 10px), bio (muted 18px): "BigDaddyJaz specializes in bold lines, clean color, and timeless American traditional designs. With years of experience, he creates custom pieces built to last a lifetime." and a primary button **"BOOK WITH BIGDADDYJAZ"** to `/book`.
- **Mobile card** (`artists-01-card-mobile-500.png`): compact row inside a bordered rounded card: 80px square thumbnail, name (uppercase 18px bold) with "AMERICAN TRADITIONAL" under it (crimson 10px, wide tracking), no bio, and a small primary **"BOOK"** button on the right.

## 6. Gallery `/gallery`

Title: "Tattoo Portfolio & Gallery | American Traditional Tattoos in Norfolk, VA | Bushwick Tattoo Norfolk VA".
- H1 "GALLERY", sub-copy "A selection of our recent work. Follow us on Instagram for daily updates."
- Filter pills: **ALL** (active, crimson) and **JAZ**. Filtering is client-side by `artist` field (all current images are Jaz's, so both filters show the same set; keep the mechanism).
- Grid: 3 columns desktop (max-w-6xl, gap 8px), 2 columns mobile, square tiles (`object-cover`), no radius. Hover: dark overlay `rgba(0,0,0,0.5)` fades in with centered "View" text (white, uppercase, tracking).
- Click opens a **lightbox** (shadcn Dialog): black 90% backdrop, image centered `max-h-[85vh]` `object-contain`, alt "Enlarged tattoo view", round close button (lucide `X`) top-right; Esc and backdrop click close it. Add left/right arrows and keyboard arrow navigation (new, small enhancement; keep it subtle).
- Images in this order (alt = "{name} tattoo by Bushwick Tattoo Norfolk VA"): Gorilla ice cream cone, Tiger head, Traditional dagger, Traditional lady head, Viking skull, Traditional pinup, Alien biomech, Wizard, Traditional lady head with rose, Traditional ship, Moose, Traditional panther head, Black and grey portrait, Skeleton lovers tarot card, Geometric elephant, Traditional lantern, Japanese koi fish, Skull with flames, Gorilla ice cream cone, Tiger head, Jellyfish, Gorilla with dagger, Jellyfish, Samurai frog, Hannya mask, Flaming skull, Floral lamp (27 tiles).
- Flag: entries 19, 20 and 23 are duplicates of 1, 2 and 21. Keep the list data-driven so Jet can remove them; add `TODO(jet)`.
- File names should stay SEO-friendly, e.g. `/images/gallery/gorilla-ice-cream-cone-tattoo-norfolk-va.jpg`.

## 7. Book `/book`

Title: "Book a Tattoo in Norfolk, VA | Bushwick Tattoo".
- H1 "REQUEST YOUR APPOINTMENT", sub-copy "Fill out the form below and we'll get back to you to confirm your session."
- **Booking form**: the current form is an embedded iframe from **Keep The Fees** (a booking/deposit service, not GoHighLevel). Keep it: render the Keep The Fees embed in a rounded white card (max-w-2xl on desktop, full width with 16px margins on mobile, auto height). Booking URL: `https://app.keepthefees.com/s/3KCNNX`. Use it as the default for `NEXT_PUBLIC_BOOKING_EMBED_URL` (`process.env.NEXT_PUBLIC_BOOKING_EMBED_URL ?? "https://app.keepthefees.com/s/3KCNNX"`), and confirm on /book that the form shows Bushwick Tattoo. For reference, the embed looks like this:
  - Card header: business logo, "Request an Appointment", "Bushwick Tattoo".
  - Stepper: (1) Your Info, (2) Questions.
  - Step 1 "Tell us about yourself / Fields marked with * are required": First Name*, Last Name*, Email*, Phone* (placeholders "First name", "Last name", "your@email.com", "(555) 555-5555"), SMS consent text, an optional "Text me occasional offers & promotions" checkbox, "Powered by Keep The Fees", **Continue** button.
  - Step 2 was not captured.
- Also build a fallback `BookingForm.tsx` (not shown unless `NEXT_PUBLIC_BOOKING_EMBED_URL` is empty) with the same 2-step look: step 1 fields above; step 2 fields: placement, size (select), style, description (textarea), reference images (file upload, optional), preferred artist (select from artists), preferred days. Submits to `app/api/book/route.ts`, which validates with zod and emails the shop via **Resend** (`RESEND_API_KEY`, `BOOKING_TO_EMAIL`), then shows a sonner toast "Request sent! We'll be in touch to confirm your session." Do **not** add payment; deposits stay with Keep The Fees (or a Stripe Payment Link in `NEXT_PUBLIC_DEPOSIT_URL`, shown as a "Pay deposit" outline button only if set).
- Below the form: the same **Transformations** section component as the home page.
- Then **"BOOKING FAQ"** (sub-copy "Everything you need to know before your appointment"), same accordion style:
  1. Is a deposit required to book? → "Yes. A non-refundable deposit is required to secure every appointment. Your deposit goes directly toward the final cost of your tattoo."
  2. How far out should I book? → "We recommend booking at least 2-4 weeks in advance for custom work, especially for larger pieces. Walk-ins are welcome based on artist availability, but an appointment guarantees your spot."
  3. Do I need a consultation first? → "For custom designs, cover-ups, and larger pieces, yes. A consultation lets us understand your vision, assess placement, and give you an accurate quote. Smaller flash pieces can often be booked directly."
  4. Do you take walk-ins? → (same answer as home FAQ 1)
  5. How should I prepare for my appointment? → (same as home FAQ 4)
  6. What should I bring to my appointment? → "Bring a valid government-issued ID, your reference images or ideas, comfortable clothing, and a snack and water. If you're claiming a military discount, bring your Military ID."
  7. How much do tattoos cost? → "Our shop minimum is $100. Final pricing depends on size, detail, placement, and the artist. We'll give you a clear quote during your consultation so there are no surprises."
  8. What is your aftercare process? → "We'll walk you through full aftercare at the end of your session and send you home with detailed instructions. Keep it clean, moisturized, and out of direct sunlight while it heals."

## 8. Services `/services` and Policy `/contact`

### Services
Title: "Our Services | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA".
- H1 "OUR SERVICES", sub-copy "Expert tattoo services tailored to your vision. Walk-ins welcome, appointments preferred."
- Grid of 12 tiles: 3 columns desktop (max-w-5xl, gap 24px), 1 column mobile (gap 24px). Tile: bg `--tile`, radius 12px, height about 100px, centered uppercase text 16 to 18px weight 700, tracking `0.06em`, color `#1A1A1A`. Hover lifts 2px with a soft shadow. Tiles (h3), in order: Color ink tattoos, Male tattoos, Old-fashioned tattoos, Polynesian tribal tattoos, Sleeve tattoos, Tattoo aftercare, Tattoo cover-ups & reworkings, Tattoo design, Tattoo finishing, Tattoos, Tattoo touch-ups, Traditional Asian tattoos.
- Then centered H2 "READY TO GET STARTED?" and primary button **"BOOK A CONSULT"** to `/book`.

### Policy (route `/contact`, nav label "Policy")
Title: "Contact & Policies | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA".
- H1 "CONTACT & POLICY", sub-copy "Everything you need to know before your appointment."
- Two columns desktop (max-w-6xl, gap 64px), stacked mobile. Each column starts with an H2 (left-aligned, 32px, tracking `0.1em`) and a hairline under it.
- **Left: "GET IN TOUCH"**: rows with a crimson outline icon (lucide `MapPin`, `Clock`, `Phone`, `CircleAlert`, 24px) and a white uppercase 16px bold label:
  - LOCATION: 8012 Hampton Blvd / Norfolk, VA 23505
  - HOURS: Sun 11:00 AM-8:00 PM / Mon Closed / Tue-Thu 11:00 AM-8:00 PM / Fri 12:00 PM-9:00 PM / Sat 10:00 AM-9:00 PM
  - PHONE: (757) 559-4384 (make it a `tel:` link; it is plain text today)
  - AMENITIES & INFO (14px list): Wheelchair accessible parking / Free Wi-Fi / Free parking lot / Accepts debit/credit (Visa, Amex, Mastercard) / Onsite services only (No delivery)
  - Below: a Google Maps Places embed card (grayscale filter `grayscale(1)`, radius 12px, about 300px tall) for "Bushwick tattoo".
- **Right: "SHOP POLICIES"**: subheads uppercase 20px weight 700 `--crimson-text`, body muted 17px:
  - DEPOSITS: "A non-refundable deposit is required to secure all appointments. The deposit amount varies based on the size and complexity of the piece, and goes towards the final cost of your tattoo."
  - CANCELLATIONS & RESCHEDULING: "We require at least 48 hours notice to reschedule your appointment. If you cancel or reschedule with less than 48 hours notice, or if you no-show, you will forfeit your deposit."
  - DESIGN PROCESS: "Custom designs are typically shown on the day of the appointment. Minor changes can be made at that time. Major redesigns may require a reschedule and a new deposit."
  - AGE & ID REQUIREMENTS: "You must be 18 years or older to get tattooed. A valid, government-issued photo ID is required at the time of your appointment. No exceptions."
  - AFTERCARE card: 1px crimson border, bg `rgba(151,12,28,0.08)`, radius 12px, padding 24px. Subhead "AFTERCARE", text "Proper aftercare is essential for a beautiful, long-lasting tattoo. We provide detailed printed instructions after your session." and an outline button with lucide `Download` icon **"DOWNLOAD AFTERCARE PDF"** that fills crimson on hover. Flag: on the current site this button does nothing. Make it a real `<a href="/aftercare.pdf" download>` and add `TODO(jet): add public/aftercare.pdf`.
- Fix: the current mobile Policy page scrolls sideways (something is wider than the screen). Make sure nothing overflows at 375px (`overflow-x-hidden` on body is not the fix; constrain the map/iframe widths).

## 9. Local SEO pages

All five use one template component `SeoLandingPage` (see `seo-*.png`):
- Centered column max-w-3xl, padding-top 96px.
- H1: home-hero style (weight 900, uppercase, tracking -0.04em, about 56px desktop / 44px mobile, left-aligned, `--fg`).
- Three paragraphs, muted 18px, line-height 1.6, no extra gap between them (they run as one block).
- A row of 4 rounded (12px) black-and-white images, 4 columns desktop / 2 columns mobile, square: hannya mask, roses/script sleeve, panther, skull with cap. Alt: "American Traditional tattoo, {City} VA".
- Primary button **"BOOK YOUR SESSION TODAY"** to `/book`, centered.
- Hairline, then H3 "SERVICE AREAS" and a row of text links: Home `/`, Norfolk Artists `/tattoo-artists-norfolk-va`, Norfolk Traditional Shop `/traditional-tattoo-shop-norfolk`, Hampton Artists `/tattoo-artists-hampton-va`, Chesapeake Artists `/tattoo-artists-chesapeake-va`, Portsmouth Artists `/tattoo-artists-portsmouth-va`.

| Route | Title | H1 |
|---|---|---|
| `/tattoo-artists-norfolk-va` | Tattoo Artists Norfolk VA \| Traditional Tattoo Shop \| Bushwick Tattoo | Tattoo Artists in Norfolk, VA |
| `/traditional-tattoo-shop-norfolk` | Traditional Tattoo Shop Norfolk VA \| Bushwick Tattoo | Norfolk's Traditional Tattoo Shop |
| `/tattoo-artists-hampton-va` | Tattoo Artists Hampton VA \| Bushwick Tattoo | Tattoo Artists Serving Hampton, VA |
| `/tattoo-artists-chesapeake-va` | Tattoo Artists Chesapeake VA \| Bushwick Tattoo | Tattoo Artists Serving Chesapeake, VA |
| `/tattoo-artists-portsmouth-va` | Tattoo Artists Portsmouth VA \| Bushwick Tattoo | Tattoo Artists Serving Portsmouth, VA |

**Norfolk copy**
1. Finding the right tattoo artist in Norfolk, VA means looking for experience, a solid portfolio, and an environment where you feel comfortable. At Bushwick Tattoo, our artists bring years of NYC-trained expertise right to the heart of Norfolk. Whether you are a local resident near ODU, stationed at Naval Station Norfolk, or just passing through the 757, our shop is designed to deliver world-class American Traditional tattoos.
2. Our team specializes in bold lines, heavy black shading, and bright, saturated colors that stand the test of time. We believe that a great tattoo starts with a great consultation, which is why our tattoo artists in Norfolk take the time to understand your vision. From classic sailor designs like eagles, panthers, and roses to custom pieces tailored specifically for your body flow, we ensure every piece is executed with precision.
3. We pride ourselves on maintaining a pristine, sterile environment while keeping the classic, welcoming vibe of a traditional street shop. Walk-ins are always welcome, but we highly recommend booking an appointment to secure your spot with one of our highly sought-after artists. If you're searching for top-tier tattoo artists in Norfolk, VA who respect the craft and history of tattooing, you've found your home at Bushwick Tattoo.

**Traditional shop copy**
1. When you step into Bushwick Tattoo, you're walking into Norfolk's premier traditional tattoo shop. We are dedicated to the roots of tattooing, focusing heavily on the American Traditional style that has defined the industry for decades. Located conveniently on Hampton Blvd, our shop is a beacon for those who appreciate bold, readable, and enduring artwork.
2. Our philosophy is simple: tattoos should look like tattoos. We use thick, solid outlines, heavy black whip shading, and a classic color palette of rich reds, greens, and yellows. This approach ensures that your piece won't just look good when you leave the shop, but will remain striking and legible for the rest of your life. As a dedicated traditional tattoo shop in Norfolk, VA, we have walls covered in hand-painted flash, ready to be tattooed exactly as intended.
3. Beyond the art, we prioritize the experience. We've built an atmosphere that is clean, professional, and entirely free of ego. Whether you're coming in for your first small piece or starting a full traditional sleeve, you'll be treated with respect. If you're in the Hampton Roads area and looking for a traditional tattoo shop that honors the craft with every needle drop, Bushwick Tattoo is your destination.

**Hampton copy**
1. If you live in Hampton and are searching for a truly exceptional tattoo experience, making the short drive across the water to Bushwick Tattoo is well worth your time. Our tattoo artists serving Hampton, VA are dedicated professionals with deep roots in the NYC tattoo scene, bringing a level of craftsmanship and design expertise that is hard to find locally.
2. We specialize in American Traditional tattooing, a style renowned for its bold aesthetic and longevity. While there are many shops in the Peninsula area, our clients from Hampton specifically seek us out for our clean lines, vibrant color packing, and commitment to the traditional aesthetic. From custom flash pieces to large-scale backpieces and sleeves, our artists have the skill set to bring your ideas to life flawlessly.
3. We know that crossing the HRBT can be a trip, which is why we ensure that every client from Hampton is treated with the utmost respect and gets the highest quality work possible. Our Norfolk studio is sterile, welcoming, and packed with inspiration. Don't settle for less when it comes to permanent art. Come see why so many Hampton residents trust our tattoo artists for their most important pieces.

**Chesapeake copy**
1. For residents of Chesapeake looking for premium tattoo artistry, Bushwick Tattoo offers an unparalleled experience just a short drive away in Norfolk. Our tattoo artists serving Chesapeake, VA are highly skilled professionals who bring authentic, NYC-trained techniques to the Hampton Roads region. We specialize in tattoos that are built to last a lifetime.
2. At the core of our work is the American Traditional style. This means bold, unwavering black outlines, solid color saturation, and striking designs that are instantly recognizable from across the room. Whether you are from Great Bridge, Greenbrier, or Deep Creek, making the trip to our studio ensures you are getting tattooed by artists who respect the heritage of the craft. We handle everything from classic flash to custom-drawn pieces tailored to your specific ideas.
3. We understand that choosing a tattoo artist is a big decision. That's why we maintain a spotless, welcoming environment where you can discuss your ideas openly. Our clients from Chesapeake appreciate our straightforward pricing, professional attitude, and the sheer quality of our finished work. Reach out today to schedule a consultation and start planning your next great piece of art.

**Portsmouth copy**
1. Just across the river from Portsmouth lies Bushwick Tattoo, home to some of the most dedicated tattoo artists in the 757 area. Our artists serving Portsmouth, VA, bring an elite level of NYC-trained artistry directly to our Hampton Roads clients. We focus on delivering tattoos that are visually striking, expertly applied, and designed to age beautifully.
2. Our shop specializes in the American Traditional style. If you love the look of bold, black outlines, heavy whip shading, and intense, solid colors, you are in exactly the right place. From classic daggers, skulls, and roses to completely custom ideas rendered in a traditional aesthetic, our artists have the experience to execute your vision perfectly. Clients from Portsmouth consistently make the short trip through the Midtown Tunnel because they know we don't cut corners.
3. We pride ourselves on running a clean, welcoming, and highly professional studio. Whether you are looking to get your very first tattoo or you are a seasoned collector looking to add a major piece to your collection, our team is here to help. Book a consultation today and let's create a piece of art you'll be proud to wear forever.

## 10. SEO, metadata and structured data

- Per-page `metadata` exports with the titles above, a description, `alternates.canonical` set to the **production domain** (`https://bushwicktattoovirginia.com/...`). Flag: the current site's canonical and og:url still point at an old preview domain; this rebuild fixes that.
- `app/sitemap.ts` listing all 11 routes on the production domain (the current sitemap uses a misspelled domain with three t's; fix it). `app/robots.ts` allowing all and pointing to the sitemap.
- JSON-LD in the root layout: `TattooParlor` (subtype of LocalBusiness) with name "Bushwick Tattoo", address 8012 Hampton Blvd, Norfolk, VA 23505, US; telephone +1-757-559-4384; email; geo 36.926549, -76.319695; `openingHoursSpecification` matching the hours (Mon closed); `priceRange` "$100+"; `sameAs` Instagram; `aggregateRating` 5.0 from Google.
- FAQPage JSON-LD on `/` and `/book`.
- Keywords meta (home): the 12 services.
- Favicon/app icons from the shield logo (`app/icon.png`, `apple-icon.png`).
- `@vercel/analytics` `<Analytics />` in the root layout.

## 11. Images and assets (must be done before cancelling GoHighLevel)

Every image on the current site is hosted on GoHighLevel's media CDN (`assets.cdn.filesafe.space/hdO7inrCGAyBzpMSCVwr/...`). **Those URLs may stop working after the GoHighLevel account is cancelled.** Download originals from GHL → Media Library (or right-click → save from the live site) into `public/images/` with these names:

- `logo-shield.png` (header/footer logo), `og.jpg` (social share image)
- `hero-machines-rose.jpg` (home hero), `cta-shop-bg.jpg` (CTA banner), `military-poster.jpg`
- `transformations/custom-before.jpg`, `custom-after.jpg`, `reworks-before.jpg`, `reworks-after.jpg`, `coverups-before.jpg`, `coverups-after.jpg`
- `featured/1-hannya.jpg` … `4-skull-cap.jpg` (also reused on SEO pages in black and white; apply `grayscale` via CSS if the originals are color)
- `artists/bigdaddyjaz.jpg`
- `gallery/*.jpg` (27, SEO names)
- `aftercare.pdf`

Convert to WebP/AVIF via `next/image` automatically; set `sizes` correctly; hero and logo `priority`.

## 12. What depended on GoHighLevel, and the replacement

| Piece | Today | On Vercel |
|---|---|---|
| Site hosting/builder | GHL (about $99/mo plan) | Vercel + GitHub repo (Vercel's free Hobby plan is for non-commercial use, so a shop site belongs on Pro; check current pricing) |
| Images | GHL media CDN | `/public/images` in the repo |
| Booking form + deposits | Keep The Fees iframe (separate from GHL) | Keep the same embed; Resend fallback form optional |
| Text/SMS follow-up, CRM, Lead Connector mobile app | GHL | Not part of the site. Keep The Fees handles appointment texts; if Jet used GHL workflows/automations, rebuild them elsewhere before cancelling |
| Reviews | Static on page | Static, or Google Places API at build time |
| Map | Google Maps iframe | Same iframe |
| Domain DNS | pointed at GHL | add the domain in Vercel and set the DNS records Vercel shows, after the new build is approved |

## 13. Accessibility and quality bar

- All interactive elements keyboard reachable with a visible focus ring (crimson 2px). Fix: the current carousel "Next" button shows a blue focus color; use crimson.
- Mobile menu button needs `aria-label="Open menu"`/`"Close menu"` and `aria-expanded`.
- Comparison slider: `role="slider"`, `aria-valuenow`, arrow-key support.
- Lighthouse targets: Performance ≥ 90 mobile, Accessibility ≥ 95, SEO 100.
- No layout shift: set image dimensions; reserve iframe heights.

## 14. Build order and verification

1. Tokens, fonts, shell (bar, header, mobile menu, footer). Compare with `home-01-*` and `home-07/08-*` screenshots.
2. Home sections in order, checking each screenshot at 1440 and 500 widths.
3. Artists, Gallery (with lightbox), Services, Policy, Book, SEO template + 5 pages, 404.
4. Metadata, sitemap, robots, JSON-LD.
5. `npm run build` with zero errors; run Playwright to screenshot every route at 1440x900 and 390x844 and compare side-by-side with `./screenshots/`. Fix any visible differences.
6. Push to GitHub, import into Vercel, add env vars (`NEXT_PUBLIC_BOOKING_EMBED_URL`, optional `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `GOOGLE_PLACES_API_KEY`, `NEXT_PUBLIC_DEPOSIT_URL`), check the preview URL, then connect the domain.

## 15. Known issues on the current site (keep a list in README)

1. Facebook icon links to another shop's page (`electricgorillatattoo`).
2. "Download Aftercare PDF" button has no file and does nothing.
3. Canonical/og:url point at an old preview domain.
4. Sitemap uses a misspelled domain (`bushwicktatttoo.com`, three t's).
5. Gallery has 3 duplicate images.
6. Phone number on the Policy page is not tappable.
7. Policy page scrolls sideways on mobile.
8. Hero button label written as "tattoo Artists" (renders upper-case, but the source casing is odd).
