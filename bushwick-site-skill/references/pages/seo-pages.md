# Pages: Local SEO landing pages (5 routes, one template)

Screenshots: `seo-norfolk-01-hero-copy-desktop.png`, `seo-norfolk-02-images-cta-service-areas-desktop.png`, `seo-hampton-01-*`, `seo-chesapeake-01-*`, `seo-portsmouth-01-hero-copy-desktop.png`, `seo-portsmouth-01-hero-mobile-500.png`, `seo-traditional-shop-01-*`.

## Template: `SeoLandingPage.tsx` (props: title, h1, paragraphs[3], city)
- Centred column `max-w-3xl`, padding-top 96px.
- H1: hero H1 treatment (weight 900, uppercase, tracking -0.04em, ~56px desktop / 44px mobile), **left-aligned**, `--fg`.
- Three paragraphs, muted 18px, line-height 1.6, with no extra gap between them (they read as one block).
- Row of the 4 featured images (`/images/featured/1..4`), rounded 12px, square, **black and white** (`grayscale`), 4 columns desktop / 2 mobile. Alt: **"American Traditional tattoo, {City} VA"**. Not clickable.
- Primary button **"Book your session today"** (renders uppercase) → `/book`, centred.
- Hairline, then H3 **"Service Areas"** and a row of text links: Home `/` · Norfolk Artists `/tattoo-artists-norfolk-va` · Norfolk Traditional Shop `/traditional-tattoo-shop-norfolk` · Hampton Artists `/tattoo-artists-hampton-va` · Chesapeake Artists `/tattoo-artists-chesapeake-va` · Portsmouth Artists `/tattoo-artists-portsmouth-va`.

Each route is a tiny `page.tsx` that exports its `metadata` and renders the template with its data from `site.ts`.

## Routes, titles and H1s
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
