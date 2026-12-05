# Home 07: FAQ (`Faq.tsx`)

Screenshots: `home-06-faq-desktop.png`, `home-06-faq-open-walkins-desktop.png`, `home-07-faq-footer-mobile-500.png`. The same component is reused for the Booking FAQ on `/book` with different data.

## Layout
- `SectionHeading` H2 **"Frequently Asked Questions"**, sub-copy **"Everything you need to know before your appointment"**. Crimson bottom glow.
- shadcn Accordion, `type="single" collapsible`, `max-w-3xl mx-auto`.
- Each item is wrapped in an h3. Trigger: uppercase 16–18px, 700, tracking `0.06em`, `--fg`, with a **`+` icon on the right that rotates 45° into an `×` when open** (lucide `Plus`, 200ms). Rows separated by hairlines. Answer text muted 16px, line-height 1.6. All closed by default.

## Items (exact)
1. **Do you take walk-ins?** — "Yes! If you're looking for a walk-in tattoo Norfolk shop, we accept walk-ins based on artist availability. However, we highly recommend booking an appointment to guarantee your spot."
2. **How much is the shop minimum?** — "Our shop minimum is $100. Final pricing depends on the size, detail, and placement of the tattoo."
3. **Do I need to leave a deposit?** — "Yes, a non-refundable deposit is required to secure all appointments. The deposit goes towards the final cost of your tattoo."
4. **How should I prepare for my appointment?** — "Get a good night's sleep, eat a solid meal beforehand, stay hydrated, and wear comfortable clothing that allows easy access to the area being tattooed."
5. **Do you offer military discounts?** — "Yes! We proudly offer a military discount to all active duty and veteran armed forces members. Just show your valid Military ID at the time of your appointment."

Emit `FAQPage` JSON-LD from the same data (seo-metadata.md).
