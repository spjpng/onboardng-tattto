import type { Metadata } from "next";
import { home, services, site, type FaqItem } from "@/content/site";

export const PROD_URL = "https://bushwicktattoovirginia.com";
export const OG_IMAGE = { url: "/images/brand/og.jpg", width: 1296, height: 752, alt: site.name };

export function pageMetadata({
  title,
  description,
  path,
  ogDescription,
}: {
  title: string;
  description: string;
  path: string;
  ogDescription?: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path === "/" ? PROD_URL : `${PROD_URL}${path}` },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title,
      description: ogDescription ?? description,
      url: `${PROD_URL}${path}`,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: ogDescription ?? description,
      images: [OG_IMAGE.url],
    },
  };
}

export function tattooParlorJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    name: site.name,
    url: PROD_URL,
    image: `${PROD_URL}${OG_IMAGE.url}`,
    logo: `${PROD_URL}${site.logo.src}`,
    telephone: site.phone.schema,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "11:00", closes: "20:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday"], opens: "11:00", closes: "20:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "12:00", closes: "21:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "21:00" },
    ],
    priceRange: "$100+",
    sameAs: [site.social.instagram],
    knowsAbout: services,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: home.reviews.ratingValue.toFixed(1),
      reviewCount: home.reviews.reviewCount, // TODO(jet): set the real Google review count
    },
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
