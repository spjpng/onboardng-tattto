import type { Metadata } from "next";
import { bookingFaq, bookPage } from "@/content/site";
import { faqJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { BookingEmbed } from "@/components/book/BookingEmbed";
import { Transformations } from "@/components/home/Transformations";
import { Faq } from "@/components/home/Faq";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({ ...bookPage.meta, path: "/book" });

export default function BookPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(bookingFaq)} />
      <Section hairline={false} className="pb-20 pt-[88px]">
        <PageHeading title={bookPage.title} sub={bookPage.sub} className="max-w-3xl" />
        <BookingEmbed />
      </Section>
      <Transformations />
      <Faq title={bookPage.faqTitle} sub={bookPage.faqSub} items={bookingFaq} />
    </>
  );
}
