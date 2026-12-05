"use client";

import * as React from "react";
import Image from "next/image";
import { gallery, galleryAlt, galleryPage, ui } from "@/content/site";
import { Pill } from "@/components/ui/Pill";
import { Lightbox } from "./Lightbox";

export function GalleryGrid() {
  const [filter, setFilter] = React.useState("all");
  const [index, setIndex] = React.useState<number | null>(null);
  const items = React.useMemo(
    () => (filter === "all" ? gallery : gallery.filter((g) => g.artist === filter)),
    [filter],
  );

  return (
    <>
      <div className="mt-8 flex justify-center gap-2" role="group" aria-label={ui.filterLabel}>
        {galleryPage.filters.map((f) => (
          <Pill
            key={f.value}
            active={filter === f.value}
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className="rounded-lg px-4 py-2.5 text-sm font-medium tracking-[0.04em] text-white"
          >
            {f.label}
          </Pill>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-[1267px] grid-cols-2 gap-2 px-4 md:grid-cols-3 md:gap-4">
        {items.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setIndex(i)}
            className="group relative aspect-square cursor-pointer overflow-hidden"
          >
            <Image
              src={img.src}
              alt={galleryAlt(img.name)}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              priority={i < 3}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-bold uppercase tracking-[0.15em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {galleryPage.viewLabel}
            </span>
          </button>
        ))}
      </div>

      <Lightbox images={items} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}
