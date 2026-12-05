import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { home, services, site } from "@/content/site";
import { JsonLd, pageMetadata, tattooParlorJsonLd } from "@/lib/seo";
import { AnnouncementBar } from "@/components/shell/AnnouncementBar";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({
    title: home.meta.title,
    description: home.meta.description,
    ogDescription: home.meta.ogDescription,
    path: "/",
  }),
  applicationName: site.name,
  keywords: services,
  other: {
    "geo.region": "US-VA",
    "geo.placename": "Norfolk",
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg font-sans text-fg antialiased">
        <JsonLd data={tattooParlorJsonLd()} />
        <AnnouncementBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
