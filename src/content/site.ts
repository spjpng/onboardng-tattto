// Every string, list and link on the site lives here. Components import from this file only.
// Copy is exact from the live site (typos and casing kept on purpose).

export type NavLink = { label: string; href: string };
export type FaqItem = { q: string; a: string };
export type Review = { quote: string; name: string };
export type GalleryImage = { id: number; name: string; artist: string; src: string; width: number; height: number };
export type Artist = {
  slug: string;
  name: string;
  style: string;
  bio: string;
  image: string;
  imageAlt: string;
  bookLabel: string;
};
export type SeoPage = {
  path: string;
  title: string;
  h1: string;
  city: string;
  paragraphs: [string, string, string];
};

export const site = {
  name: "Bushwick Tattoo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bushwicktattoovirginia.com",
  phone: { display: "(757) 559-4384", tel: "7575594384", e164: "+17575594384", schema: "+1-757-559-4384" },
  email: "bushwicktattoova@gmail.com",
  address: { street: "8012 Hampton Blvd", city: "Norfolk", region: "VA", zip: "23505", country: "US" },
  addressLine: "8012 Hampton Blvd, Norfolk, VA 23505",
  cityLine: "Norfolk, VA 23505",
  geo: { lat: 36.926549, lng: -76.319695 }, // JSON-LD + meta
  mapPin: { lat: 36.926545, lng: -76.31712 }, // map embed
  mapsLink: "https://maps.google.com/?q=8012+Hampton+Blvd,+Norfolk,+VA+23505",
  mapsEmbed: "https://www.google.com/maps?q=8012+Hampton+Blvd,+Norfolk,+VA+23505&output=embed",
  mapTitle: "Bushwick Tattoo location",
  social: {
    instagram: "https://instagram.com/bushwicktattoo",
    // TODO(jet): real Bushwick Facebook URL (this is another shop's page, kept from the live site)
    facebook: "https://www.facebook.com/electricgorillatattoo/",
  },
  logo: { src: "/images/brand/logo-shield.png", alt: "Bushwick Tattoo Logo", width: 156, height: 192 },
  wordmark: "BUSHWICK TATTOO",
  announcement: ["Now booking in Norfolk, VA", "Walk-ins welcome · Tap to book."],
  nav: [
    { label: "Home", href: "/" },
    { label: "Artists", href: "/artists" },
    { label: "Gallery", href: "/gallery" },
    { label: "Book", href: "/book" },
    { label: "Services", href: "/services" },
    { label: "Policy", href: "/contact" },
  ] satisfies NavLink[],
  bookNow: { label: "BOOK NOW", href: "/book" },
  hours: [
    { label: "Sun", value: "11:00 AM - 8:00 PM" },
    { label: "Mon", value: "Closed" },
    { label: "Tue - Thu", value: "11:00 AM - 8:00 PM" },
    { label: "Fri", value: "12:00 PM - 9:00 PM" },
    { label: "Sat", value: "10:00 AM - 9:00 PM" },
  ],
  footer: {
    brandHeading: "BUSHWICK TATTOO",
    blurb:
      "Premium custom tattoos in the heart of Norfolk. Walk-ins welcome, appointments preferred. Bold lines, bright colors, built to last.",
    connectHeading: "CONNECT",
    policiesLink: { label: "Policies & Aftercare", href: "/contact" },
    locationHeading: "LOCATION & HOURS",
    findHeading: "FIND US",
    openInMaps: "Open in Maps",
    copyright: (year: number) => `© ${year} Bushwick Tattoo. All rights reserved.`,
  },
  areaLinks: [
    { label: "Norfolk", href: "/tattoo-artists-norfolk-va" },
    { label: "Hampton", href: "/tattoo-artists-hampton-va" },
    { label: "Chesapeake", href: "/tattoo-artists-chesapeake-va" },
    { label: "Portsmouth", href: "/tattoo-artists-portsmouth-va" },
    { label: "Traditional Tattoo Shop", href: "/traditional-tattoo-shop-norfolk" },
  ] satisfies NavLink[],
  credit: { label: "Site built by SRTXRP.com 🧡", href: "https://srtxrp.com" },
};

export const home = {
  meta: {
    title: "Bushwick Tattoo — American Traditional Tattoo Shop in Norfolk, VA",
    description:
      "American traditional tattoos in Norfolk, VA. Bold lines, clean color, lasting impressions. We offer color ink, sleeve tattoos, cover-ups, reworkings, and traditional Asian tattoos. Walk-ins welcome.",
    ogDescription:
      "American traditional tattoos in Norfolk, VA. Bold lines, clean color, lasting impressions. We offer color ink, sleeve tattoos, cover-ups, reworkings, and traditional Asian tattoos. Walk-ins welcome. Serving Hampton Roads and the 757.",
  },
  hero: {
    // TODO(jet): add the clean original hero art (crossed machines + rose on tan) from the
    // GoHighLevel Media Library as public/images/home/hero-machines-rose.jpg and set it here.
    image: null as string | null,
    imageAlt: "Custom tattoo shop in Norfolk, VA - Bushwick Tattoo.",
    badge: "EST. JULY 2026 · NORFOLK, VA",
    h1: ["Norfolk's Best", "Tattoo Shop."],
    wordmark: "Bushwick Tattoo",
    paragraph:
      "Specializing in American Traditional tattoo Artist Norfolk, VA. Walk-ins welcome. Serving Hampton Roads and the 757.",
    tags: ["American Traditional", "Bold Lines", "Clean Color"],
    primary: { label: "Book a tattoo", href: "/book" },
    secondary: { label: "tattoo Artists", href: "/artists" },
  },
  transformations: {
    title: "Transformations",
    sub: "Slide to see the transformation. We specialize in breathing new life into old tattoos, covering them completely, or creating custom masterpieces.",
    // TODO(jet): these captures include the live slider's pills; swap in the clean originals.
    items: [
      { title: "Custom", before: "/images/transformations/custom-before.jpg", after: "/images/transformations/custom-after.jpg" },
      { title: "Reworks", before: "/images/transformations/reworks-before.jpg", after: "/images/transformations/reworks-after.jpg" },
      { title: "Cover-Ups", before: "/images/transformations/coverups-before.jpg", after: "/images/transformations/coverups-after.jpg" },
    ],
  },
  cta: {
    // TODO(jet): add the clean CTA background (public/images/home/cta-shop-bg.jpg) and set it here.
    image: null as string | null,
    imageAlt: "Bushwick Tattoo Shop Background in Norfolk VA",
    title: "Ready for your next piece?",
    text: "Looking for a 757 tattoo artist? Fill out our consultation form to get started. We'll match you with the perfect artist for your vision.",
    button: { label: "Book Now", href: "/book" },
  },
  featured: {
    title: "Featured Work",
    sub: "Follow us on Instagram for daily updates from our Hampton Roads tattoo shop",
    images: [
      { src: "/images/featured/1-hannya.jpg", alt: "Featured custom tattoo work 1 by Bushwick Tattoo artists in Norfolk VA", width: 306, height: 305 },
      { src: "/images/featured/2-roses-names.jpg", alt: "Featured custom tattoo work 2 by Bushwick Tattoo artists in Norfolk VA", width: 305, height: 305 },
      { src: "/images/featured/3-panther.jpg", alt: "Featured custom tattoo work 3 by Bushwick Tattoo artists in Norfolk VA", width: 305, height: 305 },
      { src: "/images/featured/4-skull-cap.jpg", alt: "Featured custom tattoo work 4 by Bushwick Tattoo artists in Norfolk VA", width: 306, height: 305 },
    ],
    galleryButton: { label: "View Full Gallery", href: "/gallery" },
    instagramButton: { label: "Follow @bushwicktattoo", href: "https://instagram.com/bushwicktattoo" },
  },
  reviews: {
    title: "Client Reviews",
    average: "5.0 Average on Google",
    ratingValue: 5.0,
    // TODO(jet): set the real Google review count
    reviewCount: 3,
    items: [
      {
        quote:
          "If you’re looking for quality work and a professional environment, this is definitely the place to go. I’ll 100% be coming back for more work and recommending this shop to anyone looking to get tattooed.",
        name: "Eric Spriggs",
      },
      {
        quote:
          "Had an amazing experience at Bushwick Tattoo Shop! The artists are insanely talented and really take the time to understand your vision. The shop is clean, professional, and has a great vibe. I felt comfortable the entire time and couldn’t be happier with how my tattoo turned out. Definitely coming back!",
        name: "D Hoop",
      },
      {
        quote: "Highly recommend! Very professional and clean work. You won’t be disappointed",
        name: "Z Dunnah",
      },
    ] satisfies Review[],
  },
  military: {
    image: "/images/home/military-poster.jpg",
    imageAlt: "Bushwick Tattoo Military Discount",
    title: "Military Discounts",
    text: "We salute your service. Bushwick Tattoo is proud to offer military discounts to all active and veteran armed forces members. Just present your valid Military ID at your appointment.",
    button: { label: "Book a tattoo", href: "/book" },
  },
  faq: {
    title: "Frequently Asked Questions",
    sub: "Everything you need to know before your appointment",
    items: [
      {
        q: "Do you take walk-ins?",
        a: "Yes! If you're looking for a walk-in tattoo Norfolk shop, we accept walk-ins based on artist availability. However, we highly recommend booking an appointment to guarantee your spot.",
      },
      {
        q: "How much is the shop minimum?",
        a: "Our shop minimum is $100. Final pricing depends on the size, detail, and placement of the tattoo.",
      },
      {
        q: "Do I need to leave a deposit?",
        a: "Yes, a non-refundable deposit is required to secure all appointments. The deposit goes towards the final cost of your tattoo.",
      },
      {
        q: "How should I prepare for my appointment?",
        a: "Get a good night's sleep, eat a solid meal beforehand, stay hydrated, and wear comfortable clothing that allows easy access to the area being tattooed.",
      },
      {
        q: "Do you offer military discounts?",
        a: "Yes! We proudly offer a military discount to all active duty and veteran armed forces members. Just show your valid Military ID at the time of your appointment.",
      },
    ] satisfies FaqItem[],
  },
};

export const artistsPage = {
  meta: {
    title: "Our Artists | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA",
    description:
      "Meet the talented team behind Bushwick Tattoo. Each artist brings their own unique style and expertise.",
  },
  title: "Our Artists",
  sub: "Meet the talented team behind Bushwick Tattoo. Each artist brings their own unique style and expertise.",
  mobileBookLabel: "Book",
};

export const artists: Artist[] = [
  {
    slug: "bigdaddyjaz",
    name: "BigDaddyJaz",
    style: "American Traditional",
    bio: "BigDaddyJaz specializes in bold lines, clean color, and timeless American traditional designs. With years of experience, he creates custom pieces built to last a lifetime.",
    image: "/images/artists/bigdaddyjaz.jpg",
    imageAlt: "BigDaddyJaz - Tattoo Artist at Bushwick Tattoo Norfolk VA",
    bookLabel: "Book with BigDaddyJaz",
  },
];

export const galleryPage = {
  meta: {
    title: "Tattoo Portfolio & Gallery | American Traditional Tattoos in Norfolk, VA | Bushwick Tattoo Norfolk VA",
    description: "A selection of our recent work. Follow us on Instagram for daily updates.",
  },
  title: "Gallery",
  sub: "A selection of our recent work. Follow us on Instagram for daily updates.",
  filters: [
    { label: "All", value: "all" },
    { label: "Jaz", value: "jaz" },
  ],
  viewLabel: "View",
  lightboxAlt: "Enlarged tattoo view",
};

const g = (id: number, name: string, file: string, width: number, height: number): GalleryImage => ({
  id,
  name,
  artist: "jaz",
  src: `/images/gallery/${file}-tattoo-norfolk-va.jpg`,
  width,
  height,
});

// TODO(jet): remove duplicates? (19 repeats 1, 20 repeats 2; 23 is a second jellyfish)
export const gallery: GalleryImage[] = [
  g(1, "Gorilla ice cream cone", "gorilla-ice-cream-cone", 788, 1524),
  g(2, "Tiger head", "tiger-head", 933, 1287),
  g(3, "Traditional dagger", "traditional-dagger", 825, 1456),
  g(4, "Traditional lady head", "traditional-lady-head", 769, 1561),
  g(5, "Viking skull", "viking-skull", 914, 1315),
  g(6, "Traditional pinup", "traditional-pinup", 960, 1252),
  g(7, "Alien biomech", "alien-biomech", 994, 1208),
  g(8, "Wizard", "wizard", 958, 1254),
  g(9, "Traditional lady head with rose", "traditional-lady-head-rose", 994, 1208),
  g(10, "Traditional ship", "traditional-ship", 827, 1453),
  g(11, "Moose", "moose", 944, 1272),
  g(12, "Traditional panther head", "traditional-panther-head", 1367, 878),
  g(13, "Black and grey portrait", "black-and-grey-portrait", 848, 1416),
  g(14, "Skeleton lovers tarot card", "skeleton-lovers-tarot", 855, 1405),
  g(15, "Geometric elephant", "geometric-elephant", 1018, 1180),
  g(16, "Traditional lantern", "traditional-lantern", 1038, 1157),
  g(17, "Japanese koi fish", "japanese-koi-fish", 713, 1565),
  g(18, "Skull with flames", "skull-with-flames", 1002, 1199),
  g(19, "Gorilla ice cream cone", "gorilla-ice-cream-cone-2", 781, 1539),
  g(20, "Tiger head", "tiger-head-2", 935, 1285),
  g(21, "Jellyfish", "jellyfish", 956, 1256),
  g(22, "Gorilla with dagger", "gorilla-with-dagger", 836, 1437),
  g(23, "Jellyfish", "jellyfish-2", 651, 892),
  g(24, "Samurai frog", "samurai-frog", 681, 892),
  g(25, "Hannya mask", "hannya-mask", 661, 892),
  g(26, "Flaming skull", "flaming-skull", 669, 888),
  g(27, "Floral lamp", "floral-lamp", 721, 892),
];

export const galleryAlt = (name: string) => `${name} tattoo by Bushwick Tattoo Norfolk VA`;

export const services = [
  "Color ink tattoos",
  "Male tattoos",
  "Old-fashioned tattoos",
  "Polynesian tribal tattoos",
  "Sleeve tattoos",
  "Tattoo aftercare",
  "Tattoo cover-ups & reworkings",
  "Tattoo design",
  "Tattoo finishing",
  "Tattoos",
  "Tattoo touch-ups",
  "Traditional Asian tattoos",
];

export const servicesPage = {
  meta: {
    title: "Our Services | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA",
    description: "Expert tattoo services tailored to your vision. Walk-ins welcome, appointments preferred.",
  },
  title: "Our Services",
  sub: "Expert tattoo services tailored to your vision. Walk-ins welcome, appointments preferred.",
  ctaTitle: "Ready to get started?",
  ctaButton: { label: "Book a consult", href: "/book" },
};

export const policy = {
  meta: {
    title: "Contact & Policies | American Traditional Tattoo Shop in Norfolk, VA | Bushwick Tattoo Norfolk VA",
    description: "Everything you need to know before your appointment.",
  },
  title: "Contact & Policy",
  sub: "Everything you need to know before your appointment.",
  contact: {
    title: "Get in touch",
    location: { label: "LOCATION", lines: ["8012 Hampton Blvd", "Norfolk, VA 23505"] },
    hours: {
      label: "HOURS",
      lines: [
        "Sun 11:00 AM-8:00 PM",
        "Mon Closed",
        "Tue-Thu 11:00 AM-8:00 PM",
        "Fri 12:00 PM-9:00 PM",
        "Sat 10:00 AM-9:00 PM",
      ],
    },
    phone: { label: "PHONE" },
    amenitiesLabel: "AMENITIES & INFO",
  },
  amenities: [
    "Wheelchair accessible parking",
    "Free Wi-Fi",
    "Free parking lot",
    "Accepts debit/credit (Visa, Amex, Mastercard)",
    "Onsite services only (No delivery)",
  ],
  policiesTitle: "Shop policies",
  policies: [
    {
      title: "DEPOSITS",
      text: "A non-refundable deposit is required to secure all appointments. The deposit amount varies based on the size and complexity of the piece, and goes towards the final cost of your tattoo.",
    },
    {
      title: "CANCELLATIONS & RESCHEDULING",
      text: "We require at least 48 hours notice to reschedule your appointment. If you cancel or reschedule with less than 48 hours notice, or if you no-show, you will forfeit your deposit.",
    },
    {
      title: "DESIGN PROCESS",
      text: "Custom designs are typically shown on the day of the appointment. Minor changes can be made at that time. Major redesigns may require a reschedule and a new deposit.",
    },
    {
      title: "AGE & ID REQUIREMENTS",
      text: "You must be 18 years or older to get tattooed. A valid, government-issued photo ID is required at the time of your appointment. No exceptions.",
    },
  ],
  aftercare: {
    title: "AFTERCARE",
    text: "Proper aftercare is essential for a beautiful, long-lasting tattoo. We provide detailed printed instructions after your session.",
    button: "Download Aftercare PDF",
    // TODO(jet): add public/aftercare.pdf (the live button does nothing)
    href: "/aftercare.pdf",
  },
};

export const bookPage = {
  meta: {
    title: "Book a Tattoo in Norfolk, VA | Bushwick Tattoo",
    description: "Fill out the form below and we'll get back to you to confirm your session.",
  },
  title: "Request Your Appointment",
  sub: "Fill out the form below and we'll get back to you to confirm your session.",
  iframeTitle: "Request an appointment",
  depositLabel: "Pay deposit",
  faqTitle: "Booking FAQ",
  faqSub: "Everything you need to know before your appointment",
  form: {
    cardTitle: "Request an Appointment",
    cardSub: "Bushwick Tattoo",
    steps: ["Your Info", "Questions"],
    step1Title: "Tell us about yourself",
    step1Sub: "Fields marked with * are required",
    step2Title: "Tell us about your tattoo",
    fields: {
      firstName: { label: "First Name", placeholder: "First name" },
      lastName: { label: "Last Name", placeholder: "Last name" },
      email: { label: "Email", placeholder: "your@email.com" },
      phone: { label: "Phone", placeholder: "(555) 555-5555" },
      placement: { label: "Placement" },
      size: { label: "Size", options: ["Small", "Medium", "Large", "Sleeve or large piece"] },
      style: { label: "Style" },
      description: { label: "Description" },
      references: { label: "Reference images (optional, up to 5)" },
      artist: { label: "Preferred artist" },
      days: { label: "Preferred days" },
    },
    continue: "Continue",
    back: "Back",
    submit: "Submit request",
    success: "Request sent! We'll be in touch to confirm your session.",
    error: "Something went wrong. Please call us at (757) 559-4384.",
  },
};

export const bookingFaq: FaqItem[] = [
  {
    q: "Is a deposit required to book?",
    a: "Yes. A non-refundable deposit is required to secure every appointment. Your deposit goes directly toward the final cost of your tattoo.",
  },
  {
    q: "How far out should I book?",
    a: "We recommend booking at least 2-4 weeks in advance for custom work, especially for larger pieces. Walk-ins are welcome based on artist availability, but an appointment guarantees your spot.",
  },
  {
    q: "Do I need a consultation first?",
    a: "For custom designs, cover-ups, and larger pieces, yes. A consultation lets us understand your vision, assess placement, and give you an accurate quote. Smaller flash pieces can often be booked directly.",
  },
  { q: "Do you take walk-ins?", a: home.faq.items[0].a },
  { q: "How should I prepare for my appointment?", a: home.faq.items[3].a },
  {
    q: "What should I bring to my appointment?",
    a: "Bring a valid government-issued ID, your reference images or ideas, comfortable clothing, and a snack and water. If you're claiming a military discount, bring your Military ID.",
  },
  {
    q: "How much do tattoos cost?",
    a: "Our shop minimum is $100. Final pricing depends on size, detail, placement, and the artist. We'll give you a clear quote during your consultation so there are no surprises.",
  },
  {
    q: "What is your aftercare process?",
    a: "We'll walk you through full aftercare at the end of your session and send you home with detailed instructions. Keep it clean, moisturized, and out of direct sunlight while it heals.",
  },
];

export const seoShared = {
  imageAlt: (city: string) => `American Traditional tattoo, ${city} VA`,
  button: { label: "Book your session today", href: "/book" },
  serviceAreasTitle: "Service Areas",
  serviceAreaLinks: [
    { label: "Home", href: "/" },
    { label: "Norfolk Artists", href: "/tattoo-artists-norfolk-va" },
    { label: "Norfolk Traditional Shop", href: "/traditional-tattoo-shop-norfolk" },
    { label: "Hampton Artists", href: "/tattoo-artists-hampton-va" },
    { label: "Chesapeake Artists", href: "/tattoo-artists-chesapeake-va" },
    { label: "Portsmouth Artists", href: "/tattoo-artists-portsmouth-va" },
  ] satisfies NavLink[],
};

export const seoPages = {
  norfolk: {
    path: "/tattoo-artists-norfolk-va",
    title: "Tattoo Artists Norfolk VA | Traditional Tattoo Shop | Bushwick Tattoo",
    h1: "Tattoo Artists in Norfolk, VA",
    city: "Norfolk",
    paragraphs: [
      "Finding the right tattoo artist in Norfolk, VA means looking for experience, a solid portfolio, and an environment where you feel comfortable. At Bushwick Tattoo, our artists bring years of NYC-trained expertise right to the heart of Norfolk. Whether you are a local resident near ODU, stationed at Naval Station Norfolk, or just passing through the 757, our shop is designed to deliver world-class American Traditional tattoos.",
      "Our team specializes in bold lines, heavy black shading, and bright, saturated colors that stand the test of time. We believe that a great tattoo starts with a great consultation, which is why our tattoo artists in Norfolk take the time to understand your vision. From classic sailor designs like eagles, panthers, and roses to custom pieces tailored specifically for your body flow, we ensure every piece is executed with precision.",
      "We pride ourselves on maintaining a pristine, sterile environment while keeping the classic, welcoming vibe of a traditional street shop. Walk-ins are always welcome, but we highly recommend booking an appointment to secure your spot with one of our highly sought-after artists. If you're searching for top-tier tattoo artists in Norfolk, VA who respect the craft and history of tattooing, you've found your home at Bushwick Tattoo.",
    ],
  },
  traditional: {
    path: "/traditional-tattoo-shop-norfolk",
    title: "Traditional Tattoo Shop Norfolk VA | Bushwick Tattoo",
    h1: "Norfolk's Traditional Tattoo Shop",
    city: "Norfolk",
    paragraphs: [
      "When you step into Bushwick Tattoo, you're walking into Norfolk's premier traditional tattoo shop. We are dedicated to the roots of tattooing, focusing heavily on the American Traditional style that has defined the industry for decades. Located conveniently on Hampton Blvd, our shop is a beacon for those who appreciate bold, readable, and enduring artwork.",
      "Our philosophy is simple: tattoos should look like tattoos. We use thick, solid outlines, heavy black whip shading, and a classic color palette of rich reds, greens, and yellows. This approach ensures that your piece won't just look good when you leave the shop, but will remain striking and legible for the rest of your life. As a dedicated traditional tattoo shop in Norfolk, VA, we have walls covered in hand-painted flash, ready to be tattooed exactly as intended.",
      "Beyond the art, we prioritize the experience. We've built an atmosphere that is clean, professional, and entirely free of ego. Whether you're coming in for your first small piece or starting a full traditional sleeve, you'll be treated with respect. If you're in the Hampton Roads area and looking for a traditional tattoo shop that honors the craft with every needle drop, Bushwick Tattoo is your destination.",
    ],
  },
  hampton: {
    path: "/tattoo-artists-hampton-va",
    title: "Tattoo Artists Hampton VA | Bushwick Tattoo",
    h1: "Tattoo Artists Serving Hampton, VA",
    city: "Hampton",
    paragraphs: [
      "If you live in Hampton and are searching for a truly exceptional tattoo experience, making the short drive across the water to Bushwick Tattoo is well worth your time. Our tattoo artists serving Hampton, VA are dedicated professionals with deep roots in the NYC tattoo scene, bringing a level of craftsmanship and design expertise that is hard to find locally.",
      "We specialize in American Traditional tattooing, a style renowned for its bold aesthetic and longevity. While there are many shops in the Peninsula area, our clients from Hampton specifically seek us out for our clean lines, vibrant color packing, and commitment to the traditional aesthetic. From custom flash pieces to large-scale backpieces and sleeves, our artists have the skill set to bring your ideas to life flawlessly.",
      "We know that crossing the HRBT can be a trip, which is why we ensure that every client from Hampton is treated with the utmost respect and gets the highest quality work possible. Our Norfolk studio is sterile, welcoming, and packed with inspiration. Don't settle for less when it comes to permanent art. Come see why so many Hampton residents trust our tattoo artists for their most important pieces.",
    ],
  },
  chesapeake: {
    path: "/tattoo-artists-chesapeake-va",
    title: "Tattoo Artists Chesapeake VA | Bushwick Tattoo",
    h1: "Tattoo Artists Serving Chesapeake, VA",
    city: "Chesapeake",
    paragraphs: [
      "For residents of Chesapeake looking for premium tattoo artistry, Bushwick Tattoo offers an unparalleled experience just a short drive away in Norfolk. Our tattoo artists serving Chesapeake, VA are highly skilled professionals who bring authentic, NYC-trained techniques to the Hampton Roads region. We specialize in tattoos that are built to last a lifetime.",
      "At the core of our work is the American Traditional style. This means bold, unwavering black outlines, solid color saturation, and striking designs that are instantly recognizable from across the room. Whether you are from Great Bridge, Greenbrier, or Deep Creek, making the trip to our studio ensures you are getting tattooed by artists who respect the heritage of the craft. We handle everything from classic flash to custom-drawn pieces tailored to your specific ideas.",
      "We understand that choosing a tattoo artist is a big decision. That's why we maintain a spotless, welcoming environment where you can discuss your ideas openly. Our clients from Chesapeake appreciate our straightforward pricing, professional attitude, and the sheer quality of our finished work. Reach out today to schedule a consultation and start planning your next great piece of art.",
    ],
  },
  portsmouth: {
    path: "/tattoo-artists-portsmouth-va",
    title: "Tattoo Artists Portsmouth VA | Bushwick Tattoo",
    h1: "Tattoo Artists Serving Portsmouth, VA",
    city: "Portsmouth",
    paragraphs: [
      "Just across the river from Portsmouth lies Bushwick Tattoo, home to some of the most dedicated tattoo artists in the 757 area. Our artists serving Portsmouth, VA, bring an elite level of NYC-trained artistry directly to our Hampton Roads clients. We focus on delivering tattoos that are visually striking, expertly applied, and designed to age beautifully.",
      "Our shop specializes in the American Traditional style. If you love the look of bold, black outlines, heavy whip shading, and intense, solid colors, you are in exactly the right place. From classic daggers, skulls, and roses to completely custom ideas rendered in a traditional aesthetic, our artists have the experience to execute your vision perfectly. Clients from Portsmouth consistently make the short trip through the Midtown Tunnel because they know we don't cut corners.",
      "We pride ourselves on running a clean, welcoming, and highly professional studio. Whether you are looking to get your very first tattoo or you are a seasoned collector looking to add a major piece to your collection, our team is here to help. Book a consultation today and let's create a piece of art you'll be proud to wear forever.",
    ],
  },
} satisfies Record<string, SeoPage>;

// Meta description for an SEO page: the first sentence of its first paragraph, verbatim.
export const seoDescription = (page: SeoPage) => page.paragraphs[0].split(/(?<=\.)\s/)[0];

export const notFoundPage = {
  title: "404 | Bushwick Tattoo",
  code: "404",
  text: "Oops! Page not found",
  link: { label: "Return to Home", href: "/" },
};

export const ui = {
  openMenu: "Open menu",
  closeMenu: "Close menu",
  prevSlide: "Previous slide",
  nextSlide: "Next slide",
  sliderLabel: "Before and after comparison",
  before: "BEFORE",
  after: "AFTER",
  close: "Close",
  prevImage: "Previous image",
  nextImage: "Next image",
  beforeAlt: (title: string) => `${title} tattoo before`,
  afterAlt: (title: string) => `${title} tattoo after`,
  starsLabel: "5 out of 5 stars",
  filterLabel: "Filter by artist",
  stepsLabel: "Steps",
};
