import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBanner() {
  const c = home.cta;
  return (
    <section className="relative isolate flex min-h-[390px] items-center overflow-hidden border-y border-line bg-[#151515]">
      {c.image ? (
        <Image src={c.image} alt={c.imageAlt} fill sizes="100vw" className="-z-20 scale-105 object-cover blur-[2px]" />
      ) : null}
      {/* TODO(jet): clean CTA background photo (cta-shop-bg) still needed; see site.ts */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(18,18,18,0.85)]" />
      <GrainOverlay />
      <Reveal className="relative mx-auto max-w-3xl px-4 py-16 text-center">
        <h2 className="text-[36px] font-bold uppercase leading-[1.15] tracking-[0.12em] text-fg">{c.title}</h2>
        <p className="mx-auto mt-4 max-w-[620px] text-xl leading-[1.4] text-muted">{c.text}</p>
        <Link href={c.button.href} className={`${buttonVariants()} mt-8`}>
          {c.button.label}
        </Link>
      </Reveal>
    </section>
  );
}
