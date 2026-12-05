"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { home, ui } from "@/content/site";
import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@/components/ui/carousel";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BeforeAfter } from "./BeforeAfter";

function Controls() {
  const { canScrollPrev, canScrollNext, scrollPrev, scrollNext } = useCarousel();
  return (
    <div className="mt-6 flex justify-center gap-4 md:hidden">
      <button
        type="button"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        aria-label={ui.prevSlide}
        className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#1a1a1a] text-white disabled:cursor-default disabled:opacity-40"
      >
        <ArrowLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        disabled={!canScrollNext}
        aria-label={ui.nextSlide}
        className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-crimson text-white disabled:cursor-default disabled:opacity-40"
      >
        <ArrowRight className="size-4" />
      </button>
    </div>
  );
}

export function Transformations() {
  const t = home.transformations;
  return (
    <Section glow className="py-20">
      <Reveal className="mx-auto max-w-[1144px] px-4">
        <SectionHeading title={t.title} sub={t.sub} />
        <Carousel
          label={t.title}
          className="mt-10"
          // Draggable on mobile only; on md+ all three slides fit and nothing scrolls.
          opts={{
            align: "start",
            watchDrag: (_api, evt) => !(evt.target instanceof Element && evt.target.closest("[data-no-drag]")),
            breakpoints: { "(min-width: 768px)": { active: false } },
          }}
        >
          <CarouselContent className="-ml-4">
            {t.items.map((item) => (
              <CarouselItem key={item.title} className="basis-[92%] pl-4 md:basis-1/3">
                <h3 className="mb-4 text-center text-xl font-bold uppercase tracking-[0.12em] text-fg">{item.title}</h3>
                <BeforeAfter before={item.before} after={item.after} title={item.title} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <Controls />
        </Carousel>
      </Reveal>
    </Section>
  );
}
