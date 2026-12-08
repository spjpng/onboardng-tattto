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
import { cn } from "@/lib/utils";

export function FeaturedWork() {
  const f = home.featured;
  const [index, setIndex] = React.useState<number | null>(null);
  // Like the original site: every 1.5s a random tile lights up in full colour.
  const [active, setActive] = React.useState<number | null>(null);
  const count = f.images.length;

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => {
        let next: number;
        do {
          next = Math.floor(Math.random() * count);
        } while (count > 1 && next === prev);
        return next;
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, [count]);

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
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className={cn(
                  "object-cover transition-[filter,transform] duration-700",
                  active === i
                    ? "scale-110 grayscale-0"
                    : "grayscale group-focus:scale-110 group-focus:grayscale-0 md:group-hover:scale-110 md:group-hover:grayscale-0",
                )}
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
