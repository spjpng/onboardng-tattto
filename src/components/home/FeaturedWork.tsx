"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram } from "lucide-react";
import { home } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedWork() {
  const f = home.featured;
  const [index, setIndex] = React.useState<number | null>(null);

  return (
    <Section hairline={false} className="pb-16 pt-20">
      <Reveal>
        <SectionHeading title={f.title} sub={f.sub} className="px-4 [&_p]:text-base" />
        <div className="mt-10 grid grid-cols-2 gap-1 md:grid-cols-4">
          {f.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
            </button>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-4 px-4 sm:flex-row sm:items-center">
          <Link href={f.galleryButton.href} className={buttonVariants({ variant: "outline" })}>
            {f.galleryButton.label}
          </Link>
          <a
            href={f.instagramButton.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            <Instagram className="mr-2 size-4" />
            {f.instagramButton.label}
          </a>
        </div>
      </Reveal>
      <Lightbox images={f.images} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </Section>
  );
}
