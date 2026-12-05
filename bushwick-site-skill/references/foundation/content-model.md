# Content model: `src/content/site.ts`

Every string on the site lives here. Copy the exact text from the section and page files into these objects. Components import from this file only.

```ts
export const site = {
  name: "Bushwick Tattoo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bushwicktattoovirginia.com",
  phone: { display: "(757) 559-4384", tel: "7575594384", e164: "+17575594384" },
  email: "bushwicktattoova@gmail.com",
  address: { street: "8012 Hampton Blvd", city: "Norfolk", region: "VA", zip: "23505", country: "US" },
  geo: { lat: 36.926549, lng: -76.319695 },          // JSON-LD + meta
  mapPin: { lat: 36.926545, lng: -76.31712 },         // map embed
  mapsLink: "https://maps.google.com/?q=8012+Hampton+Blvd,+Norfolk,+VA+23505",
  mapsEmbed: "https://www.google.com/maps?q=8012+Hampton+Blvd,+Norfolk,+VA+23505&output=embed",
  social: {
    instagram: "https://instagram.com/bushwicktattoo",
    facebook: "https://www.facebook.com/electricgorillatattoo/", // TODO(jet): real Bushwick page
  },
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_EMBED_URL ?? "https://app.keepthefees.com/s/3KCNNX", // Keep The Fees
  announcement: ["Now booking in Norfolk, VA", "Walk-ins welcome · Tap to book."],
  nav: [
    { label: "Home", href: "/" }, { label: "Artists", href: "/artists" },
    { label: "Gallery", href: "/gallery" }, { label: "Book", href: "/book" },
    { label: "Services", href: "/services" }, { label: "Policy", href: "/contact" },
  ],
  hours: [
    { label: "Sun", value: "11:00 AM - 8:00 PM" }, { label: "Mon", value: "Closed" },
    { label: "Tue - Thu", value: "11:00 AM - 8:00 PM" }, { label: "Fri", value: "12:00 PM - 9:00 PM" },
    { label: "Sat", value: "10:00 AM - 9:00 PM" },
  ],
  areaLinks: [ /* footer pills, layout-shell.md */ ],
  footerBlurb: "Premium custom tattoos in the heart of Norfolk. ...",
  credit: { label: "Site built by SRTXRP.com 🧡", href: "https://srtxrp.com" },
};

export const home = { hero: {...}, transformations: {...}, cta: {...}, featured: [...], reviews: [...], military: {...}, faq: [...] };
export const artists = [{ slug: "bigdaddyjaz", name: "BigDaddyJaz", style: "American Traditional", bio: "...", image: "/images/artists/bigdaddyjaz.png" }];
export const gallery = [{ id: 1, name: "Gorilla ice cream cone", artist: "jaz", src: "/images/gallery/..." }, /* 27 */];
export const services = ["Color ink tattoos", /* 12, services.md */];
export const policy = { contact: {...}, amenities: [...], policies: [...], aftercare: {...} };
export const bookingFaq = [ /* 8, book.md */ ];
export const seoPages = { norfolk: {...}, traditional: {...}, hampton: {...}, chesapeake: {...}, portsmouth: {...} };
```

Rules:
- Keep curly apostrophes (’) where the source uses them (review quotes) and straight ones elsewhere, exactly as written in the section files.
- Gallery entries carry an `artist` field (`"jaz"`) so the gallery filter works.
