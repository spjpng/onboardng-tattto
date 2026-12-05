import type { Metadata } from "next";
import { galleryPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({ ...galleryPage.meta, path: "/gallery" });

export default function GalleryPage() {
  return (
    <Section hairline={false} className="pb-24 pt-[88px]">
      <PageHeading title={galleryPage.title} sub={galleryPage.sub} />
      <GalleryGrid />
    </Section>
  );
}
