import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function MilitaryDiscount() {
  const m = home.military;
  return (
    <Section className="py-14">
      <Reveal className="mx-auto grid max-w-[990px] items-center gap-10 px-4 md:grid-cols-[362px_1fr] md:gap-[100px]">
        <Image
          src={m.image}
          alt={m.imageAlt}
          width={640}
          height={800}
          sizes="(min-width: 768px) 362px, 90vw"
          className="mx-auto h-auto w-full max-w-[362px] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        />
        <div className="text-center md:text-left">
          <h2 className="text-[26px] font-bold uppercase leading-tight tracking-[0.12em] text-fg md:text-[36px]">{m.title}</h2>
          <p className="mt-4 text-lg leading-[1.6] text-muted">{m.text}</p>
          <Link href={m.button.href} className={cn(buttonVariants(), "mt-8 w-full md:w-auto")}>
            {m.button.label}
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
