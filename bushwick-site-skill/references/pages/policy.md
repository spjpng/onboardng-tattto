# Page: Policy `/contact` (nav label "Policy")

Title: **"Contact & Policies | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA"**. Screenshots: `policy-01-hero-contact-policies-desktop.png`, `policy-01-hero-contact-mobile-500.png`, `policy-02-map-aftercare-desktop.png`, `policy-03-aftercare-button-hover-desktop.png`.

- H1 **"Contact & Policy"**, sub-copy **"Everything you need to know before your appointment."**
- Two columns desktop (`max-w-6xl`, gap 64px), stacked on mobile. Each column starts with an H2 (left-aligned, ~32px, tracking `0.1em`) and a hairline under it.

## Left: `ContactColumn.tsx` — H2 "Get in touch"
Rows with a crimson outline icon (24px) and a white uppercase 16px bold label, details muted below:
- lucide `MapPin` **LOCATION**: 8012 Hampton Blvd / Norfolk, VA 23505
- lucide `Clock` **HOURS**: Sun 11:00 AM-8:00 PM / Mon Closed / Tue-Thu 11:00 AM-8:00 PM / Fri 12:00 PM-9:00 PM / Sat 10:00 AM-9:00 PM
- lucide `Phone` **PHONE**: (757) 559-4384 — make it a `tel:7575594384` link (plain text on the live site; known issue fix)
- lucide `CircleAlert` **AMENITIES & INFO** (14px list): Wheelchair accessible parking / Free Wi-Fi / Free parking lot / Accepts debit/credit (Visa, Amex, Mastercard) / Onsite services only (No delivery)
- Below: Google Maps embed card for "Bushwick tattoo": CSS `filter: grayscale(1)`, radius 12px, ~300px tall, `w-full max-w-full`.

## Right: `PoliciesColumn.tsx` — H2 "Shop policies"
Subheads uppercase 20px 700 `--crimson-text`; body muted 17px:
- **DEPOSITS**: "A non-refundable deposit is required to secure all appointments. The deposit amount varies based on the size and complexity of the piece, and goes towards the final cost of your tattoo."
- **CANCELLATIONS & RESCHEDULING**: "We require at least 48 hours notice to reschedule your appointment. If you cancel or reschedule with less than 48 hours notice, or if you no-show, you will forfeit your deposit."
- **DESIGN PROCESS**: "Custom designs are typically shown on the day of the appointment. Minor changes can be made at that time. Major redesigns may require a reschedule and a new deposit."
- **AGE & ID REQUIREMENTS**: "You must be 18 years or older to get tattooed. A valid, government-issued photo ID is required at the time of your appointment. No exceptions."
- **Aftercare card**: 1px crimson border, bg `rgba(151,12,28,0.08)`, radius 12px, padding 24px. Subhead **"AFTERCARE"**, text **"Proper aftercare is essential for a beautiful, long-lasting tattoo. We provide detailed printed instructions after your session."**, outline button with lucide `Download` icon **"Download Aftercare PDF"** that fills crimson on hover. Make it `<a href="/aftercare.pdf" download>`; `// TODO(jet): add public/aftercare.pdf` (the live button does nothing).

## Must fix
The live mobile Policy page scrolls sideways. Nothing may overflow at 360px: constrain the map iframe and long words (`break-words`), don't hide the problem with `overflow-x-hidden` on body.
