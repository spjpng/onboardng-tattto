import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { home } from "@/content/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const h = home.hero;
  return (
    <section className="relative isolate flex items-center overflow-hidden md:min-h-[85vh]">
      {h.image ? (
        <Image src={h.image} alt={h.imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
      ) : (
        // TODO(jet): placeholder until the clean hero art (hero-machines-rose) is added in site.ts.
        <div
          role="img"
          aria-label={h.imageAlt}
          className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#8a7558_0%,#5e4f3d_35%,#2a241e_70%,#121212_100%)]"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0)_0%,rgba(18,18,18,0.35)_45%,#121212_100%)] md:bg-[linear-gradient(90deg,rgba(18,18,18,0.45)_0%,rgba(18,18,18,0)_60%),linear-gradient(180deg,rgba(18,18,18,0)_0%,rgba(18,18,18,0.35)_45%,#121212_100%)]"
      />

      <div className="hero-in w-full px-4 pb-16 pt-[136px] text-center md:max-w-[1000px] md:px-4 md:py-32 md:text-left xl:pl-[86px]">
        <span className="inline-block rounded-full bg-black/55 px-3.5 py-1.5 text-sm font-bold tracking-[0.1em] text-white">
          {h.badge}
        </span>
        <h1 className="mt-5 text-[44px] font-black uppercase leading-[0.95] tracking-[-0.04em] text-fg [text-shadow:0_4px_24px_rgba(0,0,0,0.35)] md:text-[92px]">
          {h.h1[0]}
          <br />
          {h.h1[1]}
        </h1>
        <p
          aria-hidden
          className="text-outline mt-2 whitespace-nowrap text-[26px] font-extrabold uppercase leading-[1.1] tracking-[0.12em] md:mt-4 md:text-[68px]"
        >
          {h.wordmark}
        </p>
        <p className="mx-auto mt-4 max-w-[680px] text-[15px] leading-[1.5] text-muted md:mx-0 md:mt-8 md:text-xl">
          {h.paragraph}
        </p>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#bdbdbd] md:mt-5 md:justify-start md:gap-x-4 md:text-sm">
          {h.tags.map((t, i) => (
            <Fragment key={t}>
              {i > 0 && (
                <span aria-hidden className="text-crimson">
                  ✕
                </span>
              )}
              <span>{t}</span>
            </Fragment>
          ))}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2 md:mt-10 md:flex md:gap-4">
          <Link href={h.primary.href} className={cn(buttonVariants(), "px-3 md:px-[30px]")}>
            {h.primary.label}
          </Link>
          <Link href={h.secondary.href} className={cn(buttonVariants({ variant: "outline" }), "px-3 md:px-[30px]")}>
            {h.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
