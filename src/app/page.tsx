import type { Metadata } from "next";
import { home } from "@/content/site";
import { faqJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Transformations } from "@/components/home/Transformations";
import { CtaBanner } from "@/components/home/CtaBanner";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Reviews } from "@/components/home/Reviews";
import { MilitaryDiscount } from "@/components/home/MilitaryDiscount";
import { Faq } from "@/components/home/Faq";

export const metadata: Metadata = pageMetadata({
  title: home.meta.title,
  description: home.meta.description,
  ogDescription: home.meta.ogDescription,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(home.faq.items)} />
      <Hero />
      <Transformations />
      <CtaBanner />
      <FeaturedWork />
      <Reviews />
      <MilitaryDiscount />
      <Faq title={home.faq.title} sub={home.faq.sub} items={home.faq.items} />
    </>
  );
}
