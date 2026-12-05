import Image from "next/image";
import Link from "next/link";
import { home, seoShared, type SeoPage } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function SeoLandingPage({ page }: { page: SeoPage }) {
  return (
    <Section hairline={false} className="pb-24 pt-24">
      <Reveal className="mx-auto max-w-[894px] px-4">
        <h1 className="text-[44px] font-black uppercase leading-[1.05] tracking-[-0.04em] text-fg md:text-[56px]">
          {page.h1}
        </h1>
        <div className="mt-10 text-lg leading-[1.6] text-muted">
          {page.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {home.featured.images.map((img) => (
            <div key={img.src} className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={img.src}
                alt={seoShared.imageAlt(page.city)}
                fill
                sizes="(min-width: 768px) 205px, 45vw"
                className="object-cover grayscale"
              />
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link href={seoShared.button.href} className={buttonVariants()}>
            {seoShared.button.label}
          </Link>
        </div>
        <div className="mt-20 border-t border-line pt-12 text-center">
          <h3 className="text-xl font-bold uppercase tracking-[0.12em] text-fg">{seoShared.serviceAreasTitle}</h3>
          <nav aria-label={seoShared.serviceAreasTitle} className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2">
            {seoShared.serviceAreaLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-base text-muted transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </Reveal>
    </Section>
  );
}
