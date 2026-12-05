"use client";

import type { FaqItem } from "@/content/site";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Used for the home FAQ and the Booking FAQ on /book.
export function Faq({ title, sub, items }: { title: string; sub: string; items: FaqItem[] }) {
  return (
    <Section glow className="pb-16 pt-20">
      <Reveal className="mx-auto max-w-[745px] px-4">
        <SectionHeading title={title} sub={sub} className="[&_p]:text-base" />
        <Accordion type="single" collapsible className="mt-12">
          {items.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
