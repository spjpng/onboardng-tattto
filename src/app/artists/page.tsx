import type { Metadata } from "next";
import { artists, artistsPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { PageHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({ ...artistsPage.meta, path: "/artists" });

export default function ArtistsPage() {
  return (
    <Section hairline={false} className="min-h-[calc(100vh-115px)] pb-24 pt-[88px]">
      <Reveal>
        <PageHeading title={artistsPage.title} sub={artistsPage.sub} />
        <div className="mx-auto mt-16 max-w-[1267px] space-y-16 px-4 md:mt-24">
          {artists.map((a) => (
            <ArtistCard key={a.slug} artist={a} />
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
