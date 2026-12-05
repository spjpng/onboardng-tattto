# Page: Book `/book`

Title: **"Book a Tattoo in Norfolk, VA | Bushwick Tattoo"**. Screenshots: `book-01-hero-desktop.png`, `book-01-hero-form-step1-desktop.png`, `book-01-hero-form-mobile-500.png`, `book-02-form-consent-desktop.png`, `book-03-form-continue-transformations-desktop.png`, `book-04-booking-faq-footer-desktop.png`.

## Order of sections
1. H1 **"Request Your Appointment"**, sub-copy **"Fill out the form below and we'll get back to you to confirm your session."**
2. Booking form (below)
3. `Transformations` (same component as home, home/02-transformations.md)
4. Booking FAQ (same `Faq` component, data below)

## Booking form: `BookingEmbed.tsx`
- The live form is an iframe from **Keep The Fees** (booking and deposit service; it is not part of GoHighLevel). Keep it.
- Booking URL: `https://app.keepthefees.com/s/3KCNNX` (Jet's Keep The Fees link). Render `<iframe src={process.env.NEXT_PUBLIC_BOOKING_EMBED_URL ?? "https://app.keepthefees.com/s/3KCNNX"} title="Request an appointment" />` inside a rounded white card: `max-w-2xl mx-auto` on desktop, full width with 16px margins on mobile. Reserve height (min-height ~900px) to avoid layout shift; if Keep The Fees provides an auto-resize script, use it.
- What the embed shows (for visual reference only; do not rebuild inside the iframe): card header with business logo, "Request an Appointment", "Bushwick Tattoo"; stepper (1) Your Info, (2) Questions; Step 1 "Tell us about yourself / Fields marked with * are required": First Name*, Last Name*, Email*, Phone* (placeholders "First name", "Last name", "your@email.com", "(555) 555-5555"), SMS consent text, an optional "Text me occasional offers & promotions" checkbox, "Powered by Keep The Fees", **Continue**.
- If `NEXT_PUBLIC_DEPOSIT_URL` is set, show an outline **"Pay deposit"** button under the card. Otherwise nothing.

## Fallback: `BookingForm.tsx` (only if the Keep The Fees link stops working; off by default)
- Same white card and 2-step look. Step 1: First Name*, Last Name*, Email*, Phone*. Step 2: placement, size (select: Small / Medium / Large / Sleeve or large piece), style, description (textarea), reference images (optional file input, up to 5), preferred artist (select from `artists`), preferred days.
- Posts to `app/api/book/route.ts`: validates with zod, emails `BOOKING_TO_EMAIL` via Resend (`RESEND_API_KEY`), returns 200. On success show a sonner toast **"Request sent! We'll be in touch to confirm your session."** No payments.

## Booking FAQ (`Faq` with title "Booking FAQ", sub-copy "Everything you need to know before your appointment")
1. **Is a deposit required to book?** — "Yes. A non-refundable deposit is required to secure every appointment. Your deposit goes directly toward the final cost of your tattoo."
2. **How far out should I book?** — "We recommend booking at least 2-4 weeks in advance for custom work, especially for larger pieces. Walk-ins are welcome based on artist availability, but an appointment guarantees your spot."
3. **Do I need a consultation first?** — "For custom designs, cover-ups, and larger pieces, yes. A consultation lets us understand your vision, assess placement, and give you an accurate quote. Smaller flash pieces can often be booked directly."
4. **Do you take walk-ins?** — same answer as home FAQ 1.
5. **How should I prepare for my appointment?** — same answer as home FAQ 4.
6. **What should I bring to my appointment?** — "Bring a valid government-issued ID, your reference images or ideas, comfortable clothing, and a snack and water. If you're claiming a military discount, bring your Military ID."
7. **How much do tattoos cost?** — "Our shop minimum is $100. Final pricing depends on size, detail, placement, and the artist. We'll give you a clear quote during your consultation so there are no surprises."
8. **What is your aftercare process?** — "We'll walk you through full aftercare at the end of your session and send you home with detailed instructions. Keep it clean, moisturized, and out of direct sunlight while it heals."

Emit `FAQPage` JSON-LD for these.
