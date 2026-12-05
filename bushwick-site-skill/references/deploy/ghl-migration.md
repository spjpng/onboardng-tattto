# Moving off GoHighLevel: what it did and what replaces it

| Piece | Today | After the rebuild |
|---|---|---|
| Hosting / site builder | GoHighLevel | Vercel, from the GitHub repo |
| Images | GHL media CDN (`assets.cdn.filesafe.space`) | `public/images/` in the repo |
| Booking form + deposits | Keep The Fees iframe (separate from GHL) | Same embed via `NEXT_PUBLIC_BOOKING_EMBED_URL` |
| SMS follow-ups, CRM, automations, LeadConnector app | GHL | Not part of the website. Keep The Fees handles appointment texts. Rebuild any GHL workflows elsewhere first if they're still used |
| Reviews | Static on the page | Static (optional Google Places at build time) |
| Map | Google Maps iframe | Same iframe |
| Domain DNS | Points at GHL | Points at Vercel (deploy-vercel.md step 5) |

## Export from GoHighLevel before cancelling
- Media Library: every original image (hero, CTA background, transformations, featured, gallery, portrait, logo, military poster, OG image).
- Contacts / leads / conversations if you want to keep them (CSV export).
- Any forms, workflows or automations you still rely on (screenshots or notes).
- Any custom code or tracking IDs in site settings.
